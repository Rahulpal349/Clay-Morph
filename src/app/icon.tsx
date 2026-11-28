import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 18,
          background: "linear-gradient(135deg, #8B6DFF 0%, #6341EC 100%)",
          color: "#FFFFFF",
          fontSize: 34,
          fontWeight: 900,
        }}
      >
        C
      </div>
    ),
    { ...size }
  );
}
