import Image from "next/image";

const metals = "#5E0F28";

export default function WhySection() {
  return (
    <section
      className="bg-white"
      style={{ borderTop: "1px solid #E4D3BA", borderBottom: "1px solid #E4D3BA" }}
    >
      <div className="max-w-[1280px] mx-auto px-5 py-16 md:px-10 md:py-24 box-border flex flex-wrap gap-12 items-center">
        <div className="flex-[1_1_340px]">
          <span
            className="inline-block text-[12px]"
            style={{ border: "1px solid #E4D3BA", padding: "6px 12px", color: "#5A464B" }}
          >
            Why Aksharkala
          </span>
          <h2 className="mt-[18px] mb-0 font-anton uppercase text-[30px] sm:text-[32px] md:text-[clamp(32px,3.6vw,44px)] leading-[1.1]">
            Built on craft, trust and patience
          </h2>
          <p
            className="mt-[18px] mb-0 text-[15px] leading-[1.7] max-w-[420px]"
            style={{ color: "#5A464B" }}
          >
            A dependable partner for boutiques and global retailers who want
            hand-woven textiles with a story behind every thread.
          </p>
        </div>

        <div className="flex-[2_1_560px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            className="box-border flex flex-col justify-between gap-6 min-h-[170px] md:min-h-[180px] p-6 bg-white"
            style={{ border: "1px solid #E4D3BA", borderRadius: "6px" }}
          >
            <svg
              aria-hidden="true"
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke={metals}
              strokeWidth="1.8"
            >
              <path d="M3 6h18M3 12h18M3 18h18M7 3v18M17 3v18" />
            </svg>
            <div>
              <div className="font-anton text-[20px] uppercase">Hand-woven</div>
              <div className="mt-1.5 text-[13px] leading-[1.5]" style={{ color: "#5A464B" }}>
                Woven on pit looms, often from memory.
              </div>
            </div>
          </div>

          <div
            className="box-border flex flex-col justify-between gap-6 min-h-[170px] md:min-h-[180px] p-6 text-white"
            style={{ borderRadius: "6px", background: "#5E0F28" }}
          >
            <svg
              aria-hidden="true"
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.8"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M8 12l3 3 5-6" />
            </svg>
            <div>
              <div className="font-anton text-[20px] uppercase">Hand-inspected</div>
              <div className="mt-1.5 text-[13px] leading-[1.5]" style={{ color: "#EBD3DA" }}>
                Every motif, zari thread and border checked by hand.
              </div>
            </div>
          </div>

          <Image
            src="/landing/tools.webp"
            alt="Bespoke tailoring tools on green fabric"
            width={512}
            height={512}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="w-full h-full min-h-[170px] md:min-h-[180px] object-cover block"
            style={{
              borderRadius: "6px",
              clipPath: "polygon(0 0, 100% 0, 100% 78%, 80% 100%, 0 100%)",
            }}
          />

          <div
            className="box-border flex flex-col justify-between gap-6 min-h-[170px] md:min-h-[180px] p-6"
            style={{ border: "1px solid #E4D3BA", borderRadius: "6px" }}
          >
            <svg
              aria-hidden="true"
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke={metals}
              strokeWidth="1.8"
            >
              <path d="M12 21c-5-3-8-7-8-11a8 8 0 0 1 16 0c0 4-3 8-8 11z" />
              <path d="M12 7v8M9 11h6" />
            </svg>
            <div>
              <div className="font-anton text-[20px] uppercase">Botanical dyes</div>
              <div className="mt-1.5 text-[13px] leading-[1.5]" style={{ color: "#5A464B" }}>
                Each batch varies; no two pieces alike.
              </div>
            </div>
          </div>

          <div
            className="box-border flex flex-col justify-between gap-6 min-h-[170px] md:min-h-[180px] p-6"
            style={{ border: "1px solid #E4D3BA", borderRadius: "6px" }}
          >
            <svg
              aria-hidden="true"
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke={metals}
              strokeWidth="1.8"
            >
              <circle cx="9" cy="8" r="3" />
              <circle cx="17" cy="9" r="2.5" />
              <path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 15c3 0 6 2 6 5" />
            </svg>
            <div>
              <div className="font-anton text-[20px] uppercase">Fair trade</div>
              <div className="mt-1.5 text-[13px] leading-[1.5]" style={{ color: "#5A464B" }}>
                Honouring artisans and the environment.
              </div>
            </div>
          </div>

          <div
            className="box-border flex flex-col justify-between gap-6 min-h-[170px] md:min-h-[180px] p-6"
            style={{ border: "1px solid #E4D3BA", borderRadius: "6px" }}
          >
            <svg
              aria-hidden="true"
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke={metals}
              strokeWidth="1.8"
            >
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M3 10h18M8 3v4M16 3v4" />
            </svg>
            <div>
              <div className="font-anton text-[20px] uppercase">Bespoke visits</div>
              <div className="mt-1.5 text-[13px] leading-[1.5]" style={{ color: "#5A464B" }}>
                Book a consultation at our Surat studio.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
