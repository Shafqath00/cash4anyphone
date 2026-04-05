"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Plus, Search, Pencil, Trash2, Smartphone, Tablet, Watch, Laptop, Gamepad2 } from "lucide-react";
import DeviceImage from "@/components/DeviceImage";
import type { DeviceModel, Brand } from "@/data/products";

const categoryIcons: Record<string, React.ReactNode> = {
  phones: <Smartphone className="w-3.5 h-3.5" />,
  tablets: <Tablet className="w-3.5 h-3.5" />,
  watches: <Watch className="w-3.5 h-3.5" />,
  laptops: <Laptop className="w-3.5 h-3.5" />,
  consoles: <Gamepad2 className="w-3.5 h-3.5" />,
};

const categoryColors: Record<string, string> = {
  phones: "bg-blue-50 text-blue-700",
  tablets: "bg-purple-50 text-purple-700",
  watches: "bg-amber-50 text-amber-700",
  laptops: "bg-indigo-50 text-indigo-700",
  consoles: "bg-rose-50 text-rose-700",
};

interface Props {
  initialDevices: DeviceModel[];
  brands: Brand[];
}

export default function ProductsTable({ initialDevices, brands }: Props) {
  const [devices, setDevices] = useState<DeviceModel[]>(initialDevices);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [brandFilter, setBrandFilter] = useState("all");
  const [deleting, setDeleting] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return devices.filter((d) => {
      if (categoryFilter !== "all" && d.category !== categoryFilter) return false;
      if (brandFilter !== "all" && d.brand !== brandFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        return d.name.toLowerCase().includes(q) || d.slug.includes(q);
      }
      return true;
    });
  }, [devices, search, categoryFilter, brandFilter]);

  async function handleDelete(slug: string, name: string) {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    setDeleting(slug);
    const res = await fetch(`/api/admin/products/${slug}`, { method: "DELETE" });
    if (res.ok) {
      setDevices((prev) => prev.filter((d) => d.slug !== slug));
    } else {
      const data = await res.json();
      alert(data.error || "Failed to delete");
    }
    setDeleting(null);
  }

  const categories = ["all", ...Array.from(new Set(devices.map((d) => d.category))).sort()];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Products</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            {devices.length} devices across {brands.length} brands
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold rounded-xl transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Device
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-5">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search devices…"
            className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:border-emerald-400"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
        >
          {categories.map((c) => (
            <option key={c} value={c}>{c === "all" ? "All Categories" : c.charAt(0).toUpperCase() + c.slice(1)}</option>
          ))}
        </select>
        <select
          value={brandFilter}
          onChange={(e) => setBrandFilter(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
        >
          <option value="all">All Brands</option>
          {brands.map((b) => (
            <option key={b.slug} value={b.slug}>{b.name}</option>
          ))}
        </select>
      </div>

      <p className="text-xs text-gray-400 mb-3">
        Showing {filtered.length} device{filtered.length !== 1 ? "s" : ""}
      </p>

      {/* Table */}
      <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="text-left px-4 py-3 font-semibold text-gray-500 text-xs">Device</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-500 text-xs">Category</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-500 text-xs">Variants</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-500 text-xs">Max Price</th>
              <th className="text-right px-4 py-3 font-semibold text-gray-500 text-xs">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map((device) => {
              const maxPrice = Math.max(...device.variants.map((v) => v.prices.excellent));
              return (
                <tr key={device.slug} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <DeviceImage slug={device.slug} name={device.name} category={device.category} size="sm" />
                      <div>
                        <p className="font-medium text-gray-900">{device.name}</p>
                        <p className="text-xs text-gray-400">{device.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium ${categoryColors[device.category] || "bg-gray-100 text-gray-600"}`}>
                      {categoryIcons[device.category]}
                      {device.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{device.variants.length}</td>
                  <td className="px-4 py-3 font-semibold text-emerald-600">£{maxPrice}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/products/${device.slug}`}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
                        title="Edit"
                      >
                        <Pencil className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => handleDelete(device.slug, device.name)}
                        disabled={deleting === device.slug}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors disabled:opacity-40"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400 text-sm">No devices found</div>
        )}
      </div>
    </div>
  );
}
