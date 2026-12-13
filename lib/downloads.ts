const REPO = 'JiKl-coding/jikl-tools'
const API = `https://api.github.com/repos/${REPO}`

/** Tools released in the public jikl-tools repo under tags `<tool>/v<version>`, with the name of the package. */
const TOOLS = {
  'jikl-hotkeys': /^jikl-hotkeys-[\d.]+-win-x64\.zip$/,
  'git-tools': /^git-tools-[\d.]+\.zip$/,
} as const

export type ToolName = keyof typeof TOOLS

export type ToolRelease = { version: string; sizeBytes: number; url: string }

export const isToolName = (value: string): value is ToolName =>
  Object.prototype.hasOwnProperty.call(TOOLS, value)

export const releasesPageUrl = (tool: ToolName) =>
  `https://github.com/${REPO}/releases?q=${tool}&expanded=true`

export const toolDetailsUrl = (tool: ToolName) => `https://github.com/${REPO}#${tool}`

async function github<T>(path: string): Promise<T | null> {
  const res = await fetch(`${API}${path}`, {
    headers: { Accept: 'application/vnd.github+json' },
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(8000),
  })
  return res.ok ? res.json() : null
}

const compareVersions = (a: string, b: string) => a.localeCompare(b, 'en', { numeric: true })

/** Newest published release of a tool, or null when GitHub is unavailable. */
export async function getLatestRelease(tool: ToolName): Promise<ToolRelease | null> {
  try {
    // "releases/latest" is shared by all tools in the repo, so the versions are read from the tool's own tags.
    const prefix = `refs/tags/${tool}/v`
    const refs = await github<{ ref: string }[]>(`/git/matching-refs/tags/${tool}/v`)
    const versions = (refs ?? [])
      .map(({ ref }) => ref.slice(prefix.length))
      .filter((version) => /^\d+(\.\d+)*$/.test(version))
      .sort(compareVersions)
      .reverse()

    // A fresh tag may not have its release or package yet, then the previous version is used.
    for (const version of versions.slice(0, 3)) {
      const release = await github<{
        assets: { name: string; size: number; browser_download_url: string }[]
      }>(`/releases/tags/${tool}/v${version}`)
      const asset = release?.assets.find(({ name }) => TOOLS[tool].test(name))
      if (asset) return { version, sizeBytes: asset.size, url: asset.browser_download_url }
    }
  } catch (error) {
    console.error(`Loading the latest ${tool} release failed`, error)
  }
  return null
}
