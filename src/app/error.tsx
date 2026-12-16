"use client";

import { useEffect } from "react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[62vh] flex flex-col items-center justify-center px-5 py-20 text-center">
      <span
        className="inline-block text-[12px]"
        style={{ border: "1px solid #E4D3BA", padding: "6px 12px", color: "#5A464B" }}
      >
        Something went wrong
      </span>

      <h2 className="mt-5 mb-0 font-anton uppercase text-[28px] sm:text-[34px] md:text-[42px] leading-[1.08]">
        A thread came loose
      </h2>

      <p className="mt-3 mb-0 max-w-[420px] text-[14px] leading-[1.7]" style={{ color: "#5A464B" }}>
        An unexpected error occurred while loading this page. Please try again.
      </p>

      <button
        onClick={reset}
        className="mt-8 inline-flex items-center justify-center gap-2 cursor-pointer font-semibold text-[15px] transition-colors hover:bg-[#4A0B1F]"
        style={{ background: "#5E0F28", color: "#FFFFFF", minHeight: "48px", padding: "0 24px" }}
      >
        Try again
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#E9C27A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M21 12a9 9 0 1 1-2.64-6.36" />
          <path d="M21 3v6h-6" />
        </svg>
      </button>
    </div>
  );
}
