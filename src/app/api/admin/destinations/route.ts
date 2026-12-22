import { isCircuitSlug } from "@/lib/circuits";
import { saveDestinationImage } from "@/lib/destinationImages";
import { ensureDestinationsSchema } from "@/lib/ensureDestinations";
import pool from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  try {
    await ensureDestinationsSchema();
    const result = await pool.query(
      `SELECT id, name, country, description, image_url, circuit, status, created_at
       FROM destinations ORDER BY id ASC`
    );
    return NextResponse.json({ destinations: result.rows });
  } catch (err) {
    console.error("[/api/admin/destinations GET]", err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDestinationsSchema();
    const form = await req.formData();
    const name = String(form.get("name") ?? "").trim();
    const country = String(form.get("country") ?? "").trim() || "Tanzania";
    const description = String(form.get("description") ?? "").trim();
    const circuit = String(form.get("circuit") ?? "").trim();
    const status = String(form.get("status") ?? "").trim() || "active";
    const image = form.get("image");

    if (!name) return NextResponse.json({ error: "Name is required" }, { status: 400 });
    if (!isCircuitSlug(circuit)) {
      return NextResponse.json({ error: "Select a circuit" }, { status: 400 });
    }
    if (!(image instanceof File) || image.size === 0) {
      return NextResponse.json({ error: "Choose an image from your device" }, { status: 400 });
    }

    const imageUrl = await saveDestinationImage(image);
    const result = await pool.query(
      `INSERT INTO destinations (name, country, description, image_url, circuit, status)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [name, country, description || null, imageUrl, circuit, status]
    );
    return NextResponse.json({ destination: result.rows[0] });
  } catch (err) {
    console.error("[/api/admin/destinations POST]", err);
    const message = err instanceof Error ? err.message : "Failed";
    const clientError = message.startsWith("Choose") || message.startsWith("Image") || message.startsWith("The selected");
    return NextResponse.json({ error: message }, { status: clientError ? 400 : 500 });
  }
}
