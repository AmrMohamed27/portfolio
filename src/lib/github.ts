const REPO = process.env.VERCEL_GIT_REPO_OWNER && process.env.VERCEL_GIT_REPO_SLUG
  ? `${process.env.VERCEL_GIT_REPO_OWNER}/${process.env.VERCEL_GIT_REPO_SLUG}`
  : "AmrMohamed27/portfolio";

export const repo = REPO;

export type Commit = { sha: string; date: string; message: string; url: string };
export type Deploy = { sha: string; environment: string; createdAt: string; state: string | null };

async function gh<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}${path}`, {
      headers: {
        Accept: "application/vnd.github+json",
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getCommits(branch: string, limit = 30): Promise<Commit[] | null> {
  const data = await gh<{ sha: string; html_url: string; commit: { message: string; author: { date: string } } }[]>(
    `/commits?sha=${encodeURIComponent(branch)}&per_page=${limit}`,
  );
  return data?.map((c) => ({ sha: c.sha, date: c.commit.author.date, message: c.commit.message.split("\n")[0], url: c.html_url })) ?? null;
}

export async function getDeploys(limit = 12): Promise<Deploy[] | null> {
  const data = await gh<{ id: number; sha: string; environment: string; created_at: string }[]>(`/deployments?per_page=${limit}`);
  if (!data) return null;
  return Promise.all(
    data.map(async (d) => {
      const statuses = await gh<{ state: string }[]>(`/deployments/${d.id}/statuses?per_page=1`);
      return { sha: d.sha, environment: d.environment, createdAt: d.created_at, state: statuses?.[0]?.state ?? null };
    }),
  );
}
