
import { NextRequest, NextResponse } from "next/server";

const SUPPORTED_CURRENCIES = ["USD", "TZS", "EUR", "CNY"] as const;
type SupportedCurrency = (typeof SUPPORTED_CURRENCIES)[number];

type RateMap = Record<SupportedCurrency, number>;

let cachedRates: { rates: RateMap; updatedAt: string; expires: number } | null = null;

async function loadRates(): Promise<{ rates: RateMap; updatedAt: string }> {
  if (cachedRates && cachedRates.expires > Date.now()) {
    return { rates: cachedRates.rates, updatedAt: cachedRates.updatedAt };
  }

  const response = await fetch("https://open.er-api.com/v6/latest/USD", {
    next: { revalidate: 86400 },
  });

  if (!response.ok) {
    throw new Error("Exchange rate service unavailable");
  }

  const data = await response.json();

  if (data.result !== "success") {
    throw new Error("Could not retrieve exchange rates");
  }

  const rates = {
    USD: 1,
    TZS: data.rates?.TZS,
    EUR: data.rates?.EUR,
    CNY: data.rates?.CNY,
  };

  if (
    !Number.isFinite(rates.TZS) ||
    !Number.isFinite(rates.EUR) ||
    !Number.isFinite(rates.CNY)
  ) {
    throw new Error("Exchange rate unavailable");
  }

  const updatedAt = String(data.time_last_update_utc ?? "");
  cachedRates = {
    rates: rates as RateMap,
    updatedAt,
    expires: Date.now() + 60 * 60 * 1000,
  };

  return { rates: cachedRates.rates, updatedAt };
}

export async function GET() {
  try {
    const { rates, updatedAt } = await loadRates();
    return NextResponse.json({ rates, updatedAt });
  } catch (error) {
    console.error("Currency rates error:", error);
    return NextResponse.json(
      { error: "Currency conversion failed" },
      { status: 503 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const amountUSD = Number(body.amountUSD);
    const currency = String(body.currency);

    if (
      !Number.isFinite(amountUSD) ||
      amountUSD < 0 ||
      amountUSD > 100000000 ||
      !SUPPORTED_CURRENCIES.includes(currency as SupportedCurrency)
    ) {
      return NextResponse.json(
        { error: "Invalid amount or currency" },
        { status: 400 }
      );
    }

    const { rates, updatedAt } = await loadRates();
    const code = currency as SupportedCurrency;

    return NextResponse.json({
      amount: amountUSD * rates[code],
      currency: code,
      updatedAt,
    });
  } catch (error) {
    console.error("Currency conversion error:", error);

    return NextResponse.json(
      { error: "Currency conversion failed" },
      { status: 503 }
    );
  }
}


