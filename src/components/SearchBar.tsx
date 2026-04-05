"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { searchDevices, type DeviceModel, getMaxPrice } from "@/data/products";

export default function SearchBar({ onSelect }: { onSelect?: () => void }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    if (query.length >= 2) {
      return searchDevices(query).slice(0, 8);
    }
    return [];
  }, [query]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function handleSelect(device: DeviceModel) {
    setQuery("");
    setOpen(false);
    onSelect?.();
    router.push(`/sell/${device.brand}/${device.slug}`);
  }

  return (
    <div ref={ref} className="relative w-full max-w-xl mx-auto">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
        <input
          type="text"
          placeholder="Search for your device (e.g. iPhone 15, Galaxy S24)..."
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(e.target.value.length >= 2); }}
          className="w-full pl-10 pr-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
        />
      </div>
      {open && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-border rounded-xl shadow-lg overflow-hidden z-50">
          {results.map((device) => (
            <button
              key={device.slug}
              onClick={() => handleSelect(device)}
              className="w-full px-4 py-3 text-left hover:bg-primary-light transition-colors flex items-center justify-between gap-4"
            >
              <div>
                <p className="text-sm font-medium text-secondary">{device.name}</p>
                <p className="text-xs text-muted capitalize">{device.brand} &middot; {device.category}</p>
              </div>
              <span className="text-sm font-bold text-primary whitespace-nowrap">
                Up to &pound;{getMaxPrice(device)}
              </span>
            </button>
          ))}
        </div>
      )}
      {open && results.length === 0 && query.length >= 2 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-border rounded-xl shadow-lg p-4 text-center text-sm text-muted z-50">
          No devices found for &ldquo;{query}&rdquo;
        </div>
      )}
    </div>
  );
}
