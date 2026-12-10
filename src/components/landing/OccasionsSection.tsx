import Link from "next/link";

const occasions = [
  {
    title: "Wedding Muhurtham",
    sub: "Bridal silks with heavy zari and temple borders",
  },
  {
    title: "Pongal & Sankranti",
    sub: "Bright harvest-season silks and cottons",
  },
  { title: "Onam", sub: "Ivory-and-gold kasavu drapes" },
  { title: "Navaratri & Golu", sub: "Nine days, nine colours of silk" },
  { title: "Deepavali", sub: "Festive pattu for the whole family" },
  { title: "Temple Visits", sub: "Graceful everyday silks and cottons", featured: true },
];

export default function OccasionsSection() {
  return (
    <section className="kolam text-white">
      <div className="max-w-[1280px] mx-auto px-5 py-16 md:px-10 md:py-[88px] box-border">
        <div className="flex flex-wrap justify-between gap-6 items-end">
          <div className="max-w-[620px]">
            <p
              className="m-0 text-[12px] sm:text-[13px] uppercase font-semibold"
              style={{ letterSpacing: ".18em", color: "#E9C27A" }}
            >
              For every auspicious moment
            </p>
            <h2 className="mt-3.5 mb-0 font-anton uppercase text-[30px] sm:text-[34px] md:text-[clamp(34px,4vw,52px)] leading-[1.08]">
              Dressed for every celebration
            </h2>
          </div>
          <p
            className="m-0 max-w-[400px] text-[15px] leading-[1.65]"
            style={{ color: "#EBD3DA" }}
          >
            From the wedding muhurtham to the first Pongal pot, curated drapes
            for the moments South Indian families treasure most.
          </p>
        </div>

        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3.5 mt-10 md:mt-12">
          {occasions.map((item) => (
            <Link
              key={item.title}
              href="/collections"
              className="block px-5 py-6 box-border transition-transform duration-300 hover:-translate-y-1"
              style={
                item.featured
                  ? { background: "#D4A24C", borderTop: "4px solid #5E0F28" }
                  : { background: "#FAF3E8", borderTop: "4px solid #D4A24C" }
              }
            >
              <div
                className="font-anton uppercase text-[19px] sm:text-[22px] leading-tight"
                style={{ color: item.featured ? "#5E0F28" : "#5E0F28" }}
              >
                {item.title}
              </div>
              <div
                className="mt-2 text-[13px] leading-[1.5]"
                style={{ color: item.featured ? "#24060F" : "#5A464B" }}
              >
                {item.sub}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
