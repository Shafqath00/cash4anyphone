import { NextRequest, NextResponse } from "next/server";
import { updateDevice, deleteDevice } from "@/lib/adminData";

type Ctx = { params: Promise<{ slug: string }> };

// PUT /api/admin/products/[slug] — update a device
export async function PUT(request: NextRequest, ctx: Ctx) {
  const { slug } = await ctx.params;
  const body = await request.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });

  try {
    const updated = await updateDevice(slug, body);
    return NextResponse.json(updated);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: msg }, { status: 404 });
  }
}

// DELETE /api/admin/products/[slug]
export async function DELETE(_req: NextRequest, ctx: Ctx) {
  const { slug } = await ctx.params;
  try {
    await deleteDevice(slug);
    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: msg }, { status: 404 });
  }
}
