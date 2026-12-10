import Link from "next/link";
import Image from "next/image";

const collections = [
  {
    title: "Kanjivaram-Style Silks",
    image: "/landing/silk-zari.webp",
    alt: "Silk saree weave",
  },
  {
    title: "Indo-Western",
    image: "/landing/tools.webp",
    alt: "Indo-Western tailoring",
  },
  {
    title: "Kasavu & Cotton",
    image: "/landing/dyes.webp",
    alt: "Naturally dyed textiles",
  },
  {
    title: "Pattu Pavadai & Half-Sarees",
    logo: true,
  },
];

export default function CollectionsSection() {
  return (
    <section className="max-w-[1280px] mx-auto px-5 py-16 md:px-10 md:py-24 box-border">
      <div className="text-center max-w-[640px] mx-auto">
        <span
          className="inline-block text-[12px]"
          style={{ border: "1px solid #E4D3BA", padding: "6px 12px", color: "#5A464B" }}
        >
          Our Collections
        </span>
        <h2 className="mt-[18px] mb-0 font-anton uppercase text-[30px] sm:text-[32px] md:text-[clamp(32px,3.6vw,44px)] leading-[1.1]">
          Sarees &amp; South Indian classics
        </h2>
        <p className="mt-3 mb-0 text-[15px] leading-[1.6]" style={{ color: "#5A464B" }}>
          Curated groups of artisanal textiles, each telling a unique story of
          Indian heritage and craftsmanship.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10 md:mt-12">
        {collections.map((item) => (
          <Link
            key={item.title}
            href="/collections"
            className="block bg-white transition-transform duration-300 hover:-translate-y-1"
            style={{ border: "1px solid #E4D3BA" }}
          >
            {item.logo ? (
              <div
                className="kolam h-[260px] md:h-[300px] flex items-center justify-center p-6 box-border"
              >
                <Image
                  src="/landing/logo.png"
                  alt=""
                  width={173}
                  height={50}
                  className="w-4/5 h-auto"
                  style={{ background: "#FAF3E8", padding: "16px", boxSizing: "border-box" }}
                />
              </div>
            ) : (
              <Image
                src={item.image!}
                alt={item.alt || ""}
                width={512}
                height={512}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="w-full h-[260px] md:h-[300px] object-cover block"
              />
            )}
            <div className="px-5 py-[18px] flex justify-between items-center gap-3">
              <span className="font-anton text-[18px] md:text-[20px] uppercase leading-tight">
                {item.title}
              </span>
              <span
                className="text-[13px] font-semibold whitespace-nowrap"
                style={{ color: "#5E0F28" }}
              >
                View →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
