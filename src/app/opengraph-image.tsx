import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { siteConfig } from "@/content/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [semibold, regular] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Geist-SemiBold.ttf")),
    readFile(join(process.cwd(), "assets/fonts/Geist-Regular.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#101C35",
          backgroundImage:
            "radial-gradient(circle at 85% 0%, rgba(53,106,230,0.55), transparent 55%), radial-gradient(circle at 100% 100%, rgba(92,200,232,0.25), transparent 45%)",
          fontFamily: "Geist",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="52" height="52" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="8" fill="#18264A" />
            <path d="M10 21.5 L16 10.5 L22 21.5" fill="none" stroke="#5CC8E8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="10" cy="21.5" r="2.6" fill="#fff" />
            <circle cx="22" cy="21.5" r="2.6" fill="#5CC8E8" />
            <circle cx="16" cy="10.5" r="2.6" fill="#356AE6" stroke="#fff" strokeWidth="1.2" />
          </svg>
          <div style={{ fontSize: 30, fontWeight: 600, letterSpacing: -0.5 }}>{siteConfig.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 22,
              color: "#8FDBF0",
              letterSpacing: 4,
              textTransform: "uppercase",
              marginBottom: 24,
            }}
          >
            Healthcare software development
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 66, fontWeight: 600, lineHeight: 1.08, letterSpacing: -2.2, maxWidth: 1000 }}>
            When healthcare software can&rsquo;t do what you need,&nbsp;
            <span style={{ color: "#5CC8E8" }}>we build what does.</span>
          </div>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {["Custom software", "Integrations", "Workflow automation", "AI solutions", "Dashboards"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                fontSize: 20,
                color: "#E8EDF6",
                padding: "10px 20px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.18)",
                background: "rgba(255,255,255,0.05)",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: semibold, weight: 600, style: "normal" },
        { name: "Geist", data: regular, weight: 400, style: "normal" },
      ],
    },
  );
}
