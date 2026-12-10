import Image from "next/image";

const promises = ["Slow Fashion", "Natural Dyes", "Fair Trade", "Heirloom Quality"];

export default function LegacySection() {
  return (
    <section className="max-w-[1280px] mx-auto px-5 py-16 md:px-10 md:py-24 box-border">
      <div className="flex flex-wrap gap-x-16 gap-y-8 justify-between items-start">
        <h2 className="m-0 flex-[1_1_420px] font-anton uppercase text-[30px] sm:text-[34px] md:text-[clamp(34px,4vw,48px)] leading-[1.08]">
          Woven in threads of time and tradition
        </h2>
        <p
          className="m-0 flex-[1_1_420px] text-[15px] leading-[1.75]"
          style={{ color: "#5A464B" }}
        >
          Our artisans have preserved traditional hand-weaving for two
          generations, making textiles meant to become heirlooms rather than
          passing fashion. Every saree and Indo-Western piece blends heritage
          technique with a contemporary eye, made for retailers who value the
          deliberate craft of the human hand.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 md:mt-14">
        <Image
          src="/landing/silk-zari.webp"
          alt="Green silk with gold zari threads"
          width={800}
          height={800}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="w-full h-[280px] sm:h-[340px] md:h-[420px] object-cover block"
          style={{
            clipPath: "polygon(14% 0, 100% 0, 100% 100%, 0 100%, 0 14%)",
            borderRadius: "18px",
          }}
        />

        <div>
          <Image
            src="/landing/dyes.webp"
            alt="Naturally dyed fabrics with indigo"
            width={800}
            height={800}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="w-full h-[260px] sm:h-[300px] md:h-[340px] object-cover block"
            style={{
              clipPath: "polygon(0 0, 100% 0, 100% 84%, 90% 100%, 0 100%)",
              borderRadius: "18px",
            }}
          />

          <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-x-6 gap-y-3.5 mt-6 text-[15px] md:text-[16px] font-medium">
            {promises.map((item) => (
              <span key={item} className="flex items-center gap-2.5">
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#B8862B"
                  strokeWidth="2.4"
                  className="shrink-0"
                >
                  <path d="M4 12l5 5L20 6" />
                </svg>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
