import { resume } from "@/content/resume";

const CLI = /\b(curl|wget|httpie|xh|powershell|libfetch|aria2)\b/i;

const bold = (s: string) => `\x1b[1m${s}\x1b[0m`;
const red = (s: string) => `\x1b[31m${s}\x1b[0m`;
const dim = (s: string) => `\x1b[2m${s}\x1b[0m`;

function wrap(text: string, width: number, indent: string): string {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > width) {
      lines.push(line.trim());
      line = w;
    } else line += " " + w;
  }
  if (line.trim()) lines.push(line.trim());
  return lines.map((l, i) => (i === 0 ? l : indent + l)).join("\n");
}

function render(color: boolean): string {
  const B = color ? bold : (s: string) => s;
  const R = color ? red : (s: string) => s;
  const D = color ? dim : (s: string) => s;
  const r = resume;
  const rule = "─".repeat(72);
  const out: string[] = [];
  out.push("", `${B(r.basics.name.toUpperCase())}${R(".")}  ${D(r.basics.label + " · Alexandria, Egypt · remote")}`, rule);
  out.push(`${r.basics.email}  ·  ${r.basics.url}`, `${r.basics.profiles.map((p) => p.url).join("  ·  ")}`, "");
  out.push(wrap(r.basics.summary, 72, ""), "");
  out.push(B("EXPERIENCE"), rule);
  for (const w of r.work) {
    const end = "endDate" in w && w.endDate ? w.endDate : "present";
    out.push(`${B(w.position)} · ${w.name}`, D(`${w.startDate} to ${end}${"location" in w && w.location ? " · " + w.location : ""}`));
    for (const hl of w.highlights) out.push(`  ${R("▪")} ${wrap(hl, 68, "    ")}`);
    out.push("");
  }
  out.push(B("SKILLS"), rule);
  for (const s of r.skills) out.push(`${(s.name + ":").padEnd(16)}${wrap(s.keywords.join(", "), 56, " ".repeat(16))}`);
  out.push("", B("EDUCATION"), rule, `${r.education[0].studyType} ${r.education[0].area}, ${r.education[0].institution}, ${r.education[0].startDate} to ${r.education[0].endDate}`);
  out.push("", D("pdf: /cv.pdf   json: /cv.json   web: " + r.basics.url), "");
  return out.join("\n");
}

export async function GET(request: Request) {
  const ua = request.headers.get("user-agent") ?? "";
  if (!CLI.test(ua)) {
    return Response.redirect(new URL("/cv.pdf", request.url), 302);
  }
  const color = !new URL(request.url).searchParams.has("plain");
  return new Response(render(color), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=300" } });
}
