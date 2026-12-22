export const CIRCUITS = [
  {
    slug: "northern",
    name: "Northern Circuit",
    summary: "Serengeti, Ngorongoro, Tarangire, Lake Manyara, and Kilimanjaro.",
  },
  {
    slug: "southern",
    name: "Southern Circuit",
    summary: "Ruaha, Nyerere, Mikumi, and the wild south of Tanzania.",
  },
  {
    slug: "eastern-arc",
    name: "Eastern Arc Circuit",
    summary: "Udzungwa, Uluguru, and the Usambara mountain forests.",
  },
  {
    slug: "southern-highlands",
    name: "Southern Highlands Circuit",
    summary: "Kitulo, Mount Rungwe, and the highlands toward Lake Nyasa.",
  },
  {
    slug: "western",
    name: "Western Circuit",
    summary: "Katavi, Mahale, Gombe, and the Lake Tanganyika shore.",
  },
  {
    slug: "swahili-beaches",
    name: "Swahili Beaches",
    summary: "Zanzibar, Pemba, Mafia, and the Indian Ocean coast.",
  },
] as const;

export type CircuitSlug = (typeof CIRCUITS)[number]["slug"];

export function circuitBySlug(slug: string) {
  return CIRCUITS.find((circuit) => circuit.slug === slug);
}

export function isCircuitSlug(value: string): value is CircuitSlug {
  return CIRCUITS.some((circuit) => circuit.slug === value);
}

const DETAIL_PAGES: { match: string; href: string }[] = [
  { match: "serengeti", href: "/destinations/serengeti" },
  { match: "ngorongoro", href: "/destinations/ngorongoro" },
  { match: "zanzibar", href: "/destinations/zanzibar" },
  { match: "kilimanjaro", href: "/destinations/kilimanjaro" },
  { match: "mikumi", href: "/destinations/mikumi" },
];

export function destinationDetailHref(name: string) {
  const lower = name.toLowerCase();
  return DETAIL_PAGES.find((page) => lower.includes(page.match))?.href ?? null;
}
