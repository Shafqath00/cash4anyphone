"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, ArrowLeft } from "lucide-react";
import DeviceImage from "@/components/DeviceImage";
import type { DeviceModel, Brand } from "@/data/products";

interface Variant {
  storage: string;
  prices: { excellent: number; good: number; faulty: number };
}

interface Props {
  brands: Brand[];
  initial?: DeviceModel;
  mode: "new" | "edit";
}

const CATEGORIES = ["phones", "tablets", "watches", "laptops", "consoles"] as const;

function slugify(str: string) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function ProductForm({ brands, initial, mode }: Props) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [name, setName] = useState(initial?.name ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [brand, setBrand] = useState(initial?.brand ?? (brands[0]?.slug ?? ""));
  const [category, setCategory] = useState<string>(initial?.category ?? "phones");
  const [imageUrl, setImageUrl] = useState(initial?.image ?? "");
  const [variants, setVariants] = useState<Variant[]>(
    initial?.variants ?? [{ storage: "128GB", prices: { excellent: 0, good: 0, faulty: 0 } }]
  );

  function handleNameChange(val: string) {
    setName(val);
    if (mode === "new") setSlug(slugify(val));
  }

  function addVariant() {
    setVariants((v) => [
      ...v,
      { storage: "", prices: { excellent: 0, good: 0, faulty: 0 } },
    ]);
  }

  function removeVariant(i: number) {
    setVariants((v) => v.filter((_, idx) => idx !== i));
  }

  function updateVariant(i: number, field: string, value: string | number) {
    setVariants((v) =>
      v.map((variant, idx) => {
        if (idx !== i) return variant;
        if (field === "storage") return { ...variant, storage: String(value) };
        return {
          ...variant,
          prices: { ...variant.prices, [field]: Number(value) },
        };
      })
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!slug || !name || !brand || !category) {
      setError("All fields are required.");
      return;
    }
    if (variants.length === 0) {
      setError("Add at least one variant.");
      return;
    }
    if (variants.some((v) => !v.storage)) {
      setError("All variants need a storage label.");
      return;
    }

    setSaving(true);
    try {
      const payload = { slug, name, brand, category, image: imageUrl, variants };
      let res: Response;
      if (mode === "new") {
        res = await fetch("/api/admin/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        res = await fetch(`/api/admin/products/${initial!.slug}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Save failed");
      } else {
        router.push("/admin/products");
        router.refresh();
      }
    } catch {
      setError("Network error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="p-6 max-w-3xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => router.back()}
          className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-gray-900">
            {mode === "new" ? "Add Device" : `Edit: ${initial?.name}`}
          </h1>
          <p className="text-sm text-gray-400 mt-0.5">
            {mode === "new" ? "Create a new device listing" : "Update device details & pricing"}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic info */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 space-y-4">
          <h2 className="text-sm font-semibold text-gray-700">Device Info</h2>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Device Name *</label>
              <input
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                required
                placeholder="e.g. iPhone 16 Pro Max"
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Slug *</label>
              <input
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                required
                disabled={mode === "edit"}
                placeholder="iphone-16-pro-max"
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300 disabled:bg-gray-50 disabled:text-gray-400"
              />
              {mode === "new" && (
                <p className="text-xs text-gray-400 mt-1">Auto-generated from name. Used in URLs.</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Brand *</label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
              >
                {brands.map((b) => (
                  <option key={b.slug} value={b.slug}>{b.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Image */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">
              Image URL <span className="text-gray-400 font-normal">(optional — leave blank to use our auto-map)</span>
            </label>
            <div className="flex gap-3 items-start">
              <input
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://… or /devices/my-device.png"
                className="flex-1 px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
              />
              <div className="w-16 h-16 bg-gray-50 border border-gray-100 rounded-xl overflow-hidden flex items-center justify-center shrink-0">
                <DeviceImage
                  slug={slug}
                  name={name || "Device"}
                  category={category}
                  imageOverride={imageUrl || undefined}
                  size="sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Variants & Pricing */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-700">Variants & Pricing (£)</h2>
            <button
              type="button"
              onClick={addVariant}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" /> Add Variant
            </button>
          </div>

          <div className="space-y-3">
            {/* Header row */}
            <div className="grid grid-cols-[1fr_1fr_1fr_1fr_auto] gap-2 text-xs font-medium text-gray-400 px-1">
              <span>Storage</span>
              <span>Excellent</span>
              <span>Good</span>
              <span>Faulty</span>
              <span />
            </div>

            {variants.map((v, i) => (
              <div key={i} className="grid grid-cols-[1fr_1fr_1fr_1fr_auto] gap-2 items-center">
                <input
                  value={v.storage}
                  onChange={(e) => updateVariant(i, "storage", e.target.value)}
                  placeholder="e.g. 128GB"
                  className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                />
                {(["excellent", "good", "faulty"] as const).map((cond) => (
                  <input
                    key={cond}
                    type="number"
                    min={0}
                    value={v.prices[cond]}
                    onChange={(e) => updateVariant(i, cond, e.target.value)}
                    className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                  />
                ))}
                <button
                  type="button"
                  onClick={() => removeVariant(i)}
                  disabled={variants.length === 1}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors disabled:opacity-30"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {error && (
          <p className="text-sm text-red-500 bg-red-50 px-4 py-3 rounded-xl">{error}</p>
        )}

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl transition-colors disabled:opacity-60"
          >
            {saving ? "Saving…" : mode === "new" ? "Create Device" : "Save Changes"}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
