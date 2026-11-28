import Link from "next/link";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
      <ClayCard padding="lg">
        <span aria-hidden="true" className="text-5xl">
          🧭
        </span>
        <h1 className="mt-4 text-3xl font-black text-[#1E1B3A] dark:text-white">
          Page Not Found
        </h1>
        <p className="mt-2 text-sm font-semibold text-[#6F6B8A] dark:text-[#A9A2CC]">
          We couldn&apos;t find that tool or page. Try searching or returning
          home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/">
            <ClayButton withArrow>Back Home</ClayButton>
          </Link>
          <Link href="/search">
            <ClayButton variant="secondary">Explore Tools</ClayButton>
          </Link>
        </div>
      </ClayCard>
    </div>
  );
}
