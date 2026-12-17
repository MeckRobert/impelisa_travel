"use client";

import { useLanguage } from "@/context/LanguageContext";

type Props = {
  amountUSD: number;
  className?: string;
};

export default function CurrencyPrice({ amountUSD, className }: Props) {
  const { formatPrice } = useLanguage();

  return <span className={className}>{formatPrice(amountUSD)}</span>;
}
