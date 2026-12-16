"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";

interface Collection {
  id: number;
  name: string;
  slug: string;
  description: string;
  cover_image: string;
}

interface Product {
  id: number;
  title: string;
  slug: string;
  price: string;
  fabric: string;
  category: string;
  images: string[];
}

export default function CollectionDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const [collection, setCollection] = useState<Collection | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!slug) return;
    const fetchCollection = async () => {
      try {
        const res = await fetch(`/api/collections/${slug}`);
        if (!res.ok) {
          setNotFound(true);
          return;
        }
        const data = await res.json();
        setCollection(data.collection);
        setProducts(data.products || []);
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };
    fetchCollection();
  }, [slug]);

  if (loading) {
    return (
      <>
        <header className="max-w-[1280px] mx-auto px-5 md:px-10 pt-10 md:pt-16 pb-8 md:pb-10">
          <div className="animate-pulse space-y-4 max-w-2xl">
            <div className="h-3.5 w-24" style={{ background: "#E4D3BA" }} />
            <div className="h-10 w-64" style={{ background: "#F2E6D4" }} />
            <div className="h-3.5 w-full max-w-md" style={{ background: "#F2E6D4" }} />
          </div>
        </header>
        <main className="max-w-[1280px] mx-auto px-5 md:px-10 pb-20 md:pb-[120px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="animate-pulse bg-white" style={{ border: "1px solid #E4D3BA" }}>
                <div className="aspect-[4/5]" style={{ background: "#F2E6D4" }} />
                <div className="p-4 space-y-2">
                  <div className="h-4 w-3/4" style={{ background: "#F2E6D4" }} />
                  <div className="h-3 w-1/3" style={{ background: "#F7EFE3" }} />
                </div>
              </div>
            ))}
          </div>
        </main>
      </>
    );
  }

  if (notFound || !collection) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-5 py-20 text-center">
        <span
          className="inline-block text-[12px] uppercase"
          style={{ border: "1px solid #E4D3BA", padding: "6px 12px", color: "#5A464B", letterSpacing: ".18em" }}
        >
          Not found
        </span>
        <h1 className="mt-5 mb-0 font-anton uppercase text-[28px] sm:text-[34px] leading-[1.08]">
          Collection not found
        </h1>
        <p className="mt-3 mb-0 max-w-[420px] text-[14px] leading-[1.7]" style={{ color: "#5A464B" }}>
          The collection you&apos;re looking for doesn&apos;t exist or has been removed.
        </p>
        <Link
          href="/collections"
          className="mt-7 inline-flex items-center justify-center font-semibold text-[15px] transition-colors hover:bg-[#4A0B1F]"
          style={{ background: "#5E0F28", color: "#FFFFFF", minHeight: "48px", padding: "0 24px" }}
        >
          Back to collections
        </Link>
      </div>
    );
  }

  return (
    <>
      <header className="max-w-[1280px] mx-auto px-5 md:px-10 pt-8 md:pt-14 pb-8 md:pb-10">
        <Link
          href="/collections"
          className="inline-flex items-center gap-2 text-[12px] uppercase font-semibold transition-colors hover:text-[#5E0F28]"
          style={{ color: "#5A464B", letterSpacing: ".14em" }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
          Collections
        </Link>

        <h1 className="mt-5 mb-0 font-anton uppercase text-[32px] sm:text-[42px] md:text-[clamp(40px,5vw,60px)] leading-[1.06]">
          {collection.name}
        </h1>

        <div className="mt-4 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          {collection.description && (
            <p
              className="m-0 text-[14px] md:text-[15px] leading-[1.7] max-w-[620px]"
              style={{ color: "#5A464B" }}
            >
              {collection.description}
            </p>
          )}
          <span
            className="shrink-0 text-[12px] uppercase font-semibold"
            style={{ letterSpacing: ".14em", color: "#5E0F28" }}
          >
            {products.length} {products.length === 1 ? "piece" : "pieces"}
          </span>
        </div>
      </header>

      <main className="max-w-[1280px] mx-auto px-5 md:px-10 pb-20 md:pb-[120px]">
        {products.length === 0 ? (
          <div className="text-center py-24">
            <p className="m-0 text-[14px]" style={{ color: "#5A464B" }}>
              No products in this collection yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                id={String(product.id)}
                title={product.title}
                price={product.price || "Price on Request"}
                image={product.images?.[0] || ""}
                alt={product.title}
              />
            ))}
          </div>
        )}
      </main>
    </>
  );
}
