import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/site";

export const alt = `${site.name}: a private coffee meetup for women founders in ${site.city}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (file: string) => readFile(join(process.cwd(), "src/assets", file));

export default async function OpengraphImage() {
  const [medium, semibold, italic] = await Promise.all([
    font("Fraunces-500.woff"),
    font("Fraunces-600.woff"),
    font("Fraunces-500-italic.woff"),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#1f3a2f", padding: 36, fontFamily: "Fraunces" }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "#f4efe6",
            borderRadius: 40,
            padding: "56px 64px",
            color: "#17271f",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", fontSize: 34, fontWeight: 600 }}>{site.name}</div>
            <div
              style={{
                display: "flex",
                background: "#1f3a2f",
                color: "#f4efe6",
                borderRadius: 999,
                padding: "10px 24px",
                fontSize: 24,
              }}
            >
              {site.city} · {site.seats} seats
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 104, lineHeight: 1, fontWeight: 500 }}>
            <span>Strong coffee.</span>
            <span style={{ display: "flex" }}>
              <span style={{ color: "#1f3a2f" }}>Stronger</span>
              <span>&nbsp;founders.</span>
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 30 }}>
            <span style={{ color: "#4b5a52" }}>A private coffee meetup for women founders</span>
            <span
              style={{
                display: "flex",
                background: "#e6dcc6",
                borderRadius: 999,
                padding: "12px 28px",
                fontWeight: 600,
              }}
            >
              Apply for a seat →
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Fraunces", data: medium, style: "normal", weight: 500 },
        { name: "Fraunces", data: semibold, style: "normal", weight: 600 },
        { name: "Fraunces", data: italic, style: "italic", weight: 500 },
      ],
    },
  );
}
