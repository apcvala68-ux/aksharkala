"use client";

import { useState } from "react";

interface SizeChartProps {
  defaultTab?: "indo-western" | "lehenga";
}

const indoWesternSizes = [
  { size: "XS", chest: '32-34"', waist: '24-26"', hip: '34-36"', length: '38-40"' },
  { size: "S", chest: '34-36"', waist: '26-28"', hip: '36-38"', length: '40-42"' },
  { size: "M", chest: '36-38"', waist: '28-30"', hip: '38-40"', length: '42-44"' },
  { size: "L", chest: '38-40"', waist: '30-32"', hip: '40-42"', length: '44-46"' },
  { size: "XL", chest: '40-42"', waist: '32-34"', hip: '42-44"', length: '46-48"' },
  { size: "XXL", chest: '42-44"', waist: '34-36"', hip: '44-46"', length: '48-50"' },
];

const lehengaSizes = [
  { size: "XS", waist: '24-26"', hip: '34-36"', length: '38-40"', flare: '2.5m' },
  { size: "S", waist: '26-28"', hip: '36-38"', length: '40-42"', flare: '3m' },
  { size: "M", waist: '28-30"', hip: '38-40"', length: '42-44"', flare: '3.5m' },
  { size: "L", waist: '30-32"', hip: '40-42"', length: '44-46"', flare: '4m' },
  { size: "XL", waist: '32-34"', hip: '42-44"', length: '46-48"', flare: '4.5m' },
  { size: "XXL", waist: '34-36"', hip: '44-46"', length: '48-50"', flare: '5m' },
];

const thStyle = {
  paddingTop: "8px",
  paddingBottom: "8px",
  fontSize: "10px",
  letterSpacing: ".12em",
  textTransform: "uppercase" as const,
  color: "#5E0F28",
  fontWeight: 600,
  textAlign: "left" as const,
};

export default function SizeChart({ defaultTab = "indo-western" }: SizeChartProps) {
  const [tab, setTab] = useState<"indo-western" | "lehenga">(defaultTab);

  const tabClass = (active: boolean) =>
    `px-4 py-2 text-[11px] uppercase font-semibold cursor-pointer transition-colors ${
      active ? "" : "hover:bg-[#F2E6D4]"
    }`;

  return (
    <div>
      <div className="flex gap-2 mb-5">
        <button
          onClick={() => setTab("indo-western")}
          className={tabClass(tab === "indo-western")}
          style={
            tab === "indo-western"
              ? { background: "#5E0F28", color: "#FFFFFF", letterSpacing: ".1em" }
              : { border: "1px solid #E4D3BA", color: "#5A464B", letterSpacing: ".1em" }
          }
        >
          Indo-Western
        </button>
        <button
          onClick={() => setTab("lehenga")}
          className={tabClass(tab === "lehenga")}
          style={
            tab === "lehenga"
              ? { background: "#5E0F28", color: "#FFFFFF", letterSpacing: ".1em" }
              : { border: "1px solid #E4D3BA", color: "#5A464B", letterSpacing: ".1em" }
          }
        >
          Lehenga
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr style={{ borderBottom: "1px solid #E4D3BA" }}>
              {(tab === "indo-western"
                ? ["Size", "Chest", "Waist", "Hip", "Length"]
                : ["Size", "Waist", "Hip", "Length", "Flare"]
              ).map((label) => (
                <th key={label} style={thStyle}>
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(tab === "indo-western" ? indoWesternSizes : lehengaSizes).map((row) => (
              <tr key={row.size} style={{ borderBottom: "1px solid #F2E6D4" }}>
                <td className="py-2.5 text-[13px] font-semibold" style={{ color: "#2A1A1F" }}>
                  {row.size}
                </td>
                {tab === "indo-western" ? (
                  <>
                    <td className="py-2.5 text-[13px]" style={{ color: "#5A464B" }}>{(row as typeof indoWesternSizes[0]).chest}</td>
                    <td className="py-2.5 text-[13px]" style={{ color: "#5A464B" }}>{row.waist}</td>
                    <td className="py-2.5 text-[13px]" style={{ color: "#5A464B" }}>{row.hip}</td>
                    <td className="py-2.5 text-[13px]" style={{ color: "#5A464B" }}>{row.length}</td>
                  </>
                ) : (
                  <>
                    <td className="py-2.5 text-[13px]" style={{ color: "#5A464B" }}>{row.waist}</td>
                    <td className="py-2.5 text-[13px]" style={{ color: "#5A464B" }}>{row.hip}</td>
                    <td className="py-2.5 text-[13px]" style={{ color: "#5A464B" }}>{row.length}</td>
                    <td className="py-2.5 text-[13px]" style={{ color: "#5A464B" }}>{(row as typeof lehengaSizes[0]).flare}</td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 pt-4" style={{ borderTop: "1px solid #E4D3BA" }}>
        <p className="m-0 text-[12px] leading-[1.7]" style={{ color: "#5A464B" }}>
          <span className="font-semibold" style={{ color: "#5E0F28" }}>How to measure:</span> Use a soft measuring tape. For chest, measure at the fullest point. For waist, measure at the narrowest point. For hip, measure at the widest point.
        </p>
      </div>
    </div>
  );
}
