"use client";

import { useState } from "react";
import Link from "next/link";
import SizeChart from "./SizeChart";
import { RequestQuote, MailIcon } from "@/components/icons";

interface ProductInfoProps {
  id: number;
  title: string;
  category: string;
  slug?: string;
  description?: string;
}

export default function ProductInfo({ id, title, category, description }: ProductInfoProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showSizeChart, setShowSizeChart] = useState(false);

  return (
    <div className="w-full flex flex-col">
      {/* Title & Badge */}
      <div className="flex flex-col gap-3 mb-6">
        <span
          className="inline-flex self-start items-center text-[10px] uppercase font-semibold"
          style={{
            letterSpacing: ".14em",
            color: "#5E0F28",
            border: "1px solid #E4D3BA",
            background: "#F2E6D4",
            padding: "5px 10px",
          }}
        >
          Wholesale pricing on request
        </span>
        <h1 className="m-0 font-anton uppercase text-[28px] sm:text-[36px] lg:text-[clamp(32px,3.4vw,42px)] leading-[1.08]">
          {title}
        </h1>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-6">
        <button
          onClick={() => setShowSizeChart(!showSizeChart)}
          className="inline-flex items-center gap-2 text-[12px] uppercase font-semibold cursor-pointer underline underline-offset-4 transition-colors hover:text-[#2A1A1F]"
          style={{ color: "#5E0F28", letterSpacing: ".1em" }}
        >
          Size guide
        </button>
        <span className="text-[12px] uppercase" style={{ color: "#5A464B", letterSpacing: ".1em" }}>
          {category}
        </span>
      </div>

      {showSizeChart && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ background: "rgba(36,6,15,.6)" }}
          onClick={() => setShowSizeChart(false)}
        >
          <div
            className="bg-white max-w-lg w-full max-h-[80vh] overflow-y-auto p-5 md:p-6"
            style={{ borderTop: "3px solid #D4A24C" }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Size chart"
          >
            <div className="flex justify-between items-center mb-5">
              <h3 className="m-0 font-anton uppercase text-[20px]" style={{ color: "#5E0F28" }}>
                Size chart
              </h3>
              <button
                onClick={() => setShowSizeChart(false)}
                className="cursor-pointer transition-colors hover:text-[#5E0F28]"
                style={{ color: "#5A464B" }}
                aria-label="Close size chart"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <SizeChart defaultTab={(category.toLowerCase().includes("lehenga") ? "lehenga" : "indo-western") as "indo-western" | "lehenga"} />
          </div>
        </div>
      )}

      {description && (
        <div className="text-[14px] md:text-[15px] leading-[1.75] mb-8" style={{ color: "#5A464B" }}>
          <p className="hidden md:block m-0">{description}</p>

          <div className="block md:hidden">
            <p className="inline m-0">
              {isExpanded ? description : description.length > 120 ? `${description.slice(0, 120)}...` : description}
            </p>
            {description.length > 120 && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="ml-2 inline text-[13px] font-semibold uppercase underline underline-offset-4 cursor-pointer"
                style={{ color: "#5E0F28", letterSpacing: ".06em" }}
              >
                {isExpanded ? "Read less" : "Read more"}
              </button>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 mb-10">
        <Link
          href={`/inquiry?product=${id}`}
          className="inline-flex items-center justify-center gap-2 w-full sm:flex-1 text-[14px] font-semibold transition-colors hover:bg-[#4A0B1F]"
          style={{ background: "#5E0F28", color: "#FFFFFF", minHeight: "52px", padding: "0 18px" }}
        >
          <RequestQuote size={16} />
          Request pricing
        </Link>
        <Link
          href={`/inquiry?product=${id}`}
          className="inline-flex items-center justify-center gap-2 w-full sm:flex-1 text-[14px] font-semibold transition-colors hover:bg-[#F2E6D4]"
          style={{ border: "1px solid #5E0F28", color: "#5E0F28", minHeight: "52px", padding: "0 18px" }}
        >
          <MailIcon size={16} />
          Inquire
        </Link>
      </div>
    </div>
  );
}
