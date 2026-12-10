"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

interface Collection {
  id: number;
  name: string;
  slug: string;
  description: string;
  cover_image: string;
  product_count: number;
}

export default function CollectionsPage() {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        const res = await fetch("/api/collections");
        const data = await res.json();
        setCollections(data.collections || []);
      } catch {
        setCollections([]);
      } finally {
        setLoading(false);
      }
    };
    fetchCollections();
  }, []);

  return (
    <>
      <header className="max-w-[1280px] mx-auto px-5 md:px-10 pt-12 md:pt-20 pb-8 md:pb-10 text-center">
        <span
          className="inline-block text-[12px]"
          style={{ border: "1px solid #E4D3BA", padding: "6px 12px", color: "#5A464B" }}
        >
          Our Collections
        </span>
        <h1 className="mt-[18px] mb-0 font-anton uppercase text-[34px] sm:text-[44px] md:text-[clamp(40px,5vw,60px)] leading-[1.06]">
          Curated textiles
        </h1>
        <p
          className="mt-4 mb-0 text-[14px] md:text-[15px] leading-[1.7] max-w-[560px] mx-auto"
          style={{ color: "#5A464B" }}
        >
          Curated groups of artisanal textiles, each telling a unique story of
          Indian heritage and craftsmanship.
        </p>
      </header>

      <main className="max-w-[1280px] mx-auto px-5 md:px-10 pb-20 md:pb-[120px]">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="animate-pulse bg-white"
                style={{ border: "1px solid #E4D3BA" }}
              >
                <div className="aspect-[16/10]" style={{ background: "#F2E6D4" }} />
                <div className="p-5 space-y-3">
                  <div className="h-5 w-48" style={{ background: "#F2E6D4" }} />
                  <div className="h-3.5 w-64" style={{ background: "#F7EFE3" }} />
                </div>
              </div>
            ))}
          </div>
        ) : collections.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-[14px]" style={{ color: "#5A464B" }}>
              Collections coming soon.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            {collections.map((col) => (
              <Link
                key={col.id}
                href={`/collections/${col.slug}`}
                className="group block bg-white transition-transform duration-500 hover:-translate-y-1"
                style={{ border: "1px solid #E4D3BA" }}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  {col.cover_image ? (
                    <Image
                      src={col.cover_image}
                      alt={col.name}
                      fill
                      className="object-cover object-center transform scale-100 group-hover:scale-[1.03] transition-transform duration-[1200ms] ease-out"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  ) : (
                    <div className="kolam w-full h-full flex items-center justify-center">
                      <span className="font-anton text-[40px]" style={{ color: "#E9C27A" }}>
                        ✦
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between gap-4 px-5 py-[18px]">
                  <div className="min-w-0">
                    <h2 className="m-0 font-anton uppercase text-[20px] md:text-[24px] leading-tight transition-colors group-hover:text-[#B8862B]">
                      {col.name}
                    </h2>
                    {col.description && (
                      <p
                        className="mt-1 mb-0 text-[13px] leading-[1.55] line-clamp-2"
                        style={{ color: "#5A464B" }}
                      >
                        {col.description}
                      </p>
                    )}
                  </div>
                  <span
                    className="shrink-0 text-[12px] uppercase font-semibold"
                    style={{ letterSpacing: ".12em", color: "#5E0F28" }}
                  >
                    {col.product_count} {col.product_count === 1 ? "piece" : "pieces"}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
