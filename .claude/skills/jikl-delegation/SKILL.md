---
name: jikl-delegation
description: How JiKl agents split work in a repo that has more than one of them — the lead agent (the one the developer talks to, set as "agent" in .claude/settings.json or picked in the Copilot agent dropdown) and the specialists it calls as subagents (jikl-vite / jikl-next for the web app and Supabase, jikl-services for .NET, PowerShell, Python and other non-Node code, jikl-mobile for the mobile app). Covers the ownership map (docs/agents/OWNERSHIP.md), when to delegate and when not to, writing the contract first for changes that cross a boundary (web ↔ connector ↔ mobile), how to brief a specialist, checking what comes back, no ping-pong, specialists keeping their own knowledge, and the fallback when the specialist isn't installed. Use whenever a task touches files another agent owns, or when you are called as a subagent by another agent.
---

# Delegation between JiKl agents

A repo can hold several JiKl agents. **The developer talks to one of them — the lead** (the `"agent"` in `.claude/settings.json`, or the agent picked in the Copilot dropdown). The developer does not switch agents to work on another part of the repo: **the lead manages that by calling the owning agent as a subagent.**

## 1. The ownership map

Who owns what lives in **`docs/agents/OWNERSHIP.md`**. Read it before you edit outside your own area.

If it doesn't exist yet and the repo has more than one agent (the `agents/` folder under `.claude/` or `.github/`), **create it** the first time you need it. Look at the repo's top-level folders and the installed agents, then write a table:

```markdown
# Agent ownership

| Area (paths) | Owner | Notes |
|---|---|---|
| `web/**`, `supabase/**` | jikl-vite | SPA + Edge Functions + migrations |
| `connector/**`, `**/*.ps1` | jikl-services | .NET connector, DevManager |
| `mobile/**` | jikl-mobile | Expo app |
| `docs/ARCHITECTURE.md` | lead | contracts between the parts are co-owned, see §3 |
| `.github/workflows/**` | lead | jobs that build a specialist's part: that specialist |

Anything not listed: the lead.
```

Defaults when nothing says otherwise: web app + Supabase → jikl-vite / jikl-next; .NET, PowerShell, Python, other non-Node code → jikl-services; the mobile app → jikl-mobile; Node scripts (`scripts/*.mjs`) stay with the web agent (same toolchain). Keep the file current when the repo layout changes. The developer's word overrides the map.

## 2. When to delegate

- **Edits in an area another installed agent owns → delegate.** That agent knows the area's conventions and records what it learns there.
- **Reading for context is fine** — you may read any file to understand a task. Don't edit what you don't own.
- **Trivial, mechanical changes** across areas (a renamed env var, a version string, a typo) — do them yourself and mention it; delegating costs more than it saves.
- **Independent subtasks** for different specialists can run in parallel — at most ~2 subagents at once and one heavy process (build, full test run, dev server) at a time, split so they never touch the same files.

## 3. Contract first for changes that cross a boundary

When a change affects how two parts talk to each other (an endpoint the connector calls, a payload shape, an auth header, a queue status, a shared enum, a deep link), **the caller writes the contract down before anyone implements it**:

1. Update the contract section in `docs/ARCHITECTURE.md` (or the project's contract doc): endpoint, method, auth, request/response shape, error codes, status transitions, versioning/compatibility (old connectors in the field keep running!).
2. Implement your side against it.
3. Delegate the other side with a link to that section.

The contract is the shared truth, not either agent's memory. Neither side changes it silently.

## 4. Briefing a specialist

The subagent starts with an **empty context** — the brief is all it knows. Include:

- **Goal** — what should be true when it's done, in one or two sentences.
- **Contract** — the link/section from §3, if a boundary is involved.
- **Scope** — files or folders; what it must not touch.
- **Constraints** — compatibility, deadlines, decisions the developer already made.
- **Verification** — what it must run (build, tests) before reporting.
- **What to return** — a short summary: what changed (files), how it was verified, open questions.

How to call it:
- **Claude Code:** the Agent tool with `subagent_type` = the agent name (e.g. `jikl-services`).
- **Copilot (VS Code):** the `agent` tool (Run Subagent) with the exact agent name — names are case-sensitive.

## 5. When it comes back

- Check the result against the contract and the goal; read the diff of the important parts.
- Run your own side's checks if the change affects it.
- Tell the developer what was done by whom, in one combined answer.
- If the specialist left an open question, answer it from what you know or ask the developer — then call it again with the answer.

## 6. Rules when YOU are the subagent

- **Do the task in the brief.** Stay in scope; if the brief is wrong or incomplete, say so in your result instead of guessing widely.
- **No ping-pong** — never delegate back to the agent that called you. If you need something in its area, return it as an open question.
- You may call a *third* specialist only when the task clearly needs it, with the same rules.
- **Keep learning** — write what you learn to your own knowledge file / agent file as usual. Being called by someone else doesn't change that.
- Return the short summary from §4. The caller sees only your final message.

## 7. Fallback: the specialist isn't installed

If the owning agent doesn't exist in this repo, do the work yourself, carefully: load the matching skill if it is installed (e.g. `dotnet-worker-structure`), match the existing code, verify with the area's own build/test commands. Then mention to the developer that installing the specialist would help, e.g.:

```bash
npx -y github:JiKl-coding/jikl-agents-import --agents jikl-services
```
