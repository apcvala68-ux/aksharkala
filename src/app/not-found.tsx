"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[62vh] flex flex-col items-center justify-center px-5 py-20 text-center">
      <span
        className="inline-block text-[12px] uppercase"
        style={{
          border: "1px solid #E4D3BA",
          padding: "6px 12px",
          color: "#5A464B",
          letterSpacing: ".18em",
        }}
      >
        404
      </span>

      <h1 className="mt-5 mb-0 font-anton uppercase text-[30px] sm:text-[38px] md:text-[52px] leading-[1.06]">
        This page has wandered
      </h1>

      <p className="mt-3 mb-0 max-w-[420px] text-[14px] leading-[1.7]" style={{ color: "#5A464B" }}>
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>

      <div className="mt-8 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 font-semibold text-[15px] transition-colors hover:bg-[#4A0B1F]"
          style={{ background: "#5E0F28", color: "#FFFFFF", minHeight: "48px", padding: "0 24px" }}
        >
          Return home
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#E9C27A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
        <Link
          href="/collections"
          className="inline-flex items-center justify-center font-semibold text-[15px] transition-colors hover:bg-[#F2E6D4]"
          style={{ border: "1px solid #5E0F28", color: "#5E0F28", minHeight: "48px", padding: "0 24px" }}
        >
          Browse collections
        </Link>
      </div>
    </div>
  );
}
