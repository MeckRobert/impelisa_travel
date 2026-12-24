
import { NextRequest, NextResponse } from "next/server";
import pool from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message = body.message;

    if (
      typeof message !== "string" ||
      message.trim().length < 2 ||
      message.length > 500
    ) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid message." },
        { status: 400 }
      );
    }

    const searchTerm = `%${message.trim()}%`;

    const [destinationsResult, packagesResult] = await Promise.all([
      pool.query(
        `SELECT id, name, country, description, circuit
         FROM destinations
         WHERE status = 'active'
         AND (
           name ILIKE $1
           OR description ILIKE $1
           OR country ILIKE $1
           OR circuit ILIKE $1
         )
         ORDER BY name ASC
         LIMIT 5`,
        [searchTerm]
      ),

      pool.query(
        `SELECT id, name, duration_days, price_per_person, description
         FROM safari_packages
         WHERE status = 'active'
         AND (
           name ILIKE $1
           OR description ILIKE $1
         )
         ORDER BY name ASC
         LIMIT 5`,
        [searchTerm]
      ),
    ]);

    return NextResponse.json(
      {
        success: true,
        query: message.trim(),
        destinations: destinationsResult.rows,
        packages: packagesResult.rows,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("[CHAT SEARCH API]", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to search tourism information.",
      },
      { status: 500 }
    );
  }
}
