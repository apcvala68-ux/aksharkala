import Link from "next/link";
import Image from "next/image";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919265854905";

const exploreLinks = [
  { label: "Collections", href: "/collections" },
  { label: "Heritage", href: "/heritage" },
  { label: "Craftsmanship", href: "/heritage" },
  { label: "Inquiry", href: "/inquiry" },
];

export default function Footer() {
  return (
    <footer style={{ background: "#24060F", color: "#E9D7DC" }}>
      <div className="max-w-[1280px] mx-auto px-5 py-10 lg:px-10 lg:pt-16 lg:pb-8 box-border">
        <div className="flex flex-wrap gap-10 justify-between">
          <div className="flex-1 basis-[300px] max-w-[360px]">
            <Image
              src="/landing/logo-light.png"
              alt="Aksharkala"
              width={173}
              height={50}
              className="h-[52px] w-auto block"
            />
            <p
              className="mt-[18px] text-[13px] lg:text-[14px] leading-[1.7]"
              style={{ color: "#CDB4BB" }}
            >
              Industrial luxury and textile artistry. Crafting hand-woven
              heirlooms for discerning global retailers, for generations.
            </p>
          </div>

          <div className="flex-1 basis-[140px] sm:flex-none sm:basis-[180px]">
            <div
              className="font-anton text-[18px] uppercase"
              style={{ color: "#FFFFFF" }}
            >
              Explore
            </div>
            <div className="mt-4 flex flex-col gap-2.5 text-[14px]">
              {exploreLinks.map((link) => (
                <Link key={link.label} href={link.href} className="link-soft">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex-1 basis-[220px] sm:flex-none sm:basis-[300px]">
            <div
              className="font-anton text-[18px] uppercase"
              style={{ color: "#FFFFFF" }}
            >
              Contact
            </div>
            <div className="mt-4 flex flex-col gap-2.5 text-[14px] leading-[1.5]">
              <a href="mailto:info@aksharkala.com" className="link-soft">
                info@aksharkala.com
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                className="link-soft"
              >
                +91 92658 54905
              </a>
              <span>V-1132 Surat Textile Market, Ring Road, Surat 395002</span>
            </div>
          </div>
        </div>

        <div
          className="mt-12 flex flex-wrap justify-between gap-3 pt-5 text-[12px]"
          style={{ borderTop: "1px solid rgba(255,255,255,0.14)", color: "#BFA4AB" }}
        >
          <span>© {new Date().getFullYear()} Aksharkala Global. All rights reserved.</span>
          <span className="flex gap-5">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
