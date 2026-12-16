"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckIcon } from "@/components/icons";

interface ProductOption {
  id: number;
  title: string;
}

const fieldClass =
  "w-full border border-[#E4D3BA] bg-white px-4 py-[13px] text-[15px] text-[#2A1A1F] placeholder:text-[#A79A9C] focus:outline-none focus:border-[#B8862B] transition-colors";

const labelClass = "block text-[11px] font-semibold uppercase mb-2";

function InquiryForm() {
  const searchParams = useSearchParams();

  const [products, setProducts] = useState<ProductOption[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<string>("");
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function fetchProducts() {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        if (!cancelled && Array.isArray(data.products)) {
          setProducts(data.products);
        }
      } catch {
        // Dropdown is optional; a failed fetch must not block the form.
      }
    }

    fetchProducts();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const productParam = searchParams.get("product");
    if (productParam) {
      setSelectedProduct(productParam);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus("idle");
    setErrorMsg("");

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product_id: selectedProduct ? Number(selectedProduct) : null,
          company_name: companyName,
          contact_name: contactName,
          email,
          phone,
          message,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong.");
      } else {
        setStatus("success");
        setCompanyName("");
        setContactName("");
        setEmail("");
        setPhone("");
        setMessage("");
        setSelectedProduct("");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (status === "success") {
    return (
      <section className="max-w-[1280px] mx-auto px-5 md:px-10 py-24 md:py-32 flex items-center justify-center">
        <div className="max-w-[520px] w-full text-center">
          <div
            className="w-16 h-16 flex items-center justify-center mx-auto"
            style={{ background: "#F2E6D4", border: "1px solid #E4D3BA" }}
          >
            <CheckIcon size={30} className="text-[#5E0F28]" />
          </div>
          <h1 className="mt-6 mb-0 font-anton uppercase text-[30px] md:text-[40px] leading-[1.08]">
            Inquiry sent
          </h1>
          <p className="mt-3 mb-0 text-[15px] leading-[1.7]" style={{ color: "#5A464B" }}>
            Thank you for your interest. Our team will review your inquiry and get back to you within 24–48 hours.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center justify-center font-semibold text-[15px] transition-colors hover:bg-[#4A0B1F]"
            style={{ background: "#5E0F28", color: "#FFFFFF", minHeight: "48px", padding: "0 24px" }}
          >
            Back to home
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-[1280px] mx-auto px-5 md:px-10 pt-10 md:pt-16 pb-20 md:pb-28">
      <div className="grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-16 items-start">
        {/* Intro */}
        <div className="lg:sticky lg:top-32">
          <span
            className="inline-block text-[12px]"
            style={{ border: "1px solid #E4D3BA", padding: "6px 12px", color: "#5A464B" }}
          >
            Wholesale
          </span>
          <h1 className="mt-5 mb-0 font-anton uppercase text-[32px] sm:text-[42px] md:text-[clamp(38px,4.4vw,54px)] leading-[1.06]">
            Begin a conversation
          </h1>
          <p className="mt-4 mb-0 text-[14px] md:text-[15px] leading-[1.75] max-w-[440px]" style={{ color: "#5A464B" }}>
            Submit your details and our B2B team will reach out with pricing, MOQ information, and catalog access.
          </p>

          <div className="mt-8 pt-6 space-y-4" style={{ borderTop: "1px solid #E4D3BA" }}>
            <div>
              <span className="block text-[11px] font-semibold uppercase" style={{ color: "#5A464B", letterSpacing: ".12em" }}>
                Email
              </span>
              <a href="mailto:info@aksharkala.com" className="mt-1 inline-block text-[15px] link-soft" style={{ color: "#5E0F28" }}>
                info@aksharkala.com
              </a>
            </div>
            <div>
              <span className="block text-[11px] font-semibold uppercase" style={{ color: "#5A464B", letterSpacing: ".12em" }}>
                WhatsApp
              </span>
              <a href="https://wa.me/919265854905" className="mt-1 inline-block text-[15px] link-soft" style={{ color: "#5E0F28" }}>
                +91 92658 54905
              </a>
            </div>
            <div>
              <span className="block text-[11px] font-semibold uppercase" style={{ color: "#5A464B", letterSpacing: ".12em" }}>
                Studio
              </span>
              <p className="mt-1 mb-0 text-[15px] leading-[1.6]" style={{ color: "#5E0F28" }}>
                V-1132 Surat Textile Market, Ring Road, Surat 395002
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-5 sm:p-7 md:p-8 space-y-5"
          style={{ border: "1px solid #E4D3BA", borderTop: "3px solid #D4A24C" }}
          noValidate
        >
          <div>
            <label className={labelClass} style={{ color: "#5A464B", letterSpacing: ".1em" }}>
              Interested product <span style={{ color: "#B8862B", fontWeight: 400 }}>(optional)</span>
            </label>
            <select
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              className={fieldClass}
            >
              <option value="">All products / General inquiry</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className={labelClass} style={{ color: "#5A464B", letterSpacing: ".1em" }}>
                Company name <span style={{ color: "#5E0F28" }}>*</span>
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
                placeholder="Luxury Boutique Ltd."
                className={fieldClass}
              />
            </div>
            <div>
              <label className={labelClass} style={{ color: "#5A464B", letterSpacing: ".1em" }}>
                Contact name <span style={{ color: "#5E0F28" }}>*</span>
              </label>
              <input
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                required
                placeholder="Your full name"
                className={fieldClass}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className={labelClass} style={{ color: "#5A464B", letterSpacing: ".1em" }}>
                Email <span style={{ color: "#5E0F28" }}>*</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@company.com"
                className={fieldClass}
              />
            </div>
            <div>
              <label className={labelClass} style={{ color: "#5A464B", letterSpacing: ".1em" }}>
                Phone <span style={{ color: "#B8862B", fontWeight: 400 }}>(optional)</span>
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 00000 00000"
                className={fieldClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass} style={{ color: "#5A464B", letterSpacing: ".1em" }}>
              Message <span style={{ color: "#B8862B", fontWeight: 400 }}>(optional)</span>
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              placeholder="Tell us about your requirements, expected volumes, or any specific questions..."
              className={`${fieldClass} resize-none`}
            />
          </div>

          {status === "error" && (
            <div
              className="px-4 py-3 text-[14px]"
              style={{ background: "#FDF0EE", border: "1px solid #E4B4A8", color: "#8A2B1B" }}
            >
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full text-[15px] font-semibold cursor-pointer transition-colors hover:bg-[#4A0B1F] disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ background: "#5E0F28", color: "#FFFFFF", minHeight: "52px" }}
          >
            {submitting ? "Submitting…" : "Submit inquiry"}
          </button>

          <p className="m-0 text-[12px] text-center leading-[1.6]" style={{ color: "#5A464B" }}>
            By submitting, you agree to our{" "}
            <Link href="/" className="underline underline-offset-2" style={{ color: "#5E0F28" }}>
              Privacy Policy
            </Link>
            . Your data is kept confidential.
          </p>
        </form>
      </div>
    </section>
  );
}

export default function InquiryPage() {
  return (
    <main>
      <Suspense
        fallback={
          <section className="min-h-[60vh] flex items-center justify-center">
            <div className="text-[14px]" style={{ color: "#5A464B" }}>Loading…</div>
          </section>
        }
      >
        <InquiryForm />
      </Suspense>
    </main>
  );
}
