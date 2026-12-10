"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "/collections" },
  { label: "Sarees", href: "/collections" },
  { label: "Indo-Western", href: "/collections" },
  { label: "Heritage", href: "/heritage" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (label: string, href: string) => {
    if (href === "/") return pathname === "/";
    if (label === "Collections") return pathname.startsWith("/collections");
    if (label === "Heritage") return pathname.startsWith("/heritage");
    // Category shortcuts share /collections with the main link — never double-highlight.
    if (label === "Sarees" || label === "Indo-Western") return false;
    return pathname === href;
  };

  return (
    <header
      className="sticky top-0 z-50"
      style={{ background: "#FAF3E8", borderBottom: "1px solid #E4D3BA" }}
    >
      <div className="max-w-[1280px] mx-auto px-5 lg:px-10 box-border flex flex-wrap items-center justify-between gap-x-8 gap-y-3 min-h-[68px] lg:min-h-[84px]">
        <Link
          href="/"
          className="flex items-center py-2 lg:py-3.5"
          aria-label="Aksharkala home"
        >
          <Image
            src="/landing/logo.png"
            alt="Aksharkala"
            width={173}
            height={50}
            priority
            className="h-9 w-auto lg:h-[50px]"
          />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main"
          className="hidden lg:flex flex-wrap items-center text-[15px] font-medium"
          style={{ color: "#2A1A1F" }}
        >
          {navLinks.map((link) => {
            const active = isActive(link.label, link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                className="link-soft px-4 xl:px-5 py-[30px] pt-[30px] pb-[27px] transition-colors"
                style={
                  active
                    ? {
                        fontWeight: 700,
                        color: "#5E0F28",
                        borderBottom: "3px solid #D4A24C",
                      }
                    : { borderBottom: "3px solid transparent" }
                }
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center">
          <Link
            href="/inquiry"
            className="inline-flex items-center gap-[10px] min-h-[48px] px-[26px] text-[15px] font-semibold transition-colors hover:bg-[#4A0B1F]"
            style={{ background: "#5E0F28", color: "#FFFFFF" }}
          >
            Send Inquiry
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E9C27A"
              strokeWidth="2.2"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>

        {/* Mobile trigger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="lg:hidden -mr-2 flex h-11 w-11 items-center justify-center"
          style={{ color: "#5E0F28" }}
        >
          <svg
            aria-hidden="true"
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          id="mobile-menu"
          className="lg:hidden"
          style={{ borderTop: "1px solid #E4D3BA", background: "#FAF3E8" }}
        >
          <nav aria-label="Mobile" className="px-5 pb-6 pt-2">
            <ul>
              {navLinks.map((link) => {
                const active = isActive(link.label, link.href);
                return (
                  <li key={link.label} style={{ borderBottom: "1px solid #EFE2CE" }}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between py-4 text-[16px] min-h-[52px]"
                      style={{
                        color: active ? "#5E0F28" : "#2A1A1F",
                        fontWeight: active ? 700 : 500,
                      }}
                      aria-current={active ? "page" : undefined}
                    >
                      {link.label}
                      {active && (
                        <span
                          aria-hidden="true"
                          className="inline-block h-[3px] w-8"
                          style={{ background: "#D4A24C" }}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link
              href="/inquiry"
              onClick={() => setOpen(false)}
              className="mt-5 flex items-center justify-center gap-2.5 min-h-[52px] px-6 text-[15px] font-semibold w-full"
              style={{ background: "#5E0F28", color: "#FFFFFF" }}
            >
              Send Inquiry
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#E9C27A"
                strokeWidth="2.2"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
