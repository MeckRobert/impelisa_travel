import { isCircuitSlug } from "@/lib/circuits";
import { saveDestinationImage } from "@/lib/destinationImages";
import { ensureDestinationsSchema } from "@/lib/ensureDestinations";
import pool from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, ctx: Ctx) {
  const { id } = await ctx.params;
  try {
    await ensureDestinationsSchema();
    const form = await req.formData();
    const name = String(form.get("name") ?? "").trim();
    const country = String(form.get("country") ?? "").trim();
    const description = String(form.get("description") ?? "").trim();
    const circuit = String(form.get("circuit") ?? "").trim();
    const status = String(form.get("status") ?? "").trim();
    const image = form.get("image");

    if (!name) return NextResponse.json({ error: "Name is required" }, { status: 400 });
    if (!isCircuitSlug(circuit)) {
      return NextResponse.json({ error: "Select a circuit" }, { status: 400 });
    }

    let imageUrl: string | null = null;
    if (image instanceof File && image.size > 0) {
      imageUrl = await saveDestinationImage(image);
    }

    const result = await pool.query(
      `UPDATE destinations SET
         name = $1,
         country = $2,
         description = $3,
         image_url = COALESCE($4, image_url),
         circuit = $5,
         status = $6
       WHERE id = $7 RETURNING *`,
      [name, country || "Tanzania", description || null, imageUrl, circuit, status || "active", id]
    );
    if (!result.rows.length) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ destination: result.rows[0] });
  } catch (err) {
    console.error("[/api/admin/destinations PATCH]", err);
    const message = err instanceof Error ? err.message : "Failed";
    const clientError = message.startsWith("Choose") || message.startsWith("Image") || message.startsWith("The selected");
    return NextResponse.json({ error: message }, { status: clientError ? 400 : 500 });
  }
}

export async function DELETE(_req: NextRequest, ctx: Ctx) {
  const { id } = await ctx.params;
  try {
    await ensureDestinationsSchema();
    await pool.query(`DELETE FROM destinations WHERE id = $1`, [id]);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[/api/admin/destinations DELETE]", err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
