import { notFound } from "next/navigation";
import { getDb, COL, toDto } from "@/lib/db";
import { fallbackProduct } from "@/lib/fallback";
import Image from "next/image";
import Link from "next/link";
import ProductGallery from "@/components/ProductGallery";
import ProductInfo from "@/components/ProductInfo";
import ProductAccordion from "@/components/ProductAccordion";
import { ArrowForward } from "@/components/icons";

interface Props {
  params: Promise<{ id: string }>;
}

function getSpecifications(product: any) {
  const title = product.title || "";
  const fabricVal = product.fabric || "";
  
  if (title.includes("Paithani")) {
    return {
      fabric: "100% Pure Paithani Silk",
      zari: "Pure Gold Thread Electroplated Zari",
      technique: "Handloom Pit Loom Weaving",
      origin: "Yeola, Maharashtra (India)",
      length: "5.5 Meters + 1 Meter Unstitched Blouse Piece"
    };
  } else if (title.includes("Kanjivaram")) {
    return {
      fabric: "100% Pure Mulberry Silk",
      zari: "Gold-Electroplated Pure Silver Zari",
      technique: "Handloom Korvai Weaving",
      origin: "Kanchipuram, India",
      length: "5.5 Meters + 1 Meter Unstitched Blouse Piece"
    };
  } else if (title.includes("Brocade") || title.includes("Regalia")) {
    return {
      fabric: "100% Pure Katan Silk",
      zari: "Fine Gold & Silver Zari (Brocade)",
      technique: "Handloom Jacquard Weave",
      origin: "Banaras, India",
      length: "5.5 Meters + 1 Meter Unstitched Blouse Piece"
    };
  } else if (title.includes("Zardozi")) {
    return {
      fabric: "100% Pure Silk Crepe/Georgette",
      zari: "Hand-embroidered Zardozi using Metallic Wires",
      technique: "Hand-done Zardozi Embroidery",
      origin: "Lucknow, India",
      length: "5.5 Meters + 1 Meter Unstitched Blouse Piece"
    };
  } else if (title.includes("Leheriya")) {
    return {
      fabric: "100% Pure Silk Georgette",
      zari: "N/A (Minimal Metallic Accents)",
      technique: "Traditional Tie & Dye (Resist Dyeing)",
      origin: "Rajasthan, India",
      length: "5.5 Meters + 1 Meter Unstitched Blouse Piece"
    };
  } else if (title.includes("Tissue") || title.includes("Sheer")) {
    return {
      fabric: "100% Pure Tissue Silk",
      zari: "Fine Metallic Weft Threads",
      technique: "Plain Weave with Sheer Finish",
      origin: "Banaras, India",
      length: "5.5 Meters + 1 Meter Unstitched Blouse Piece"
    };
  } else if (title.includes("Cotton")) {
    return {
      fabric: "100% Pure Cotton",
      zari: "N/A",
      technique: "Handloom Jamdani / Tangail Weave",
      origin: "West Bengal, India",
      length: "5.5 Meters + 1 Meter Unstitched Blouse Piece"
    };
  } else if (title.includes("Vintage") || title.includes("Patina")) {
    return {
      fabric: "100% Pure Silk",
      zari: "Antique Finish Gold Zari",
      technique: "Handloom Weave with Patina Treatment",
      origin: "Banaras, India",
      length: "5.5 Meters + 1 Meter Unstitched Blouse Piece"
    };
  } else if (title.includes("Contemporary") || title.includes("Fusion")) {
    return {
      fabric: "Premium Silk Blend (70% Silk, 30% Fine Cotton)",
      zari: "Structural Metallic Weaves",
      technique: "Contemporary Handloom Fusion",
      origin: "Varanasi, India",
      length: "5.5 Meters + 1 Meter Unstitched Blouse Piece"
    };
  } else {
    // Default (e.g. Banarasi Silk Saree - Handwoven or "The Midnight Lotus")
    return {
      fabric: fabricVal || "100% Pure Katan Silk",
      zari: "Pure Silver Threads Electroplated with 24k Gold",
      technique: "Handloom Kadwa Weave",
      origin: "Banaras, India",
      length: "5.5 Meters + 1 Meter Unstitched Blouse Piece"
    };
  }
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;

  const productId = Number(id);
  if (isNaN(productId)) notFound();

  let product: any = null;
  let relatedProducts: any[] = [];

  try {
    const db = await getDb();
    const productDoc = await db
      .collection(COL.products)
      .findOne({ _id: productId as unknown as never });

    if (productDoc) {
      product = toDto<any>(productDoc);
      const relatedDocs = await db
        .collection(COL.products)
        .find({ _id: { $ne: productId } })
        .limit(4)
        .toArray();
      relatedProducts = relatedDocs.map((d) => toDto<any>(d));
    }
  } catch (err) {
    console.error("product page: database unavailable, using snapshot", err);
  }

  if (!product) {
    const snapshot = fallbackProduct(productId);
    if (snapshot) {
      product = snapshot.product;
      relatedProducts = snapshot.related;
    }
  }

  if (!product) notFound();

  const images = product.images?.length ? product.images : [];
  const specs = getSpecifications(product);
  const category = product.category || "Collections";

  return (
    <main className="pb-0">
      <section className="max-w-[1280px] mx-auto px-5 md:px-10 pt-6 md:pt-10 pb-12 md:pb-16">
        <nav className="flex flex-wrap items-center gap-2 text-[11px] uppercase font-semibold mb-6 md:mb-8" style={{ color: "#5A464B", letterSpacing: ".12em" }}>
          <Link href="/collections" className="transition-colors hover:text-[#5E0F28]">
            Collections
          </Link>
          <span aria-hidden>/</span>
          <Link href="/collections" className="transition-colors hover:text-[#5E0F28]">
            {category}
          </Link>
          <span aria-hidden>/</span>
          <span style={{ color: "#5E0F28" }}>{product.title}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-14 justify-between">
          <div className="w-full lg:w-[46%]">
            <ProductGallery images={images} title={product.title} />
          </div>

          <div className="w-full lg:w-[50%] flex flex-col justify-start lg:pt-2">
            <ProductInfo
              id={product.id}
              title={product.title}
              category={product.category || "Collections"}
              description={product.description}
            />

            <dl
              className="mb-8 md:mb-10 grid grid-cols-[110px_1fr] md:grid-cols-[130px_1fr] gap-y-3.5 text-[13px] md:text-[14px] py-6"
              style={{ borderTop: "1px solid #E4D3BA", borderBottom: "1px solid #E4D3BA" }}
            >
              <dt className="m-0 text-[11px] uppercase font-semibold" style={{ color: "#5A464B", letterSpacing: ".1em" }}>Fabric</dt>
              <dd className="m-0" style={{ color: "#2A1A1F" }}>{specs.fabric}</dd>

              <dt className="m-0 text-[11px] uppercase font-semibold" style={{ color: "#5A464B", letterSpacing: ".1em" }}>Zari</dt>
              <dd className="m-0" style={{ color: "#2A1A1F" }}>{specs.zari}</dd>

              <dt className="m-0 text-[11px] uppercase font-semibold" style={{ color: "#5A464B", letterSpacing: ".1em" }}>Technique</dt>
              <dd className="m-0" style={{ color: "#2A1A1F" }}>{specs.technique}</dd>

              <dt className="m-0 text-[11px] uppercase font-semibold" style={{ color: "#5A464B", letterSpacing: ".1em" }}>Origin</dt>
              <dd className="m-0" style={{ color: "#2A1A1F" }}>{specs.origin}</dd>

              <dt className="m-0 text-[11px] uppercase font-semibold" style={{ color: "#5A464B", letterSpacing: ".1em" }}>Length</dt>
              <dd className="m-0" style={{ color: "#2A1A1F" }}>{specs.length}</dd>
            </dl>

            <ProductAccordion
              description={product.description || ""}
              fabric={product.fabric || "Pure Katan Silk"}
              moq={product.moq || "5 pieces per style"}
              lead_time={product.lead_time || "6-8 weeks"}
              customization={product.customization || "Custom colors, zari patterns, and blouse designs available"}
            />
          </div>
        </div>
      </section>

      {relatedProducts && relatedProducts.length > 0 && (
        <section className="cream-butta py-16 md:py-24" style={{ borderTop: "1px solid #E4D3BA" }}>
          <div className="max-w-[1280px] mx-auto px-5 md:px-10">
            <div className="flex flex-wrap justify-between items-end gap-4 mb-8 md:mb-10">
              <div>
                <h2 className="m-0 font-anton uppercase text-[26px] md:text-[clamp(30px,3.6vw,42px)] leading-[1.08]">
                  Related pieces
                </h2>
                <p className="mt-2 mb-0 text-[14px] md:text-[15px]" style={{ color: "#5A464B" }}>
                  Explore more from this collection.
                </p>
              </div>
              <Link
                href="/collections"
                className="inline-flex items-center gap-2 text-[12px] uppercase font-semibold transition-colors hover:text-[#2A1A1F]"
                style={{ color: "#5E0F28", letterSpacing: ".12em" }}
              >
                View all
                <ArrowForward size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
              {relatedProducts.map((related) => {
                const relImages = related.images?.length ? related.images : [];
                return (
                  <Link
                    key={related.id}
                    href={`/product/${related.id}`}
                    className="group block bg-white transition-transform duration-500 hover:-translate-y-1"
                    style={{ border: "1px solid #E4D3BA" }}
                  >
                    <div className="relative aspect-[4/5] overflow-hidden" style={{ background: "#F2E6D4" }}>
                      {relImages.length > 0 ? (
                        <Image
                          src={relImages[0]}
                          alt={related.title}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 25vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="kolam w-full h-full flex items-center justify-center">
                          <span className="font-anton text-[28px]" style={{ color: "#E9C27A" }}>✦</span>
                        </div>
                      )}
                    </div>
                    <div className="px-3.5 py-3">
                      <h3 className="m-0 font-anton uppercase text-[15px] md:text-[17px] leading-tight transition-colors group-hover:text-[#B8862B]">
                        {related.title}
                      </h3>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
