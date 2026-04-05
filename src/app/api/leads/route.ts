import { NextRequest, NextResponse } from "next/server";
import { writeFile, readFile, mkdir } from "fs/promises";
import path from "path";

const LEADS_DIR = path.join(process.cwd(), "data", "leads");

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { device, variant, condition, quotedPrice, fullName, email, phone, postcode, message } =
      body;

    // Validate required fields
    if (!device || !variant || !condition || !fullName || !email || !phone || !postcode) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Create leads directory if it doesn't exist
    await mkdir(LEADS_DIR, { recursive: true });

    // Create lead entry
    const lead = {
      id: `LEAD-${Date.now()}`,
      timestamp: new Date().toISOString(),
      device,
      variant,
      condition,
      quotedPrice,
      customer: {
        fullName,
        email,
        phone,
        postcode,
      },
      message: message || "",
      status: "new",
    };

    // Read existing leads or create new array
    const leadsFile = path.join(LEADS_DIR, "leads.json");
    let leads: unknown[] = [];
    try {
      const existing = await readFile(leadsFile, "utf-8");
      leads = JSON.parse(existing);
    } catch {
      // File doesn't exist yet
    }

    leads.push(lead);
    await writeFile(leadsFile, JSON.stringify(leads, null, 2));

    return NextResponse.json({ success: true, leadId: lead.id });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const leadsFile = path.join(LEADS_DIR, "leads.json");
    const data = await readFile(leadsFile, "utf-8");
    const leads = JSON.parse(data);
    return NextResponse.json(leads);
  } catch {
    return NextResponse.json([]);
  }
}
