/**
 * Server-only module for reading/writing the products & leads data store.
 * All writes update data/products.json AND regenerate src/data/products.ts
 * so that the Next.js hot-reload picks up changes immediately in development.
 */
import { readFile, writeFile, mkdir } from "fs/promises";
import path from "path";
import type { Brand, DeviceModel } from "@/data/products";

const DATA_DIR = path.join(process.cwd(), "data");
const PRODUCTS_JSON = path.join(DATA_DIR, "products.json");
const PRODUCTS_TS = path.join(process.cwd(), "src", "data", "products.ts");
const LEADS_JSON = path.join(DATA_DIR, "leads", "leads.json");

// ── Read helpers ─────────────────────────────────────────────────────────────

export async function readProductsJson(): Promise<{ brands: Brand[]; devices: DeviceModel[] }> {
  try {
    const raw = await readFile(PRODUCTS_JSON, "utf-8");
    return JSON.parse(raw);
  } catch {
    return { brands: [], devices: [] };
  }
}

export async function readLeads(): Promise<unknown[]> {
  try {
    const raw = await readFile(LEADS_JSON, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

// ── Write helpers ─────────────────────────────────────────────────────────────

export async function writeProductsJson(data: { brands: Brand[]; devices: DeviceModel[] }) {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(PRODUCTS_JSON, JSON.stringify(data, null, 2));
  await regenerateProductsTs(data);
}

// ── Regenerate src/data/products.ts from JSON ─────────────────────────────────

async function regenerateProductsTs(data: { brands: Brand[]; devices: DeviceModel[] }) {
  // Read the current products.ts to preserve the type definitions & helper functions
  const current = await readFile(PRODUCTS_TS, "utf-8");

  // Find where the exports start (after the interface/type definitions)
  const brandsStartToken = "export const brands: Brand[] = [";
  const idx = current.indexOf(brandsStartToken);
  if (idx === -1) return; // Unexpected format — skip regeneration

  const header = current.slice(0, idx);

  // Build brand entries
  const brandsTs = data.brands
    .map((b) => {
      const cats = JSON.stringify(b.categories);
      return `  { slug: ${JSON.stringify(b.slug)}, name: ${JSON.stringify(b.name)}, logo: ${JSON.stringify(b.logo)}, categories: ${cats} },`;
    })
    .join("\n");

  // Build device entries
  const devicesTs = data.devices
    .map((d) => {
      const variantsTs = d.variants
        .map(
          (v) =>
            `      { storage: ${JSON.stringify(v.storage)}, prices: { excellent: ${v.prices.excellent}, good: ${v.prices.good}, faulty: ${v.prices.faulty} } },`
        )
        .join("\n");
      return `  {\n    slug: ${JSON.stringify(d.slug)}, name: ${JSON.stringify(d.name)}, brand: ${JSON.stringify(d.brand)}, category: ${JSON.stringify(d.category)},\n    image: ${JSON.stringify(d.image)},\n    variants: [\n${variantsTs}\n    ],\n  },`;
    })
    .join("\n");

  // Grab everything after the closing of devices array (helper functions)
  const devicesEndToken = "export function";
  const devicesStart = current.indexOf("export const devices: DeviceModel[] = [");
  const helperIdx = current.indexOf(devicesEndToken, devicesStart);
  const footer = helperIdx !== -1 ? "\n" + current.slice(helperIdx) : "";

  const newContent =
    header +
    `export const brands: Brand[] = [\n${brandsTs}\n];\n\n` +
    `export const devices: DeviceModel[] = [\n${devicesTs}\n];\n` +
    footer;

  await writeFile(PRODUCTS_TS, newContent);
}

// ── CRUD operations ───────────────────────────────────────────────────────────

export async function addDevice(device: DeviceModel) {
  const data = await readProductsJson();
  if (data.devices.find((d) => d.slug === device.slug)) {
    throw new Error("A device with this slug already exists.");
  }
  data.devices.push(device);
  await writeProductsJson(data);
  return device;
}

export async function updateDevice(slug: string, updates: Partial<DeviceModel>) {
  const data = await readProductsJson();
  const idx = data.devices.findIndex((d) => d.slug === slug);
  if (idx === -1) throw new Error("Device not found.");
  data.devices[idx] = { ...data.devices[idx], ...updates };
  await writeProductsJson(data);
  return data.devices[idx];
}

export async function deleteDevice(slug: string) {
  const data = await readProductsJson();
  const before = data.devices.length;
  data.devices = data.devices.filter((d) => d.slug !== slug);
  if (data.devices.length === before) throw new Error("Device not found.");
  await writeProductsJson(data);
}

export async function addBrand(brand: Brand) {
  const data = await readProductsJson();
  if (data.brands.find((b) => b.slug === brand.slug)) {
    throw new Error("A brand with this slug already exists.");
  }
  data.brands.push(brand);
  await writeProductsJson(data);
  return brand;
}

export async function updateBrand(slug: string, updates: Partial<Brand>) {
  const data = await readProductsJson();
  const idx = data.brands.findIndex((b) => b.slug === slug);
  if (idx === -1) throw new Error("Brand not found.");
  data.brands[idx] = { ...data.brands[idx], ...updates };
  await writeProductsJson(data);
  return data.brands[idx];
}

export async function deleteBrand(slug: string) {
  const data = await readProductsJson();
  data.brands = data.brands.filter((b) => b.slug !== slug);
  await writeProductsJson(data);
}
