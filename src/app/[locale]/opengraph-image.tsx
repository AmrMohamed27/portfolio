import { ImageResponse } from "next/og";
import { getDictionary, isLocale, locales } from "@/content";

export const alt = "AM-27 · Amr Mohamed, full-stack engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function archivo(weight: number): Promise<ArrayBuffer | null> {
  try {
    // Without a browser User-Agent, the CSS API answers with TrueType, which ImageResponse can read.
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75,${weight}`)).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

// The datasheet header as a share card. The text stays English (the loaded
// Archivo has no Arabic glyphs), so the Arabic page shares the same card.
export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : "en");
  const ink = "#121212";
  const red = "#c4122f";
  const pins = ["CV.PDF", "CV.JSON", "EMAIL", "GITHUB", "LINKEDIN"];
  const [bold, semi] = await Promise.all([archivo(700), archivo(600)]);
  const right = ["MYQUERY", "OFFLINE AI", "ONE SERVER", "WESTMINSTER", "VENDOGRAM"];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#fcfcfa", color: ink, padding: "56px 64px", fontFamily: bold ? "Archivo" : "sans-serif" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderBottom: `6px solid ${ink}`, paddingBottom: 14 }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 800, letterSpacing: -2 }}>
            AM-27<span style={{ color: red }}>.</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", fontSize: 22, color: "#5e5d58" }}>
            <span>Full-stack engineer · products and infrastructure</span>
            <span>Datasheet · Alexandria, Egypt</span>
          </div>
        </div>
        <div style={{ display: "flex", flex: 1, marginTop: 40, gap: 48 }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1.3 }}>
            <div style={{ fontSize: 68, fontWeight: 600, lineHeight: 1.05, letterSpacing: -1.5 }}>
              {locale === "ar" ? "I build products and run the servers they live on." : t.home.headline}
            </div>
            <div style={{ marginTop: 28, fontSize: 26, color: "#33332f" }}>Amr Mohamed · TypeScript · Python · k3s · LLM products</div>
          </div>
          <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-end", fontSize: 18, fontFamily: "monospace" }}>
              {pins.map((p) => (
                <div key={p} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {p}
                  <div style={{ width: 26, height: 3, background: ink }} />
                </div>
              ))}
            </div>
            <div style={{ width: 90, height: 300, border: `4px solid ${ink}`, display: "flex", alignItems: "flex-start", padding: 10 }}>
              <div style={{ width: 12, height: 12, borderRadius: 6, border: `2px solid ${ink}` }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, fontSize: 18, fontFamily: "monospace" }}>
              {right.map((p) => (
                <div key={p} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 26, height: 3, background: ink }} />
                  {p}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        ...(bold ? [{ name: "Archivo", data: bold, weight: 700 as const, style: "normal" as const }] : []),
        ...(semi ? [{ name: "Archivo", data: semi, weight: 600 as const, style: "normal" as const }] : []),
      ],
    },
  );
}
