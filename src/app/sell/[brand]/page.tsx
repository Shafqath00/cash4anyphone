"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Smartphone, Tablet, Watch, Laptop, Gamepad2 } from "lucide-react";
import DeviceCard from "@/components/DeviceCard";
import { getBrandBySlug, getDevicesByBrand, getDevicesByBrandAndCategory, getCategoryLabel } from "@/data/products";
import { notFound } from "next/navigation";

const categoryIcons: Record<string, React.ReactNode> = {
  phones: <Smartphone className="w-4 h-4" />,
  tablets: <Tablet className="w-4 h-4" />,
  watches: <Watch className="w-4 h-4" />,
  laptops: <Laptop className="w-4 h-4" />,
  consoles: <Gamepad2 className="w-4 h-4" />,
};

export default function BrandPage() {
  const params = useParams();
  const brandSlug = params.brand as string;
  const brand = getBrandBySlug(brandSlug);

  const [activeCategory, setActiveCategory] = useState("all");

  if (!brand) {
    notFound();
  }

  const allDevices = getDevicesByBrand(brand.slug);
  const filteredDevices =
    activeCategory === "all" ? allDevices : getDevicesByBrandAndCategory(brand.slug, activeCategory);

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* ══════════════════════════════════════
          HERO HEADER
      ══════════════════════════════════════ */}
      <section className="relative bg-[#1A1A1A] text-white py-12 lg:py-16 border-b border-[#8B5E3C]/20 overflow-hidden">
        {/* Subtle Ambient Glow */}
        <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-[#8B5E3C]/15 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#A3A3A3] mb-6">
            <Link href="/sell" className="hover:text-white transition-colors">
              Sell My Device
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#8B5E3C]">{brand.name}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4 tracking-tighter">
            Sell Your <span className="text-[#8B5E3C]">{brand.name}</span> Device
          </h1>
          <p className="text-[#A3A3A3] text-lg font-medium max-w-2xl tracking-tight leading-relaxed">
            Choose your {brand.name} device below to get an instant quote and see what&apos;s worth today.
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════
          MAIN CONTENT
      ══════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        
        {/* Category Filters */}
        {brand.categories.length > 1 && (
          <div className="flex flex-wrap items-center gap-3 mb-10">
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                activeCategory === "all"
                  ? "bg-[#8B5E3C] text-white shadow-md shadow-[#8B5E3C]/20 translate-y-[1px]"
                  : "bg-[#FCFAF8] border border-[#F4EDE4] text-[#6B6B6B] hover:text-[#8B5E3C] hover:border-[#8B5E3C]/30 hover:bg-white"
              }`}
            >
              All ({allDevices.length})
            </button>
            
            {brand.categories.map((cat) => {
              const count = getDevicesByBrandAndCategory(brand.slug, cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-[#8B5E3C] text-white shadow-md shadow-[#8B5E3C]/20 translate-y-[1px]"
                      : "bg-[#FCFAF8] border border-[#F4EDE4] text-[#6B6B6B] hover:text-[#8B5E3C] hover:border-[#8B5E3C]/30 hover:bg-white"
                  }`}
                >
                  <span className={activeCategory === cat ? "text-white" : "text-[#8B5E3C]"}>
                    {categoryIcons[cat]}
                  </span>
                  {getCategoryLabel(cat)} ({count})
                </button>
              );
            })}
          </div>
        )}

        {/* Device Grid Header */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-[11px] font-bold text-[#A3A3A3] uppercase tracking-widest">
            Showing {filteredDevices.length} device{filteredDevices.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Devices Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 sm:gap-6">
          {filteredDevices.map((device) => (
            <DeviceCard key={device.slug} device={device} />
          ))}
        </div>
        
        {/* Empty State Fallback (Just in case) */}
        {filteredDevices.length === 0 && (
          <div className="text-center py-20 bg-[#FCFAF8] rounded-[24px] border border-[#F4EDE4]">
            <Smartphone className="w-12 h-12 text-[#E8DACB] mx-auto mb-4" />
            <h3 className="text-xl font-bold text-[#1A1A1A] mb-2 tracking-tight">No devices found</h3>
            <p className="text-[#6B6B6B] font-medium">There are currently no devices in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}