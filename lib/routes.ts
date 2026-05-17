export const routes = {
  home: () => "/",
  about: () => "/about",
  team: () => "/team",
  servicesHub: () => "/services",
  service: (slug: string) => `/${slug}`,
  technology: () => "/technology",
  contact: () => "/contact",
  faq: () => "/faq",
} as const;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://fovealeyeclinic.example.com";

export function absoluteUrl(path: string): string {
  if (!path.startsWith("/")) path = `/${path}`;
  return `${SITE_URL}${path}`;
}
