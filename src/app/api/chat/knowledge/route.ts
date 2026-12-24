
import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { ensureDestinationsSchema } from "@/lib/ensureDestinations";

export async function GET() {
  try {
    await ensureDestinationsSchema();

    const [destinationsResult, packagesResult] = await Promise.all([
      pool.query(
        `SELECT
           id,
           name,
           country,
           description,
           circuit
         FROM destinations
         WHERE status = $1
         ORDER BY name ASC
         LIMIT 100`,
        ["active"]
      ),

      pool.query(
        `SELECT
           id,
           name,
           duration_days,
           price_per_person,
           description
         FROM safari_packages
         WHERE status = $1
         ORDER BY name ASC
         LIMIT 100`,
        ["active"]
      ),
    ]);

    return NextResponse.json(
      {
        success: true,
        destinations: destinationsResult.rows,
        packages: packagesResult.rows,
        counts: {
          destinations: destinationsResult.rows.length,
          packages: packagesResult.rows.length,
        },
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("[CHAT KNOWLEDGE API]", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to retrieve tourism information.",
      },
      { status: 500 }
    );
  }
}

