const steps = [
  {
    number: "01",
    title: "The Thread",
    copy: "Raw silk harvested and hand-reeled in the mulberry groves of Varanasi.",
  },
  {
    number: "02",
    title: "The Loom",
    copy: "Master weavers work century-old pit looms, often from memory.",
  },
  {
    number: "03",
    title: "The Dye",
    copy: "Botanical pigments — indigo, turmeric, pomegranate — so every batch is its own.",
  },
  {
    number: "04",
    title: "The Art",
    copy: "After weeks at the loom, each motif and border is inspected by hand — the maker’s signature.",
    featured: true,
  },
];

export default function ProcessSection() {
  return (
    <section className="max-w-[1280px] mx-auto px-5 py-16 md:px-10 md:py-24 box-border">
      <div className="text-center max-w-[640px] mx-auto">
        <span
          className="inline-block text-[12px]"
          style={{ border: "1px solid #E4D3BA", padding: "6px 12px", color: "#5A464B" }}
        >
          The Making of a Masterpiece
        </span>
        <h2 className="mt-[18px] mb-0 font-anton uppercase text-[30px] sm:text-[32px] md:text-[clamp(32px,3.6vw,44px)] leading-[1.1]">
          From thread to treasure
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10 md:mt-12">
        {steps.map((step) => (
          <div
            key={step.number}
            className="px-6 py-7 box-border"
            style={
              step.featured
                ? { background: "#5E0F28", color: "#FFFFFF", borderRadius: "6px" }
                : {
                    background: "#FFFFFF",
                    border: "1px solid #E4D3BA",
                    borderRadius: "6px",
                  }
            }
          >
            <div
              className="font-anton text-[36px] md:text-[40px]"
              style={{ color: step.featured ? "#E9C27A" : "#B8862B" }}
            >
              {step.number}
            </div>
            <div className="mt-3 font-anton text-[20px] md:text-[22px] uppercase">
              {step.title}
            </div>
            <p
              className="mt-2.5 mb-0 text-[14px] leading-[1.6]"
              style={{ color: step.featured ? "#EBD3DA" : "#5A464B" }}
            >
              {step.copy}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
