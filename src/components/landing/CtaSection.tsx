import Link from "next/link";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919265854905";

export default function CtaSection() {
  return (
    <section className="cta-bg text-white">
      <div className="max-w-[1280px] mx-auto px-5 py-16 md:px-10 md:py-24 box-border flex flex-wrap gap-10 justify-between items-center">
        <div className="flex-[1_1_520px] max-w-[680px]">
          <p className="m-0 font-anton uppercase text-[23px] sm:text-[26px] md:text-[clamp(26px,3vw,36px)] leading-[1.25]">
            “The true essence of luxury lies not in the rapidity of creation,
            but in the deliberate, meticulous craft of the human hand.”
          </p>
        </div>

        <div className="flex-[0_1_320px]">
          <h2 className="m-0 text-[20px] md:text-[22px] font-bold">
            Begin your journey
          </h2>
          <p
            className="mt-2.5 mb-0 text-[15px] leading-[1.6]"
            style={{ color: "rgba(255,255,255,.82)" }}
          >
            Book a bespoke appointment or send a trade inquiry for your store.
          </p>
          <div className="mt-[22px] flex flex-wrap gap-3">
            <Link
              href="/inquiry"
              className="inline-flex items-center justify-center min-h-[48px] px-6 text-[15px] font-semibold transition-colors hover:bg-[#E9C27A]"
              style={{ background: "#D4A24C", color: "#24060F" }}
            >
              Book Consultation
            </Link>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              className="inline-flex items-center justify-center min-h-[48px] px-6 text-[15px] font-semibold transition-colors hover:bg-white/10"
              style={{ border: "1px solid rgba(255,255,255,.7)" }}
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
