import { headers } from "next/headers";

// Real deploy data: Vercel injects the commit at build time and reports the
// edge region that served this request in the x-vercel-id header.
export async function GET() {
  const h = await headers();
  const vercelId = h.get("x-vercel-id"); // e.g. "fra1::iad1::abc123"
  const region = vercelId?.split("::")[0] ?? process.env.VERCEL_REGION ?? null;
  const owner = process.env.VERCEL_GIT_REPO_OWNER;
  const slug = process.env.VERCEL_GIT_REPO_SLUG;
  return Response.json(
    {
      sha: process.env.VERCEL_GIT_COMMIT_SHA ?? null,
      ref: process.env.VERCEL_GIT_COMMIT_REF ?? null,
      builtAt: process.env.BUILD_TIME ?? new Date().toISOString(),
      region,
      repo: owner && slug ? `${owner}/${slug}` : null,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
