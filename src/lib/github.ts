// Fetches repo stats at build time. In GitHub Actions, GITHUB_TOKEN raises the rate limit.
// Locally without a token you get 60 requests/hour, which is plenty for a few dozen apps.
export interface RepoStats {
  stars: number;
  forks: number;
  openIssues: number;
  language: string | null;
  pushedAt: string;
  license: string | null;
  release: { tag: string; url: string; publishedAt: string; downloads: number } | null;
}

const cache = new Map<string, Promise<RepoStats | null>>();
const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function gh(path: string) {
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (res.status === 404) return null;
  if (res.status === 403 || res.status === 429) {
    // Rate limited (common locally without GITHUB_TOKEN): build the page without stats.
    console.warn(`[stats] GitHub API rate limited on ${path}; set GITHUB_TOKEN for stats`);
    return null;
  }
  if (!res.ok) throw new Error(`GitHub API ${path}: ${res.status} ${res.statusText}`);
  return res.json();
}

async function load(repo: string): Promise<RepoStats | null> {
  const r = await gh(`/repos/${repo}`);
  if (!r) {
    console.warn(`[stats] no stats for ${repo} (not found, private, or rate limited)`);
    return null;
  }
  const rel = await gh(`/repos/${repo}/releases/latest`);
  return {
    stars: r.stargazers_count,
    forks: r.forks_count,
    openIssues: r.open_issues_count,
    language: r.language,
    pushedAt: r.pushed_at,
    license: r.license?.spdx_id ?? null,
    release: rel && {
      tag: rel.tag_name,
      url: rel.html_url,
      publishedAt: rel.published_at,
      downloads: rel.assets.reduce((n: number, a: { download_count: number }) => n + a.download_count, 0),
    },
  };
}

export function getStats(repo: string) {
  if (!cache.has(repo)) cache.set(repo, load(repo));
  return cache.get(repo)!;
}

export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
