const DEFAULT_SITE_URL = "https://www.ramosglamour.com";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || DEFAULT_SITE_URL
).replace(/\/+$/, "");

export const PRODUCTION_HOSTNAMES = new Set([
  "www.ramosglamour.com",
  "ramosglamour.com",
]);

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function absoluteUrl(path: string = "/"): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalizedPath === "/" ? "" : normalizedPath}`;
}

export function isUuid(value: string): boolean {
  return UUID_REGEX.test(value.trim());
}

export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

export function getProductPath(product: {
  id: string;
  slug?: string | null;
}): string {
  return `/produtos/${product.slug?.trim() || product.id}`;
}

export function inferBrandFromProductName(name: string): string {
  const lower = name.toLowerCase();
  const knownBrands: [string, string][] = [
    ["jean paul gaultier", "Jean Paul Gaultier"],
    ["lancôme", "Lancôme"],
    ["lancome", "Lancôme"],
    ["zara", "Zara"],
    ["beira rio", "Beira Rio"],
    ["tuno", "Tuno"],
    ["dior", "Dior"],
    ["chanel", "Chanel"],
    ["gucci", "Gucci"],
    ["prada", "Prada"],
    ["ysl", "Yves Saint Laurent"],
    ["mango", "Mango"],
    ["parfois", "Parfois"],
  ];

  for (const [needle, brand] of knownBrands) {
    if (lower.includes(needle)) {
      return brand;
    }
  }

  return "Ramos Glamour";
}

export function getWhatsAppNumber(): string | null {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
  return raw && raw.length >= 9 ? raw : null;
}

export function formatAngolaPhone(rawDigits: string): string {
  const digits = rawDigits.replace(/\D/g, "");
  if (digits.startsWith("244") && digits.length === 12) {
    return `+244 ${digits.slice(3, 6)} ${digits.slice(6, 9)} ${digits.slice(9, 12)}`;
  }
  return `+${digits}`;
}

export function getSocialLinks(): { label: string; href: string }[] {
  const links: { label: string; href: string }[] = [];
  const instagram = process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim();
  const facebook = process.env.NEXT_PUBLIC_FACEBOOK_URL?.trim();

  if (instagram) links.push({ label: "INSTAGRAM", href: instagram });
  if (facebook) links.push({ label: "FACEBOOK", href: facebook });

  return links;
}
