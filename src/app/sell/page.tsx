"use client";

import { Suspense, useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Smartphone, Tablet, Watch, Laptop, Gamepad2 } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import BrandCard from "@/components/BrandCard";
import DeviceCard from "@/components/DeviceCard";
import { brands, devices, getCategoryLabel } from "@/data/products";

const categoryIcons: Record<string, React.ReactNode> = {
  phones: <Smartphone className="w-4 h-4" />,
  tablets: <Tablet className="w-4 h-4" />,
  watches: <Watch className="w-4 h-4" />,
  laptops: <Laptop className="w-4 h-4" />,
  consoles: <Gamepad2 className="w-4 h-4" />,
};

const categories = ["all", "phones", "tablets", "watches", "laptops", "consoles"];

export default function SellPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FCFAF8]" />}>
      <SellPageContent />
    </Suspense>
  );
}

function SellPageContent() {
  const searchParams = useSearchParams();
  const catParam = searchParams.get("cat");
  const initialCat = catParam && categories.includes(catParam) ? catParam : "all";

  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [view, setView] = useState<"brands" | "devices">("brands");

  // Sync with URL changes without useEffect
  const effectiveCat = useMemo(() => {
    if (catParam && categories.includes(catParam) && catParam !== activeCategory) {
      return catParam;
    }
    return activeCategory;
  }, [catParam, activeCategory]);

  const filteredDevices =
    effectiveCat === "all" ? devices : devices.filter((d) => d.category === effectiveCat);

  const filteredBrands =
    effectiveCat === "all"
      ? brands
      : brands.filter((b) => b.categories.includes(effectiveCat));

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* ══════════════════════════════════════
          HERO HEADER
      ══════════════════════════════════════ */}
      <section className="relative bg-[#1A1A1A] text-white py-16 lg:py-24 border-b border-[#8B5E3C]/20 overflow-hidden">
        {/* Subtle Ambient Glow */}
        <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-[#8B5E3C]/10 blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center sm:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 tracking-tighter">
            Sell Your <span className="text-[#8B5E3C]">Device</span>
          </h1>
          <p className="text-[#A3A3A3] text-lg sm:text-xl font-medium mb-10 max-w-2xl tracking-tight leading-relaxed">
            Search for your device or browse by brand to get an instant quote. Select your model to see what&apos;s worth today.
          </p>
          <div className="max-w-2xl shadow-[0_8px_30px_-6px_rgba(139,94,60,0.15)] rounded-full">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          MAIN CONTENT
      ══════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        
        {/* Filters & Toggles Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
          
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                  effectiveCat === cat
                    ? "bg-[#8B5E3C] text-white shadow-md shadow-[#8B5E3C]/20 translate-y-[1px]"
                    : "bg-[#FCFAF8] border border-[#F4EDE4] text-[#6B6B6B] hover:text-[#8B5E3C] hover:border-[#8B5E3C]/30 hover:bg-white"
                }`}
              >
                {cat !== "all" && (
                  <span className={effectiveCat === cat ? "text-white" : "text-[#8B5E3C]"}>
                    {categoryIcons[cat]}
                  </span>
                )}
                {cat === "all" ? "All Categories" : getCategoryLabel(cat)}
              </button>
            ))}
          </div>

          {/* Segmented View Toggle */}
          <div className="flex items-center p-1.5 bg-[#FCFAF8] border border-[#F4EDE4] rounded-xl self-start md:self-auto">
            <button
              onClick={() => setView("brands")}
              className={`px-5 py-2 rounded-lg text-[11px] font-black uppercase tracking-widest transition-all duration-300 ${
                view === "brands" 
                  ? "bg-white text-[#1A1A1A] shadow-sm" 
                  : "text-[#A3A3A3] hover:text-[#1A1A1A]"
              }`}
            >
              By Brand
            </button>
            <button
              onClick={() => setView("devices")}
              className={`px-5 py-2 rounded-lg text-[11px] font-black uppercase tracking-widest transition-all duration-300 ${
                view === "devices" 
                  ? "bg-white text-[#1A1A1A] shadow-sm" 
                  : "text-[#A3A3A3] hover:text-[#1A1A1A]"
              }`}
            >
              All Devices
            </button>
          </div>
        </div>

        {/* Brand View */}
        {view === "brands" && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {filteredBrands.map((brand) => (
              <BrandCard key={brand.slug} brand={brand} />
            ))}
          </div>
        )}

        {/* Device View */}
        {view === "devices" && (
          <>
            <div className="flex items-center justify-between mb-6">
              <p className="text-[11px] font-bold text-[#A3A3A3] uppercase tracking-widest">
                Showing {filteredDevices.length} device{filteredDevices.length !== 1 ? "s" : ""}
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 sm:gap-6">
              {filteredDevices.map((device) => (
                <DeviceCard key={device.slug} device={device} />
              ))}
            </div>
            
            {filteredDevices.length === 0 && (
              <div className="text-center py-20 bg-[#FCFAF8] rounded-[24px] border border-[#F4EDE4]">
                <Smartphone className="w-12 h-12 text-[#E8DACB] mx-auto mb-4" />
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-2 tracking-tight">No devices found</h3>
                <p className="text-[#6B6B6B] font-medium">Try selecting a different category.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}