import { ImageResponse } from "next/og";

interface ClayIconOptions {
  size: number;
  maskable?: boolean;
}

/**
 * Generates ClayTools PNG app icons via Next.js ImageResponse.
 * Maskable icons keep the emblem inside the central 72% safe zone on a full-bleed lavender-purple background.
 */
export function createClayIconResponse({
  size,
  maskable = false,
}: ClayIconOptions): ImageResponse {
  const paddingRatio = maskable ? 0.16 : 0;
  const radius = maskable ? 0 : Math.round(size * 0.24);
  const innerSize = Math.round(size * (1 - paddingRatio * 2));
  const innerRadius = Math.round(innerSize * 0.28);
  const fontSize = Math.round(innerSize * 0.56);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: radius,
          background: maskable
            ? "linear-gradient(135deg, #8B6DFF 0%, #6341EC 100%)"
            : "transparent",
        }}
      >
        <div
          style={{
            width: innerSize,
            height: innerSize,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: maskable ? innerRadius : radius,
            background: "linear-gradient(135deg, #8B6DFF 0%, #6341EC 100%)",
            border: maskable
              ? "none"
              : `${Math.max(2, Math.round(size * 0.03))}px solid rgba(255,255,255,0.28)`,
            color: "#FFFFFF",
            fontSize,
            fontWeight: 900,
            letterSpacing: "-0.04em",
          }}
        >
          C
        </div>
      </div>
    ),
    { width: size, height: size }
  );
}
