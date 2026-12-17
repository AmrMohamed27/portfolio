import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import nextConfig from "../../next.config";

const ROOT = process.cwd();

export type RouteInfo = { path: string; kind: "page" | "handler"; rendering: "static" | "dynamic" };

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/^(page|route)\.tsx?$/.test(name)) out.push(full);
  }
  return out;
}

/** Routes, read from src/app at build time. */
export function getRoutes(): RouteInfo[] {
  const appDir = path.join(ROOT, "src", "app");
  return walk(appDir)
    .map((file) => {
      const rel = path.relative(appDir, path.dirname(file)).split(path.sep).filter((s) => s !== "[locale]");
      const p = "/" + rel.join("/");
      const isHandler = path.basename(file).startsWith("route");
      const src = readFileSync(file, "utf8");
      const dynamic = isHandler && !src.includes('"force-static"');
      return { path: p === "/" ? "/" : p, kind: isHandler ? "handler" : "page", rendering: dynamic ? "dynamic" : "static" } as RouteInfo;
    })
    .sort((a, b) => a.path.localeCompare(b.path));
}

/** Runtime dependencies, read from package.json at build time. */
export function getDependencies(): [string, string][] {
  const pkg = JSON.parse(readFileSync(path.join(ROOT, "package.json"), "utf8")) as { dependencies: Record<string, string> };
  return Object.entries(pkg.dependencies);
}

/** Rewrites, read from next.config.ts. */
export async function getRewrites(): Promise<{ source: string; destination: string }[]> {
  const r = await nextConfig.rewrites?.();
  if (!r) return [];
  if (Array.isArray(r)) return r;
  return [...(r.beforeFiles ?? []), ...(r.afterFiles ?? []), ...(r.fallback ?? [])];
}
