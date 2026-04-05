import { NextResponse } from "next/server";
import { readLeads } from "@/lib/adminData";

// GET /api/admin/leads — list all leads (newest first)
export async function GET() {
  const leads = await readLeads();
  const sorted = [...leads].reverse();
  return NextResponse.json(sorted);
}
