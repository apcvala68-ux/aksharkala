export default function TestimonialSection() {
  return (
    <section className="cream-butta">
      <div className="max-w-[960px] mx-auto px-5 py-20 md:px-10 md:py-[120px] box-border text-center">
        <p
          className="m-0 text-[12px] uppercase font-semibold"
          style={{ letterSpacing: ".28em", color: "#7A5A1A" }}
        >
          What our retail partners say
        </p>

        <div
          aria-hidden="true"
          className="font-cormorant"
          style={{
            fontSize: "96px",
            lineHeight: ".5",
            height: "40px",
            marginTop: "48px",
            color: "#B8862B",
          }}
        >
          “
        </div>

        <p
          className="mx-auto mt-7 mb-0 max-w-[820px] font-cormorant italic font-medium text-[24px] sm:text-[28px] md:text-[clamp(28px,3.2vw,42px)] leading-[1.3]"
          style={{ color: "#3A0918" }}
        >
          [Add a quote from a retail partner about Aksharkala’s sarees, the
          richness of the zari and the care in every delivery.]
        </p>

        <div
          aria-hidden="true"
          className="mx-auto mt-10"
          style={{ width: "56px", height: "1px", background: "#B8862B" }}
        />

        <div
          className="mt-5 text-[13px] uppercase font-semibold"
          style={{ letterSpacing: ".2em", color: "#2A1A1F" }}
        >
          [Client Name]
        </div>
        <div className="mt-1.5 text-[14px]" style={{ color: "#5A464B" }}>
          [Role], [Boutique, City]
        </div>

        <div
          aria-hidden="true"
          className="flex items-center justify-center gap-6 mt-14"
        >
          <span
            className="inline-flex items-center justify-center"
            style={{ width: "44px", height: "44px" }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#5E0F28"
              strokeWidth="1.5"
            >
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </span>
          <span
            className="text-[13px]"
            style={{ letterSpacing: ".16em", color: "#5A464B" }}
          >
            <span style={{ color: "#3A0918", fontWeight: 600 }}>01</span> / 04
          </span>
          <span
            className="inline-flex items-center justify-center"
            style={{ width: "44px", height: "44px" }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#5E0F28"
              strokeWidth="1.5"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </div>
    </section>
  );
}
