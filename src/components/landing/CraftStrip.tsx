const craftedWith = [
  "Pure Silk",
  "Temple Borders",
  "Zari Pallus",
  "Contrast Korvai Borders",
  "Botanical Dyes",
  "Pit-Loom Weaving",
];

export default function CraftStrip() {
  return (
    <section className="cream-butta" style={{ borderBottom: "1px solid #E4D3BA" }}>
      <div className="max-w-[1280px] mx-auto px-5 py-5 md:px-10 md:py-7 box-border flex flex-wrap items-center gap-x-6 gap-y-3.5">
        <span
          className="font-anton text-[19px] md:text-[22px] uppercase"
          style={{ color: "#5E0F28" }}
        >
          Woven with:
        </span>
        {craftedWith.map((term, i) => (
          <span
            key={term}
            className="inline-flex items-center gap-x-3 whitespace-nowrap"
          >
            {i > 0 && (
              <span
                aria-hidden="true"
                className="shrink-0"
                style={{
                  width: "6px",
                  height: "6px",
                  background: "#B8862B",
                  transform: "rotate(45deg)",
                }}
              />
            )}
            <span
              className="text-[13px] md:text-[14px] font-semibold"
              style={{ color: "#2A1A1F" }}
            >
              {term}
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
