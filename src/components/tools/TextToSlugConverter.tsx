"use client";

import { useMemo, useState } from "react";
import { Link2 } from "lucide-react";
import { textToSlug } from "@/lib/calculators/text";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

export default function TextToSlugConverter() {
  const [text, setText] = useState("10 Café Tips for Faster Next.js Apps (2026 Edition)!");
  const [separator, setSeparator] = useState<"-" | "_">("-");
  const [lowercase, setLowercase] = useState(true);

  const slug = useMemo(
    () => textToSlug(text, { separator, lowercase }),
    [text, separator, lowercase]
  );

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Title / Heading
        </h2>
        <InputField
          label="Source Text"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          leftIcon={<Link2 className="h-4 w-4" aria-hidden="true" />}
        />

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "-", label: "Hyphen (-)" },
              { id: "_", label: "Underscore (_)" },
            ] as const
          ).map((sep) => (
            <button
              key={sep.id}
              type="button"
              onClick={() => setSeparator(sep.id)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-extrabold ${
                separator === sep.id
                  ? "bg-[#7C5CFC] text-white"
                  : "bg-[#F4F1FF] text-[#5B5579] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
              }`}
            >
              {sep.label}
            </button>
          ))}
        </div>

        <label className="flex cursor-pointer items-center gap-2 rounded-2xl bg-[#F8F6FF] p-3 text-xs font-extrabold text-[#4F4A6D] dark:bg-[#1B1735] dark:text-[#C5BFE3]">
          <input
            type="checkbox"
            checked={lowercase}
            onChange={(e) => setLowercase(e.target.checked)}
            className="accent-[#7C5CFC]"
          />
          <span>Force lowercase</span>
        </label>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Clean URL Slug"
          hasError={!slug}
          emptyMessage="Type a heading or phrase to generate a URL-safe slug."
          copyText={slug}
          onReset={() => {
            setText("10 Café Tips for Faster Next.js Apps (2026 Edition)!");
            setSeparator("-");
            setLowercase(true);
          }}
          badge={
            slug && (
              <span className="rounded-full bg-[#E6F2FF] px-3 py-1 text-xs font-extrabold text-[#0369A1] dark:bg-[#1E3752] dark:text-[#7DD3FC]">
                {slug.length} characters
              </span>
            )
          }
          primaryDisplay={
            <span className="font-mono text-xl break-all sm:text-2xl">
              {slug || "—"}
            </span>
          }
          subtitle={
            slug && (
              <span className="font-mono text-xs">
                https://example.com/posts/<strong>{slug}</strong>
              </span>
            )
          }
        />
      </div>
    </div>
  );
}
