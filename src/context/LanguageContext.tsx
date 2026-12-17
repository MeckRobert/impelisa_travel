
"use client";

import {
  dictionaries,
  htmlLang,
  LANG_KEY,
  type Dictionary,
  type Locale,
} from "@/i18n";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Currency = "USD" | "TZS" | "EUR" | "CNY";

type RateMap = Partial<Record<Currency, number>>;

/** Used when live rates have not loaded yet, so prices still follow the selected currency. */
const FALLBACK_RATES: Record<Currency, number> = {
  USD: 1,
  TZS: 2650,
  EUR: 0.92,
  CNY: 7.15,
};

type LanguageContextValue = {
  locale: Locale;
  t: Dictionary;
  setLocale: (locale: Locale) => void;

  currency: Currency;
  setCurrency: (currency: Currency) => void;

  /** Format a USD catalog amount in the currency that follows the active language. */
  formatPrice: (amountUSD: number) => string;
  formatCurrency: (amountUSD: number) => string;
};

export const CURRENCY_KEY = "impelisa-currency";

const DEFAULT_CURRENCY: Record<Locale, Currency> = {
  en: "USD",
  sw: "TZS",
  fr: "EUR",
  zh: "CNY",
};

const PRICE_LOCALE: Record<Locale, string> = {
  en: "en-US",
  sw: "sw-TZ",
  fr: "fr-FR",
  zh: "zh-CN",
};

export function currencyForLocale(locale: Locale): Currency {
  return DEFAULT_CURRENCY[locale];
}

function formatAmount(amount: number, currency: Currency, locale: Locale) {
  return new Intl.NumberFormat(PRICE_LOCALE[locale], {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(amount);
}

const currencyContext = createContext<LanguageContextValue>({
  locale: "en",
  t: dictionaries.en,
  setLocale: () => {},

  currency: "USD",
  setCurrency: () => {},

  formatPrice: (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount),
  formatCurrency: (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount),
});

export function LanguageProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [currency, setCurrencyState] = useState<Currency>("USD");
  const [rates, setRates] = useState<RateMap>({ USD: 1 });

  useEffect(() => {
    try {
      const storedLocale = localStorage.getItem(LANG_KEY) as Locale | null;

      const validLocale =
        storedLocale && storedLocale in dictionaries
          ? storedLocale
          : "en";

      const nextCurrency = DEFAULT_CURRENCY[validLocale];

      setLocaleState(validLocale);
      setCurrencyState(nextCurrency);
      localStorage.setItem(CURRENCY_KEY, nextCurrency);

      document.documentElement.lang = htmlLang(validLocale);
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadRates() {
      try {
        const response = await fetch("/api/currency/convert");
        if (!response.ok) throw new Error("Rates unavailable");
        const data = await response.json();
        if (cancelled || !data.rates) return;
        setRates({ USD: 1, ...data.rates });
      } catch {
        if (!cancelled) setRates({ USD: 1 });
      }
    }

    loadRates();

    return () => {
      cancelled = true;
    };
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    setCurrencyState(DEFAULT_CURRENCY[next]);

    try {
      localStorage.setItem(LANG_KEY, next);
      localStorage.setItem(CURRENCY_KEY, DEFAULT_CURRENCY[next]);
    } catch {
      // Ignore storage errors
    }

    document.documentElement.lang = htmlLang(next);
  }, []);

  const setCurrency = useCallback((next: Currency) => {
    setCurrencyState(next);

    try {
      localStorage.setItem(CURRENCY_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const formatPrice = useCallback(
    (amountUSD: number) => {
      if (!Number.isFinite(amountUSD)) return "—";

      const live = currency === "USD" ? 1 : rates[currency];
      const rate = live ?? FALLBACK_RATES[currency];

      return formatAmount(amountUSD * rate, currency, locale);
    },
    [currency, locale, rates]
  );

  const value = useMemo(
    () => ({
      locale,
      t: dictionaries[locale],
      setLocale,
      currency,
      setCurrency,
      formatPrice,
      formatCurrency: formatPrice,
    }),
    [locale, setLocale, currency, setCurrency, formatPrice]
  );

  return (
    <currencyContext.Provider value={value}>
      {children}
    </currencyContext.Provider>
  );
}

export function useLanguage() {
  return useContext(currencyContext);
}
