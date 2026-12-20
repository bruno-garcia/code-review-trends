import Link from "next/link";

/**
 * Site-wide notice that upstream data collapsed in 2026.
 * Details live in the "Known Data Gaps" section of the about page.
 */
export function DataNoticeBanner() {
  return (
    <div
      className="bg-amber-900 text-amber-100 px-4 py-2 text-center text-sm"
      role="note"
      data-testid="data-notice-banner"
    >
      ⚠️ Data after February 2026 is unreliable: our upstream source, GH
      Archive, is missing most GitHub events. Recent declines, growth rates, and
      rankings may not reflect real usage.{" "}
      <Link href="/about#data-gaps" className="underline hover:text-white">
        Learn more
      </Link>
    </div>
  );
}
