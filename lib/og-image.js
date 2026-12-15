import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = "Hussein Khamis, full-stack developer. The <kham;s> logo on a dark background.";

const GREEN = "#4ade80";
const DIM_GREEN = "rgba(74,222,128,0.6)";

// Shared by opengraph-image and twitter-image: dark card, <kham;s> logo with
// the green semicolon (same paths as the site loader), name and role underneath.
export async function renderOgImage() {
  const [bold, medium] = await Promise.all([
    readFile(join(process.cwd(), "app/fonts/GeistMono-Bold.ttf")),
    readFile(join(process.cwd(), "app/fonts/GeistMono-Medium.ttf")),
  ]);

  const fs = 168; // logo font size
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0b0a",
          backgroundImage:
            "radial-gradient(700px 420px at 78% 0%, rgba(74,222,128,0.10), rgba(10,11,10,0))",
          fontFamily: "Geist Mono",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: fs,
            fontWeight: 700,
            lineHeight: 1.3,
            color: "#f2f4f2",
          }}
        >
          <span style={{ color: DIM_GREEN }}>&lt;</span>
          <span>kham</span>
          <svg
            viewBox="0 -1005 600 1300"
            width={fs * 0.6}
            height={fs * 1.3}
            style={{ marginRight: -fs * 0.1 }}
          >
            <path
              d="M221 -366V-517H379V-366Z"
              fill={GREEN}
              stroke={GREEN}
              strokeWidth={14}
              strokeLinejoin="miter"
            />
            <path
              d="M228 162L288 0H222V-151H378V-14L312 162Z"
              fill={GREEN}
              stroke={GREEN}
              strokeWidth={14}
              strokeLinejoin="miter"
            />
          </svg>
          <span>s</span>
          <span style={{ color: DIM_GREEN }}>&gt;</span>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 46,
            fontWeight: 500,
            color: "#e6e9e6",
            letterSpacing: -1,
          }}
        >
          Hussein Khamis
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 12,
            fontSize: 30,
            fontWeight: 500,
            color: "#8f968f",
          }}
        >
          Full-stack developer · Beirut
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Geist Mono", data: bold, weight: 700, style: "normal" },
        { name: "Geist Mono", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}
