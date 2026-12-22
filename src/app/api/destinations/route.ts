import { isCircuitSlug } from "@/lib/circuits";
import { ensureDestinationsSchema } from "@/lib/ensureDestinations";
import pool from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const circuit = req.nextUrl.searchParams.get("circuit")?.trim() ?? "";
  if (!isCircuitSlug(circuit)) {
    return NextResponse.json({ error: "Unknown circuit" }, { status: 400 });
  }

  try {
    await ensureDestinationsSchema();
    const result = await pool.query(
      `SELECT id, name, country, description, image_url, circuit
       FROM destinations
       WHERE status = 'active' AND circuit = $1
       ORDER BY name ASC`,
      [circuit]
    );
    return NextResponse.json({ destinations: result.rows });
  } catch (err) {
    console.error("[/api/destinations GET]", err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
