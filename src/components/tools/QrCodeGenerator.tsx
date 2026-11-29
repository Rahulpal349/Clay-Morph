"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Download, QrCode } from "lucide-react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { UnitSelect } from "@/components/ui/UnitSelect";

export default function QrCodeGenerator() {
  const [content, setContent] = useState("");
  const [fgColor, setFgColor] = useState("#1E1B3A");
  const [bgColor, setBgColor] = useState("#FFFFFF");
  const [ecLevel, setEcLevel] = useState<"L" | "M" | "Q" | "H">("M");
  const [svgMarkup, setSvgMarkup] = useState<string>("");
  const [pngDataUrl, setPngDataUrl] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const text = content.trim();
    if (!text) {
      const id = requestAnimationFrame(() => {
        if (active) {
          setSvgMarkup("");
          setPngDataUrl("");
          setError("Enter text or a URL to generate a QR code.");
        }
      });
      return () => {
        active = false;
        cancelAnimationFrame(id);
      };
    }

    const baseOpts = {
      errorCorrectionLevel: ecLevel,
      margin: 2,
      color: { dark: fgColor, light: bgColor },
    };

    Promise.all([
      QRCode.toString(text, { ...baseOpts, type: "svg" }),
      QRCode.toDataURL(text, { ...baseOpts, width: 512 }),
    ])
      .then(([svg, png]) => {
        if (!active) return;
        setSvgMarkup(svg);
        setPngDataUrl(png);
        setError(null);
      })
      .catch(() => {
        if (!active) return;
        setError("Content is too long for the selected QR error correction level.");
      });

    return () => {
      active = false;
    };
  }, [content, fgColor, bgColor, ecLevel]);

  const downloadPng = () => {
    if (!pngDataUrl) return;
    const a = document.createElement("a");
    a.href = pngDataUrl;
    a.download = "claytools-qr.png";
    a.click();
  };

  const downloadSvg = () => {
    if (!svgMarkup) return;
    const blob = new Blob([svgMarkup], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "claytools-qr.svg";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-6 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          QR Code Content
        </h2>
        <InputField
          label="URL, Text, or Wi-Fi String"
          type="text"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          leftIcon={<QrCode className="h-4 w-4" aria-hidden="true" />}
          placeholder="https://example.com"
          error={content.trim() !== "" ? (error ?? undefined) : undefined}
        />

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="qr-fg" className="text-sm font-extrabold text-[#2D294E] dark:text-[#EAE6FF]">
              Foreground
            </label>
            <input
              id="qr-fg"
              type="color"
              value={fgColor}
              onChange={(e) => setFgColor(e.target.value)}
              className="clay-input h-11 w-full cursor-pointer p-1"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="qr-bg" className="text-sm font-extrabold text-[#2D294E] dark:text-[#EAE6FF]">
              Background
            </label>
            <input
              id="qr-bg"
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="clay-input h-11 w-full cursor-pointer p-1"
            />
          </div>
        </div>

        <UnitSelect
          label="Error Correction"
          value={ecLevel}
          options={[
            { value: "L", label: "Low (7%)" },
            { value: "M", label: "Medium (15%)" },
            { value: "Q", label: "Quartile (25%)" },
            { value: "H", label: "High (30%)" },
          ]}
          onChange={(e) => setEcLevel(e.target.value as "L" | "M" | "Q" | "H")}
        />
      </ClayCard>

      <ClayCard className="flex flex-col items-center justify-center text-center md:col-span-6">
        {svgMarkup ? (
          <>
            <div
              role="img"
              aria-label="Generated QR code preview"
              style={{ backgroundColor: bgColor }}
              className="aspect-square w-full max-w-[240px] rounded-3xl border border-[#7C5CFC]/15 p-3 shadow-md [&>svg]:block [&>svg]:h-full [&>svg]:w-full"
              dangerouslySetInnerHTML={{ __html: svgMarkup }}
            />
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <ClayButton onClick={downloadPng} size="sm">
                <span className="inline-flex items-center gap-1.5">
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download PNG</span>
                </span>
              </ClayButton>
              <ClayButton variant="secondary" onClick={downloadSvg} size="sm">
                <span className="inline-flex items-center gap-1.5">
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download SVG</span>
                </span>
              </ClayButton>
            </div>
          </>
        ) : (
          <p className="text-sm font-bold text-[#5E597B] dark:text-[#B4AED6]">
            {error ?? "Rendering QR code…"}
          </p>
        )}
      </ClayCard>
    </div>
  );
}
