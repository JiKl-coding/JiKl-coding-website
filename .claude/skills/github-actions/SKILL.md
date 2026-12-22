---
name: github-actions
description: How we write GitHub Actions workflows in JiKl repos — the CI workflow (ci.yml, one job per part of the repo: web lint/typecheck/build, .NET build, Python lint/test, with working-directory defaults and dependency caching), release workflows triggered by tags (e.g. connector/vX.Y.Z → dotnet publish on windows-latest, zip, guards against leaked secrets / wrong URLs, upload, GitHub release), least-privilege permissions, keeping Actions minutes and hosting builds cheap (local checks first, narrow triggers, concurrency, batched pushes, skip switches), secrets handling, action version pinning, shell choice (bash vs pwsh), and which workflows are managed elsewhere (claude.yml and dependabot.yml from jikl-admin, see jikl-project-ops). Use when creating or editing anything in .github/workflows, adding CI for a new part of the repo, setting up a release pipeline, or when a workflow run fails.
---

# GitHub Actions

**Managed elsewhere — don't hand-edit:** `.github/workflows/claude.yml` and `.github/dependabot.yml` (with the `# managed by jikl-admin` header) come from jikl-admin scripts — see `jikl-project-ops`. Everything else in `.github/workflows/` is ours.

Ownership (`jikl-delegation`): the lead maintains the workflow files; the job that builds a specialist's part (connector, mobile app) follows that specialist's build commands — ask it, or load its skill.

## CI (`ci.yml`)

One workflow, **one job per part of the repo**, so a broken connector build doesn't hide behind a green web build:

```yaml
name: CI
on:
  push:
    branches: [main]
    paths-ignore: ["**/*.md", "docs/**"]
  pull_request:
    branches: [main]
    paths-ignore: ["**/*.md", "docs/**"]
  workflow_dispatch:

concurrency:                         # a new push cancels the superseded run
  group: ci-${{ github.ref }}
  cancel-in-progress: true

permissions:
  contents: read

jobs:
  web:
    name: Web — lint, typecheck & build
    runs-on: ubuntu-latest
    defaults: { run: { working-directory: web } }
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: 22, cache: npm, cache-dependency-path: web/package-lock.json }
      - run: npm ci --ignore-scripts
      - run: npx tsc --noEmit
      - run: npm run lint
      - run: npm run build

  connector:
    name: Connector — build
    runs-on: windows-latest          # net*-windows TFMs need Windows
    defaults: { run: { working-directory: connector } }
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-dotnet@v6
        with: { dotnet-version: "10.0.x" }   # match the csproj TFM
      - run: dotnet build -c Release
      # - run: dotnet test -c Release        # once a test project exists
```

Python job: see `python-project-structure` (setup-uv → `uv sync --locked` → ruff → pytest).

- Mirror exactly what developers run locally (same scripts from `package.json`, same dotnet flags).
- Docs-only changes don't run CI (`paths-ignore`). Split jobs by `paths` further only when it pays off.
- `npm ci --ignore-scripts` unless the build needs install scripts (see `jikl-dependency-updates`) — then drop the flag and say why in a comment.

## Cost: minutes and builds are billed

Actions minutes (Windows ×2, macOS ×10 of Linux) and hosting builds (Vercel, EAS) cost money. Before adding or widening a workflow:

- **Local first.** If a local script (`npm run lint/build/test`, a dev script) gives the same answer, don't add CI for it. CI is the safety net for `main`, not the dev loop.
- **Narrow triggers.** `push` only on `main`, `pull_request`, tags for releases, `workflow_dispatch` for anything occasional. No `schedule` without a reason; no matrix unless several versions really ship.
- **Cheapest runner.** `ubuntu-latest` unless the build needs Windows/macOS; cache dependencies; no duplicate jobs between workflows.
- **Batched pushes.** Push a finished unit of work, not every commit; one push = one run. `[skip ci]` in the commit message skips push/PR workflows for that push.
- **Switches for deploys.** A deploy that runs on every push needs a way to turn it off: Vercel `ignoreCommand` (exit 0 = skip the build, e.g. when only docs changed) or `git.deploymentEnabled` per branch in `vercel.json`; heavy jobs behind `workflow_dispatch` or a tag.
- Ask the developer before adding a workflow that runs on every push or a heavy build (Windows/macOS, mobile builds, E2E).

## Release by tag

Pattern from the dokladio connector (`release-connector.yml`):

```yaml
on:
  push:
    tags: ["connector/v*"]
permissions:
  contents: write                     # only for creating the GitHub release
jobs:
  release:
    runs-on: windows-latest
    defaults: { run: { working-directory: connector } }
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-dotnet@v6
        with: { dotnet-version: "10.0.x" }
      - id: version
        shell: bash
        run: echo "version=${GITHUB_REF#refs/tags/connector/v}" >> "$GITHUB_OUTPUT"
      - run: >
          dotnet publish <App>.csproj -c Release -r win-x64 --self-contained true
          -p:PublishSingleFile=true -p:IncludeNativeLibrariesForSelfExtract=true
          -p:DebugType=none -p:DebugSymbols=false
          -p:Version=${{ steps.version.outputs.version }} -o publish
      - name: Zip + guards
        shell: pwsh
        run: |
          Compress-Archive -Path publish/<exe>, publish/appsettings.json, publish/README.txt -DestinationPath "publish/<name>-${{ steps.version.outputs.version }}.zip"
          if (Select-String -Path publish/appsettings.json -Pattern '"ApiKey": "[^"]+"') { throw "appsettings.json contains an ApiKey" }
          # + assert the configured URL is the production one
      - name: Upload
        shell: bash
        env: { RELEASE_TOKEN: "${{ secrets.<APP>_PROD_RELEASE_TOKEN }}" }
        run: |
          set -euo pipefail
          # sha256sum → prepare → PUT → publish (see connector-cloud-contract)
      - uses: softprops/action-gh-release@v3
        with: { files: "connector/publish/<name>-${{ steps.version.outputs.version }}.zip" }
```

- The tag is created by the dev script after its preconditions (`powershell-scripts`); the workflow trusts only the tag.
- **Guards before anything leaves the runner:** no secrets in packaged config, production URL, expected files present.
- Annotated-tag data (e.g. `auto-update: no`): `actions/checkout` drops the annotation — re-fetch the tag: `git fetch --force origin "+refs/tags/$tag:refs/tags/$tag"`.
- Publish flags identical to the dev script (comment both places).

## Rules

- **Least privilege:** top-level `permissions: contents: read`; widen per job only where needed (`contents: write` for releases, `pull-requests: write` for comments).
- **Secrets** only via `${{ secrets.X }}` into `env:`, never interpolated into a `run:` line directly; never `echo` them. Untrusted input (PR titles, branch names, issue text) also goes through `env:`, not `${{ }}` inside scripts (script injection).
- No `pull_request_target` with a checkout of the PR head.
- Action versions: use the same major as the repo's other workflows (currently `checkout@v7`, `setup-node@v7`, `setup-dotnet@v6`); for a new action check its releases page for the current major. Third-party actions from well-known publishers only; pin a full commit SHA for anything less established.
- `shell: bash` with `set -euo pipefail` for curl/jq glue; `shell: pwsh` for Windows/Compress-Archive steps.
- `curl -sf` (fail on HTTP errors) and `jq -r` for parsing responses.
- Node version in CI = the project's (`engines` / `.nvmrc`), ≥ 22.

## When a run fails

```bash
gh run list --limit 5
gh run view <id> --log-failed
```

Reproduce the failing step locally with the same command before changing the workflow; fix the code, not the check.
