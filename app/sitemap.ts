import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

const PAGES = ["", "/products", "/industrial-solutions", "/kangen-water", "/about", "/clients", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_URL) return [];
  return [...PAGES, ...PRODUCTS.map((product) => `/products/${product.id}`)].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
