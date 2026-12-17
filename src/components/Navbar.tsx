"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTripPlanner } from "@/context/TripPlannerContext";
import { currencyForLocale, useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { LOCALES } from "@/i18n";
import { usePathname } from "next/navigation";

type NavChild = { label: string; href: string };
type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const { openModal } = useTripPlanner();
  const {
  locale,
  t,
  setLocale,
  currency,
} = useLanguage();
  const { theme, setTheme } = useTheme();
  const langRef = useRef<HTMLDivElement>(null);

  const currentLang = LOCALES.find((item) => item.id === locale) ?? LOCALES[1];

  const navItems: NavItem[] = [
    { label: t.nav.home, href: "/" },
    {
      label: t.nav.destinations,
      href: "/destinations",
      children: [
        { label: t.destDetail.serengeti.name, href: "/destinations/serengeti" },
        { label: t.destDetail.ngorongoro.name, href: "/destinations/ngorongoro" },
        { label: t.destDetail.zanzibar.name, href: "/destinations/zanzibar" },
        { label: t.destDetail.kilimanjaro.name, href: "/destinations/kilimanjaro" },
        { label: t.destDetail.mikumi.name, href: "/destinations/mikumi" },
      ],
    },
    {
      label: t.nav.beachSafaris,
      href: "/safari-packages",
      children: [
        { label: t.nav.packages, href: "/safari-packages" },
        { label: t.destDetail.zanzibar.name, href: "/destinations/zanzibar" },
        { label: t.expPage.e6t, href: "/experiences" },
      ],
    },
    {
      label: t.nav.cultureExcursion,
      href: "/experiences",
      children: [
        { label: t.expPage.e3t, href: "/experiences" },
        { label: t.nav.experiences, href: "/experiences" },
      ],
    },
    {
      label: t.nav.hikingTrekking,
      href: "/destinations/kilimanjaro",
      children: [
        { label: t.destDetail.kilimanjaro.name, href: "/destinations/kilimanjaro" },
        { label: t.expPage.e5t, href: "/experiences" },
      ],
    },
  ];
 
  const FLAGS: Record<string, string> = {
    en: "🇬🇧",
    sw: "🇹🇿",
    fr: "🇫🇷",
    zh: "🇨🇳",
  };

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!langRef.current?.contains(event.target as Node)) setLangOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const isActive = (item: NavItem) => {
    if (item.href === "/") return pathname === "/";
    if (pathname === item.href) return true;
    return Boolean(item.children?.some((child) => pathname === child.href));
  };

  return (
    <header className="sticky top-0 z-50 bg-[var(--bg-2)] shadow-sm">
      <div className="lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:grid-rows-[36px_56px]">
        <Link
          href="/"
          className="lg:row-span-2 shrink-0 flex items-center justify-center px-4 sm:px-5 py-2 bg-[var(--bg-2)]"
        >
          <div className="relative w-[150px] sm:w-[180px] h-[64px] sm:h-[80px]">
            <Image
              src="/images/logo.png"
              alt="Impelisa Travel & Tours Ltd"
              fill
              className="object-contain object-left"
              priority
            />
          </div>
        </Link>

        <div className="hidden lg:flex items-center h-9 px-5 gap-6 bg-[var(--bg-2)]">
            <a
              href="tel:+255659500557"
              className="flex items-center gap-2 text-[13px] text-[var(--fg-muted)] hover:text-[var(--gold-dark)]"
            >
              <PhoneIcon />
              +255 659 500 557
            </a>
            <a
              href="mailto:info@impelisa.com"
              className="flex items-center gap-2 text-[13px] text-[var(--fg-muted)] hover:text-[var(--gold-dark)]"
            >
              <MailIcon />
              info@impelisa.com
            </a>

            <div className="ml-auto flex items-center gap-5">
              <Link href="/about" className="text-[13px] text-[var(--fg)] hover:text-[var(--gold-dark)]">
                {t.nav.about}
              </Link>
              <Link href="/blog" className="text-[13px] text-[var(--fg)] hover:text-[var(--gold-dark)]">
                {t.nav.travelTips}
              </Link>

              <div className="flex items-center gap-3 text-[var(--fg)]">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                  <InstagramIcon />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                  <FacebookIcon />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <LinkedInIcon />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
                  <YouTubeIcon />
                </a>
              </div>

              <div className="relative" ref={langRef}>
                <button
                  type="button"
                  onClick={() => setLangOpen((open) => !open)}
                  className="flex items-center gap-1.5 text-[13px] font-medium text-[var(--fg)]"
                  aria-label={t.nav.language}
                >
                  <span className="text-sm leading-none">{FLAGS[locale] ?? "🇬🇧"}</span>
                  {currentLang.short}
                  <span className="text-[11px] font-semibold opacity-80">{currency}</span>
                  <ChevronDown />
                </button>
                {langOpen && (
                  <div className="absolute right-0 mt-2 w-44 rounded-xl border border-[var(--line)] bg-[var(--bg-2)] py-1 shadow-xl z-50">
                    {LOCALES.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setLocale(item.id);
                          setLangOpen(false);
                        }}
                        className={`flex w-full items-center justify-between px-3 py-2 text-sm ${
                          locale === item.id
                            ? "text-[var(--gold)] bg-[var(--gold)]/10"
                            : "text-[var(--fg)] hover:bg-[var(--bg-3)]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="text-xs opacity-60">{currencyForLocale(item.id)}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                className="p-1 text-[var(--fg-muted)] hover:text-[var(--fg)]"
                aria-label={theme === "light" ? t.nav.themeDark : t.nav.themeLight}
              >
                {theme === "light" ? <MoonIcon /> : <SunIcon />}
              </button>
            </div>
          </div>

          <div className="on-media hidden lg:flex items-stretch h-[52px] bg-[var(--gold)] text-white">
            {navItems.map((item) => (
              <div
                key={item.href + item.label}
                className="relative group"
                onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={`h-full px-5 flex items-center gap-1 text-[15px] font-medium whitespace-nowrap transition-colors ${
                    isActive(item) ? "bg-black/15" : "hover:bg-black/10"
                  }`}
                >
                  {item.label}
                  {item.children && <span className="text-sm leading-none"></span>}
                </Link>
                {item.children && openDropdown === item.label && (
                  <div className="absolute left-0 top-full min-w-[230px] bg-[var(--bg-2)] text-[var(--fg)] shadow-xl py-2 z-50 border border-[var(--line)]">
                    {item.children.map((child) => (
                      <Link
                        key={child.href + child.label}
                        href={child.href}
                        className="block px-4 py-2.5 text-sm hover:bg-[var(--gold)]/15 hover:text-[var(--gold-dark)]"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={() => openModal()}
              className="ml-auto h-full px-8 text-[15px] font-medium hover:bg-black/10"
            >
              {t.nav.planATrip}
            </button>
          </div>

          <div className="lg:hidden flex items-center justify-end h-full pr-3 bg-[var(--bg-2)]">
            <button
              type="button"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="flex items-center justify-center w-10 h-10 text-[var(--fg)]"
              aria-label={theme === "light" ? t.nav.themeDark : t.nav.themeLight}
            >
              {theme === "light" ? <MoonIcon /> : <SunIcon />}
            </button>
            <button
              className="flex items-center justify-center w-10 h-10 text-[var(--fg)]"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      

      {menuOpen && (
        <div className="lg:hidden bg-[var(--bg-2)] border-t border-[var(--line)] px-5 py-4">
          <a href="tel:+255659500557" className="block py-2 text-sm text-[var(--fg-muted)]">
            +255 659 500 557
          </a>
          <a href="mailto:info@impelisa.com" className="block py-2 text-sm text-[var(--fg-muted)]">
            info@impelisa.com
          </a>
          {navItems.map((item) => (
            <div key={item.label} className="border-t border-[var(--line)]">
              <Link
                href={item.href}
                className={`block py-3 text-sm font-medium ${
                  isActive(item) ? "text-[var(--gold)]" : "text-[var(--fg)]"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
              {item.children?.map((child) => (
                <Link
                  key={child.href + child.label}
                  href={child.href}
                  className="block py-2 pl-4 text-sm text-[var(--fg-muted)]"
                  onClick={() => setMenuOpen(false)}
                >
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
          <Link href="/about" className="block py-3 text-sm border-t border-[var(--line)] text-[var(--fg)]" onClick={() => setMenuOpen(false)}>
            {t.nav.about}
          </Link>
          <Link href="/blog" className="block py-3 text-sm text-[var(--fg)]" onClick={() => setMenuOpen(false)}>
            {t.nav.travelTips}
          </Link>
          <div className="pt-3">
            <button

            onClick={() => {
                openModal();
                setMenuOpen(false);
              }}
              className="w-full bg-[var(--gold)] text-black font-semibold py-3"
            >
              {t.nav.planATrip}
            </button>
          </div>
          <div className="pt-3 grid grid-cols-2 gap-2">
            {LOCALES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLocale(item.id)}
                className={`py-2 text-xs rounded border ${
                  locale === item.id
                    ? "border-[var(--gold)] text-[var(--gold)]"
                    : "border-[var(--line)] text-[var(--fg-muted)]"
                }`}
              >
                {item.short} · {currencyForLocale(item.id)}
              </button>
            ))}
          </div>
          <p className="pt-2 text-center text-xs text-[var(--fg-muted)]">
            {currency}
          </p>
        </div>
      )}
    </header>
  );
}

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.85 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.77 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.96C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 1.96A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1C5.12 19.56 12 19.56 12 19.56s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-1.96 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
      <polygon fill="#fff" points="9.75,15.02 15.5,11.75 9.75,8.48" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 12h18M3 6h18M3 18h18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
