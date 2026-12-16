"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import TempleDivider from "@/components/landing/TempleDivider";

const steps = [
  {
    n: "01",
    title: "The Thread",
    body: "Raw silk is harvested and hand-reeled in the mulberry groves of Varanasi.",
  },
  {
    n: "02",
    title: "The Loom",
    body: "Master weavers work on century-old pit looms, often from memory.",
  },
  {
    n: "03",
    title: "The Dye",
    body: "Botanical pigments such as indigo, turmeric and pomegranate. Every batch varies.",
  },
  {
    n: "04",
    title: "The Art",
    body: "After weeks at the loom, each motif, zari thread and border is inspected by hand.",
  },
];

const charter = ["Slow fashion", "Organic natural dyes", "Fair-trade practices", "Artisans first"];

const primaryBtn =
  "inline-flex items-center justify-center font-semibold text-[15px] transition-colors hover:bg-[#4A0B1F]";
const secondaryBtn =
  "inline-flex items-center justify-center font-semibold text-[15px] transition-colors hover:bg-[#F2E6D4]";

export default function HeritagePage() {
  const [muted, setMuted] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  const postToYT = useCallback((func: string) => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func, args: "" }),
      "*"
    );
  }, []);

  const toggleMute = useCallback(() => {
    const next = !muted;
    postToYT(next ? "mute" : "unMute");
    setMuted(next);
  }, [muted, postToYT]);

  return (
    <main>
      <link rel="preconnect" href="https://www.youtube.com" />
      <link rel="preconnect" href="https://i.ytimg.com" />

      {/* HERO */}
      <section
        ref={heroRef}
        className="relative w-full min-h-[86svh] md:min-h-dvh flex items-center overflow-hidden"
        style={{ background: "#5E0F28" }}
      >
        <div className="absolute inset-0 z-0">
          <iframe
            ref={iframeRef}
            src="https://www.youtube.com/embed/UUthE98fmlY?autoplay=1&mute=1&controls=0&rel=0&loop=1&playlist=UUthE98fmlY&playsinline=1&enablejsapi=1"
            title="Aksharkala Heritage"
            allow="autoplay; encrypted-media"
            className="absolute inset-0 w-full h-full object-cover scale-100 md:scale-110"
            style={{ border: 0 }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(0deg, rgba(36,6,15,.92) 0%, rgba(36,6,15,.7) 34%, rgba(36,6,15,.32) 62%, rgba(36,6,15,.12) 100%)",
            }}
          />
          <div className="absolute inset-0" style={{ background: "rgba(58,9,26,.18)" }} />
        </div>

        <button
          onClick={toggleMute}
          className="absolute bottom-6 left-5 md:bottom-10 md:left-10 z-20 w-11 h-11 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-colors cursor-pointer"
          style={{ background: "rgba(36,6,15,.55)", border: "1px solid rgba(233,194,122,.4)", color: "#E9C27A" }}
          aria-label={muted ? "Unmute video" : "Mute video"}
        >
          {muted ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            </svg>
          )}
        </button>

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 md:px-10 py-24 text-center">
          <p
            className="m-0 mb-4 text-[12px] md:text-[13px] uppercase font-semibold"
            style={{ letterSpacing: ".18em", color: "#E9C27A" }}
          >
            Our Legacy
          </p>
          <h1 className="m-0 mx-auto max-w-[900px] font-anton uppercase text-[34px] sm:text-[44px] md:text-[clamp(44px,6vw,80px)] leading-[1.04] text-[#FAF3E8]">
            Woven in threads of time and tradition
          </h1>
          <p className="mt-6 mb-0 mx-auto max-w-[600px] text-[15px] md:text-[17px] leading-[1.65] text-[#EBD3DA]">
            For two generations our artisans have preserved traditional hand-weaving, making textiles that become heirlooms rather than passing fashion.
          </p>
        </div>
      </section>

      <TempleDivider />

      {/* THE CRAFT */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-14 items-center">
          <div
            className="w-full lg:flex-1 relative overflow-hidden"
            style={{ height: "clamp(280px, 46vw, 460px)", clipPath: "polygon(14% 0, 100% 0, 100% 100%, 0 100%, 0 14%)" }}
          >
            <Image
              src="/landing/hero-1600.webp"
              alt="Hand-woven silk with gold zari"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="w-full lg:flex-1">
            <span
              className="inline-block text-[12px]"
              style={{ border: "1px solid #E4D3BA", padding: "6px 12px", color: "#5A464B" }}
            >
              The Craft
            </span>
            <h2 className="mt-[18px] mb-0 font-anton uppercase text-[28px] sm:text-[34px] md:text-[clamp(34px,4vw,52px)] leading-[1.08]">
              The art of the weave
            </h2>
            <p className="mt-5 mb-0 text-[14px] md:text-[15px] leading-[1.75] max-w-[520px]" style={{ color: "#5A464B" }}>
              Luxury, for us, comes from deliberate, skilled handwork rather than speed. Each garment blends heritage technique with contemporary style, carrying centuries of craft into today&apos;s wardrobes.
            </p>
            <Link
              href="/collections"
              className={`${primaryBtn} mt-7 w-full sm:w-auto`}
              style={{ background: "#5E0F28", color: "#FFFFFF", minHeight: "48px", padding: "0 28px" }}
            >
              Explore craftsmanship
            </Link>
          </div>
        </div>
      </section>

      {/* PROCESS TIMELINE */}
      <section className="kolam text-white">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-16 md:py-24">
          <div className="flex flex-col md:flex-row md:flex-wrap md:justify-between md:items-end gap-4 md:gap-6">
            <div>
              <p
                className="m-0 text-[12px] md:text-[13px] uppercase font-semibold"
                style={{ letterSpacing: ".18em", color: "#E9C27A" }}
              >
                The Making of a Masterpiece
              </p>
              <h2 className="mt-3.5 mb-0 font-anton uppercase text-[28px] sm:text-[34px] md:text-[clamp(34px,4vw,52px)] leading-[1.08]">
                From thread to treasure
              </h2>
            </div>
            <p className="m-0 md:max-w-[380px] text-[14px] md:text-[15px] leading-[1.65]" style={{ color: "#EBD3DA" }}>
              Four stages, weeks of patient work, and a maker&apos;s signature in every border.
            </p>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-10 md:mt-14"
            style={{ borderTop: "1px solid rgba(255,255,255,.2)" }}
          >
            {steps.map((step, i) => (
              <div
                key={step.n}
                className="pt-7 pb-7 md:pb-2 lg:pb-2"
                style={{
                  borderBottom: "1px solid rgba(255,255,255,.2)",
                  borderRight: i === steps.length - 1 ? "none" : "1px solid rgba(255,255,255,.2)",
                  paddingRight: "24px",
                  paddingLeft: i === 0 ? 0 : "24px",
                }}
              >
                <div className="font-anton text-[44px] md:text-[56px] leading-none" style={{ color: "#E9C27A" }}>
                  {step.n}
                </div>
                <div className="mt-4 font-anton uppercase text-[20px] md:text-[24px]">{step.title}</div>
                <p className="mt-3 mb-0 text-[14px] leading-[1.65]" style={{ color: "#EBD3DA" }}>
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUSTAINABILITY */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-14 items-center">
          <div className="w-full lg:flex-1">
            <span
              className="inline-block text-[12px]"
              style={{ border: "1px solid #E4D3BA", padding: "6px 12px", color: "#5A464B" }}
            >
              Responsibility
            </span>
            <h2 className="mt-[18px] mb-0 font-anton uppercase text-[28px] sm:text-[34px] md:text-[clamp(34px,4vw,52px)] leading-[1.08]">
              Sustainability charter
            </h2>
            <p className="mt-5 mb-0 text-[14px] md:text-[15px] leading-[1.75] max-w-[520px]" style={{ color: "#5A464B" }}>
              We honour both our artisans and the environment, choosing slow, considered production over volume.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3">
              {charter.map((item, i) => (
                <div
                  key={item}
                  className="px-[18px] py-[18px] text-[14px] md:text-[15px] font-semibold"
                  style={
                    i === charter.length - 1
                      ? { background: "#5E0F28", color: "#FFFFFF" }
                      : { background: "#FFFFFF", border: "1px solid #E4D3BA", color: "#2A1A1F" }
                  }
                >
                  {item}
                </div>
              ))}
            </div>

            <Link
              href="/inquiry"
              className={`${secondaryBtn} mt-7 w-full sm:w-auto`}
              style={{ border: "1px solid #2A1A1F", color: "#2A1A1F", minHeight: "48px", padding: "0 28px" }}
            >
              Read charter
            </Link>
          </div>

          <div
            className="w-full lg:flex-1 relative overflow-hidden"
            style={{ height: "clamp(280px, 46vw, 460px)", clipPath: "polygon(0 0, 100% 0, 100% 86%, 86% 100%, 0 100%)" }}
          >
            <Image
              src="/landing/dyes.webp"
              alt="Natural dyes and sustainable materials"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* BESPOKE */}
      <section className="cream-butta">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-16 md:py-24">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-14 items-center">
            <div
              className="w-full lg:flex-1 relative overflow-hidden"
              style={{ height: "clamp(260px, 42vw, 420px)" }}
            >
              <Image
                src="/landing/tools.webp"
                alt="Bespoke tailoring on green fabric"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="w-full lg:flex-1">
              <span
                className="inline-block text-[12px] bg-white"
                style={{ border: "1px solid #E4D3BA", padding: "6px 12px", color: "#5A464B" }}
              >
                Experience
              </span>
              <h2 className="mt-[18px] mb-0 font-anton uppercase text-[28px] sm:text-[34px] md:text-[clamp(34px,4vw,52px)] leading-[1.08]">
                Bespoke appointments
              </h2>
              <p className="mt-5 mb-0 text-[14px] md:text-[15px] leading-[1.75] max-w-[520px]" style={{ color: "#5A464B" }}>
                Meet our team at the Surat Textile Market to explore fabrics, motifs and custom pieces for your collection.
              </p>
              <Link
                href="/inquiry"
                className={`${primaryBtn} mt-7 w-full sm:w-auto`}
                style={{ background: "#5E0F28", color: "#FFFFFF", minHeight: "48px", padding: "0 28px" }}
              >
                Book consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* QUOTE / CTA */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-10 py-16 md:py-24 text-center">
        <p className="m-0 mx-auto max-w-[900px] font-anton uppercase text-[22px] sm:text-[26px] md:text-[clamp(26px,3vw,38px)] leading-[1.25]" style={{ color: "#5E0F28" }}>
          &ldquo;The true essence of luxury lies not in the rapidity of creation, but in the deliberate, meticulous craft of the human hand.&rdquo;
        </p>
        <h2 className="mt-10 mb-0 text-[20px] md:text-[22px] font-bold">Begin your journey</h2>
        <div className="mt-5 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/collections"
            className={`${primaryBtn} w-full sm:w-auto`}
            style={{ background: "#5E0F28", color: "#FFFFFF", minHeight: "48px", padding: "0 28px" }}
          >
            Explore collections
          </Link>
          <Link
            href="/inquiry"
            className={`${secondaryBtn} w-full sm:w-auto`}
            style={{ border: "1px solid #2A1A1F", color: "#2A1A1F", minHeight: "48px", padding: "0 28px" }}
          >
            Send an inquiry
          </Link>
        </div>
      </section>

      <TempleDivider />
    </main>
  );
}
