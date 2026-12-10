const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919265854905";

export default function TopBar() {
  return (
    <div style={{ background: "#3A0918", color: "#EBD3DA", fontSize: "13px" }}>
      <div className="max-w-[1280px] mx-auto px-5 py-2.5 md:px-10 md:py-2.5 box-border flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <span className="flex items-center gap-2 text-[12px] md:text-[13px] leading-snug">
          <svg
            aria-hidden="true"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#E9C27A"
            strokeWidth="2"
            className="shrink-0"
          >
            <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          V-1132 Surat Textile Market, Ring Road, Surat
        </span>
        <span className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[12px] md:text-[13px]">
          <a href="mailto:info@aksharkala.com" className="link-soft">
            info@aksharkala.com
          </a>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            className="link-soft"
            style={{ color: "#E9C27A", fontWeight: 600 }}
          >
            WhatsApp +91 92658 54905
          </a>
        </span>
      </div>
    </div>
  );
}
