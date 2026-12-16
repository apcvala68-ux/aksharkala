"use client";

import { useState } from "react";
import { ExpandMore } from "@/components/icons";

interface ProductAccordionProps {
  description: string;
  fabric: string;
  moq: string;
  lead_time: string;
  customization: string;
}

const bodyStyle = { color: "#5A464B" } as const;

export default function ProductAccordion({
  description,
  fabric,
  moq,
  lead_time,
  customization,
}: ProductAccordionProps) {
  const [openAccordion, setOpenAccordion] = useState<string | null>("care");

  const toggleAccordion = (id: string) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  const sections = [
    {
      id: "care",
      label: "Heritage care",
      content: (
        <div className="pt-4 pb-2 text-[13px] leading-[1.7]" style={bodyStyle}>
          <p className="m-0">
            Dry clean only by specialists. To maintain the luster of the zari, wrap in unbleached cotton or muslin when storing. Avoid spraying perfumes directly on the fabric. Refold every 3-4 months to prevent creasing at the same lines.
          </p>
        </div>
      ),
    },
    {
      id: "wholesale",
      label: "Wholesale details",
      content: (
        <div className="pt-4 pb-2 text-[13px] leading-[1.7] space-y-2" style={bodyStyle}>
          <p className="m-0">
            <span className="mr-2 text-[11px] font-semibold uppercase" style={{ color: "#2A1A1F", letterSpacing: ".08em" }}>MOQ:</span> {moq}
          </p>
          <p className="m-0">
            <span className="mr-2 text-[11px] font-semibold uppercase" style={{ color: "#2A1A1F", letterSpacing: ".08em" }}>Lead time:</span> {lead_time}
          </p>
          <p className="m-0">
            <span className="mr-2 text-[11px] font-semibold uppercase" style={{ color: "#2A1A1F", letterSpacing: ".08em" }}>Customization:</span> {customization}
          </p>
          <p className="m-0">
            <span className="mr-2 text-[11px] font-semibold uppercase" style={{ color: "#2A1A1F", letterSpacing: ".08em" }}>Payment terms:</span> Wire transfer / Letter of Credit
          </p>
        </div>
      ),
    },
    {
      id: "logistics",
      label: "Logistics & terms",
      content: (
        <div className="pt-4 pb-2 text-[13px] leading-[1.7]" style={bodyStyle}>
          <p className="m-0">
            FOB/CIF shipping terms available. Each piece undergoes rigorous quality inspection before dispatch. Secure global courier with full insurance coverage. Custom packaging and labeling available for retail partners.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="pt-1">
      {sections.map((section) => (
        <div key={section.id} className="py-4" style={{ borderBottom: "1px solid #E4D3BA" }}>
          <button
            onClick={() => toggleAccordion(section.id)}
            aria-expanded={openAccordion === section.id}
            className="flex justify-between items-center w-full text-[12px] font-semibold uppercase cursor-pointer outline-none"
            style={{ color: "#2A1A1F", letterSpacing: ".12em" }}
          >
            {section.label}
            <ExpandMore
              size={20}
              className={`transition-transform duration-300 ${openAccordion === section.id ? "rotate-180" : ""}`}
              style={{ color: "#5E0F28" }}
            />
          </button>
          {openAccordion === section.id && section.content}
        </div>
      ))}
    </div>
  );
}
