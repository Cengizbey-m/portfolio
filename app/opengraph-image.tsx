import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { totalXp } from "@/data/badges";
import { levelColor, levelFromXp } from "@/lib/level";

export const runtime = "nodejs";
export const alt = "Muhammed Cengiz, full-stack developer in the Greater Toronto Area";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The link preview a recruiter sees in LinkedIn or Slack. It is the profile
// header in miniature: same avatar frame, same green "in-game" line, same
// level ring, and the level comes from the same badge math as the site.
export default async function OpengraphImage() {
  const avatar = await readFile(path.join(process.cwd(), "public", "steam", "avatar.jpg"));
  const avatarSrc = `data:image/jpeg;base64,${avatar.toString("base64")}`;
  const { level } = levelFromXp(totalXp);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "linear-gradient(180deg, #1b2838 0%, #171d25 100%)",
          color: "#acb2b8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", gap: 40 }}>
          <div
            style={{
              display: "flex",
              padding: 4,
              background: "linear-gradient(180deg, #90ba3c, #4c6b22)",
            }}
          >
            {/* ImageResponse renders plain <img>; next/image does not apply here. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={avatarSrc} width={232} height={232} alt="" style={{ objectFit: "cover" }} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingTop: 6 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", fontSize: 64, color: "#ffffff", lineHeight: 1.05 }}>
                Muhammed Cengiz
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ display: "flex", fontSize: 32, color: "#ffffff" }}>Level</div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 60,
                    height: 60,
                    borderRadius: 999,
                    border: `3px solid ${levelColor(level)}`,
                    fontSize: 28,
                    color: "#ffffff",
                  }}
                >
                  {level}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", marginTop: 14, fontSize: 26, color: "#8f98a0" }}>
              Greater Toronto Area, Canada | Canadian permanent resident
            </div>
            <div style={{ display: "flex", marginTop: 26, fontSize: 38, color: "#66c0f4" }}>
              Full-Stack Developer
            </div>
            <div style={{ display: "flex", marginTop: 8, fontSize: 28, color: "#90ba3c" }}>
              Open to full-time roles, GTA or remote
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            paddingTop: 24,
            borderTop: "1px solid rgba(255,255,255,0.08)",
            fontSize: 26,
          }}
        >
          <div style={{ display: "flex", color: "#c6d4df" }}>
            Sole developer of thetripman.com, a booking and payments platform, since Aug 2025
          </div>
          <div style={{ display: "flex", color: "#8f98a0" }}>
            Capstone ranked #1 of 50+ at Sheridan | Public code: Cited and LANdlord
          </div>
        </div>
      </div>
    ),
    size,
  );
}
