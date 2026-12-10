import Link from "next/link";

const stats = [
  {
    value: "2 Generations",
    sub: "Of preserved traditional hand-weaving",
  },
  {
    value: "Pit Looms",
    sub: "Century-old, worked by master weavers",
  },
  {
    value: "Natural Dyes",
    sub: "Indigo, turmeric and pomegranate",
  },
];

export default function Hero() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/landing/hero-1600.webp"
        media="(min-width: 768px)"
      />
      <link
        rel="preload"
        as="image"
        href="/landing/hero-800.webp"
        media="(max-width: 767px)"
      />
      <section className="hero-art relative overflow-hidden text-white">
      <div className="max-w-[1280px] mx-auto px-5 py-10 sm:px-8 md:px-10 md:pt-[72px] md:pb-14 box-border relative">
        <div className="flex flex-wrap gap-10 md:gap-14 items-center">
          <div className="flex-[1_1_480px] min-w-0">
            <p
              className="mb-3.5 text-[13px] sm:text-[15px] font-tamil"
              style={{ color: "#E9C27A" }}
            >
              வணக்கம் ·{" "}
              <span lang="te" className="font-telugu">
                నమస్కారం
              </span>{" "}
              ·{" "}
              <span lang="kn" className="font-kannada">
                ನಮಸ್ಕಾರ
              </span>{" "}
              ·{" "}
              <span lang="ml" className="font-malayalam">
                നമസ്കാരം
              </span>
            </p>

            <p
              className="mb-[22px] inline-flex items-center gap-2.5 text-[11px] sm:text-[12px] uppercase font-semibold leading-snug"
              style={{ letterSpacing: ".2em", color: "#E9C27A" }}
            >
              <span
                aria-hidden="true"
                className="shrink-0"
                style={{ width: "28px", height: "2px", background: "#D4A24C" }}
              />
              Wear the Legacy, Cherish the Tradition
            </p>

            <h1 className="m-0 font-anton uppercase text-[34px] sm:text-[44px] md:text-[clamp(44px,5.2vw,72px)] leading-[1.04]">
              Silk sarees &amp; festive wear with a{" "}
              <span style={{ color: "#E9C27A" }}>South Indian soul</span>
            </h1>

            <p
              className="mt-6 text-[15px] sm:text-[17px] leading-[1.65] max-w-[520px]"
              style={{ color: "#EBD3DA" }}
            >
              Temple borders, rich zari pallus and festive ensembles rooted in
              South Indian tradition. Hand-woven heirlooms for discerning
              retailers, for generations.
            </p>

            <div className="mt-8 md:mt-[34px] flex flex-wrap gap-3.5">
              <Link
                href="/collections"
                className="inline-flex items-center justify-center min-h-[52px] px-7 sm:px-[30px] text-[15px] font-semibold transition-colors hover:bg-[#E9C27A]"
                style={{ background: "#D4A24C", color: "#24060F" }}
              >
                Explore Collections
              </Link>
              <Link
                href="/inquiry"
                className="inline-flex items-center justify-center min-h-[52px] px-7 sm:px-[30px] text-[15px] font-semibold transition-colors hover:bg-white/10"
                style={{ border: "1px solid #E9C27A", color: "#FFFFFF" }}
              >
                Book a Consultation
              </Link>
            </div>
          </div>

          {/* Decorative art panel — the silk photograph shows through here */}
          <div className="hidden md:block flex-[1_1_460px] min-w-0 min-h-[520px] relative">
            <div
              className="absolute top-0 right-0 px-[18px] py-3.5 max-w-[210px]"
              style={{
                background: "rgba(251,246,241,.94)",
                color: "#2A1A1F",
                borderTop: "3px solid #D4A24C",
              }}
            >
              <div
                className="font-anton text-[18px] uppercase"
                style={{ color: "#5E0F28" }}
              >
                Pure zari
              </div>
              <div
                className="mt-1 text-[12px] leading-[1.5]"
                style={{ color: "#5A464B" }}
              >
                Every border inspected by hand
              </div>
            </div>

            <div
              aria-hidden="true"
              className="absolute right-[-22px] top-1/2 flex flex-col gap-1.5"
            >
              <span
                style={{
                  width: "10px",
                  height: "10px",
                  border: "1px solid #E9C27A",
                }}
              />
              <span
                style={{ width: "10px", height: "10px", background: "#E9C27A" }}
              />
              <span
                style={{
                  width: "10px",
                  height: "10px",
                  border: "1px solid #E9C27A",
                }}
              />
              <span
                style={{
                  width: "10px",
                  height: "10px",
                  border: "1px solid #E9C27A",
                }}
              />
            </div>
          </div>
        </div>

        <div
          className="mt-10 md:mt-12 flex flex-wrap justify-between items-end gap-6 pt-7 md:pt-8"
          style={{ borderTop: "1px solid rgba(233,194,122,.3)" }}
        >
          <div className="flex flex-wrap gap-3.5 w-full sm:w-auto">
            {stats.map((stat) => (
              <div
                key={stat.value}
                className="box-border w-full sm:w-[210px] px-5 py-4"
                style={{
                  border: "1px solid rgba(255,255,255,.22)",
                  background: "rgba(36,6,15,.55)",
                }}
              >
                <div
                  className="font-anton text-[24px] sm:text-[28px]"
                  style={{ color: "#E9C27A" }}
                >
                  {stat.value}
                </div>
                <div
                  className="mt-1.5 text-[13px] leading-[1.5]"
                  style={{ color: "#EBD3DA" }}
                >
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
          <p
            className="m-0 text-[13px] leading-[1.6] text-left sm:text-right"
            style={{ color: "#EBD3DA" }}
          >
            From Surat Textile Market
            <br />
            to boutiques worldwide
          </p>
        </div>
      </div>
      </section>
    </>
  );
}
