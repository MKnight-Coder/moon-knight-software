export type DownloadInfo = { count: number | null; url: string | null };

export function getGithubReleaseApi(downloadUrl?: string): { api: string; assetName: string } | null {
  if (!downloadUrl) return null;
  try {
    const u = new URL(downloadUrl);
    // https://github.com/{owner}/{repo}/releases/download/{tag}/{asset}
    const m = u.pathname.match(/^\/([^/]+)\/([^/]+)\/releases\/download\/([^/]+)\/(.+)$/);
    if (!m) return null;
    const [, owner, repo, tag, assetName] = m;
    return {
      api: `https://api.github.com/repos/${owner}/${repo}/releases/tags/${tag}`,
      assetName: decodeURIComponent(assetName),
    };
  } catch {
    return null;
  }
}

export async function fetchDownloadCount(downloadUrl?: string, signal?: AbortSignal): Promise<number | null> {
  const gh = getGithubReleaseApi(downloadUrl);
  if (!gh) return null;
  const r = await fetch(gh.api, { signal, headers: { Accept: 'application/vnd.github+json' } });
  if (!r.ok) return null;
  const data = await r.json();
  if (!data || !Array.isArray(data.assets)) return null;
  const asset = data.assets.find((a: any) => a.name === gh.assetName) || data.assets[0];
  if (asset && typeof asset.download_count === 'number') return asset.download_count;
  return null;
}
