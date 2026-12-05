import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export const alt = `${site.name} logo and tagline`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const css = await readFile(join(process.cwd(), "app/globals.css"), "utf8");
  const token = (name: string) =>
    css.match(new RegExp(`--color-${name}:\\s*([^;]+);`))?.[1] ?? "";
  const logo = await readFile(join(process.cwd(), "public/logo.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 48,
        background: token("paper"),
        color: token("ink"),
      }}
    >
      <img src={src} width={426} height={270} alt="" />
      <div style={{ fontSize: 52 }}>{site.tagline}</div>
    </div>,
    size,
  );
}
