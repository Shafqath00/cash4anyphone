import { NextRequest, NextResponse } from "next/server";
import { readProductsJson, addDevice, addBrand } from "@/lib/adminData";

// GET /api/admin/products — list all products & brands
export async function GET() {
  const data = await readProductsJson();
  return NextResponse.json(data);
}

// POST /api/admin/products — add a new device or brand
export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });

  try {
    if (body.type === "brand") {
      const { slug, name, logo, categories } = body;
      if (!slug || !name || !Array.isArray(categories)) {
        return NextResponse.json({ error: "slug, name, categories required" }, { status: 400 });
      }
      const brand = await addBrand({ slug, name, logo: logo || "", categories });
      return NextResponse.json(brand, { status: 201 });
    } else {
      const { slug, name, brand, category, image, variants } = body;
      if (!slug || !name || !brand || !category || !Array.isArray(variants)) {
        return NextResponse.json(
          { error: "slug, name, brand, category, variants required" },
          { status: 400 }
        );
      }
      const device = await addDevice({
        slug,
        name,
        brand,
        category,
        image: image || "",
        variants,
      });
      return NextResponse.json(device, { status: 201 });
    }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: msg }, { status: 409 });
  }
}
