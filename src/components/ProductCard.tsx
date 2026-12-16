"use client";

import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  id: string;
  title: string;
  price: string;
  image: string;
  hoverImage?: string;
  alt: string;
}

export default function ProductCard({
  id,
  title,
  price,
  image,
  hoverImage,
  alt,
}: ProductCardProps) {
  return (
    <Link
      href={`/product/${id}`}
      className="group block bg-white transition-transform duration-500 hover:-translate-y-1"
      style={{ border: "1px solid #E4D3BA" }}
    >
      <div className="relative aspect-[4/5] overflow-hidden" style={{ background: "#F2E6D4" }}>
        {image ? (
          <Image
            src={image}
            alt={alt}
            fill
            className="object-cover object-center transform scale-100 group-hover:scale-[1.03] transition-transform duration-[900ms] ease-out"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="kolam w-full h-full flex items-center justify-center">
            <span className="font-anton text-[32px]" style={{ color: "#E9C27A" }}>
              ✦
            </span>
          </div>
        )}

        {hoverImage && (
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-[900ms] ease-in-out">
            <Image
              src={hoverImage}
              alt={`${alt} detail view`}
              fill
              className="object-cover object-center"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </div>
        )}
      </div>

      <div className="px-4 py-3.5 md:py-4">
        <h3 className="m-0 font-anton uppercase text-[16px] md:text-[18px] leading-tight transition-colors group-hover:text-[#B8862B]">
          {title}
        </h3>
        {price && (
          <span
            className="mt-1 block text-[11px] uppercase font-semibold"
            style={{ letterSpacing: ".12em", color: "#5A464B" }}
          >
            {price}
          </span>
        )}
      </div>
    </Link>
  );
}
