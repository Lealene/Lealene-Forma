import { Product, Category, ProductImage } from "@/types/product";

const API_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL ||
  process.env.STRAPI_URL ||
  "http://localhost:1337";

/* -------------------------------------------------------------------------- */
/* Safe Fetch Wrapper (IMPORTANT FIX) */
/* -------------------------------------------------------------------------- */

async function safeFetch(url: string) {
  try {
    const res = await fetch(url, { cache: "no-store" });

    if (!res.ok) {
      console.error("API Error:", res.status, url);
      return null;
    }

    return await res.json();
  } catch (err) {
    console.error("Fetch failed:", url, err);
    return null;
  }
}

/* -------------------------------------------------------------------------- */
/* Types */
/* -------------------------------------------------------------------------- */

interface StrapiImage {
  id: number;
  documentId?: string;
  url: string;
  name: string;
  width?: number;
  height?: number;
  alternativeText?: string;
}

interface StrapiCategory {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  image?: StrapiImage | StrapiImage[] | null;
}

interface RichTextText {
  text: string;
}

interface RichTextBlock {
  type: string;
  children?: RichTextText[];
}

interface StrapiProduct {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  price: number;
  description?: string | RichTextBlock[];
  image?: StrapiImage | StrapiImage[] | null;
  category?: StrapiCategory;
  stock?: number;
  featured?: boolean;
}

/* -------------------------------------------------------------------------- */

function absoluteUrl(url?: string): string {
  if (!url) return "";

  if (url.startsWith("http")) return url;

  return `${API_URL}${url}`;
}

/* -------------------------------------------------------------------------- */

function mapImages(
  images?: StrapiImage | StrapiImage[] | null
): ProductImage[] {
  if (!images) return [];

  const array = Array.isArray(images) ? images : [images];

  return array.map((img) => ({
    id: img.id,
    documentId: img.documentId,
    name: img.name,
    url: absoluteUrl(img.url),
    width: img.width,
    height: img.height,
    alternativeText: img.alternativeText,
  }));
}

/* -------------------------------------------------------------------------- */

function normalizeDescription(
  description?: string | RichTextBlock[]
): string {
  if (!description) return "";

  if (typeof description === "string") return description;

  return description
    .map((block) =>
      block.children?.map((child) => child.text).join("") ?? ""
    )
    .join("\n\n");
}

/* -------------------------------------------------------------------------- */

function mapCategory(category: StrapiCategory): Category {
  return {
    id: category.id,
    documentId: category.documentId,
    name: category.name,
    slug: category.slug,
    image: mapImages(category.image),
  };
}

/* -------------------------------------------------------------------------- */

function mapProduct(product: StrapiProduct): Product {
  return {
    id: product.id,
    documentId: product.documentId,
    title: product.title,
    slug: product.slug,
    price: Number(product.price),
    description: normalizeDescription(product.description),
    image: mapImages(product.image),
    stock: Number(product.stock ?? 0),
    featured: product.featured ?? false,
    category: product.category ? mapCategory(product.category) : undefined,
  };
}

/* -------------------------------------------------------------------------- */
/* PRODUCTS */
/* -------------------------------------------------------------------------- */

export async function getProducts(): Promise<Product[]> {
  const json = await safeFetch(
    `${API_URL}/api/products?populate=*`
  );

  if (!json?.data) return [];

  return json.data.map(mapProduct);
}

/* -------------------------------------------------------------------------- */
/* CATEGORIES */
/* -------------------------------------------------------------------------- */

export async function getCategories(): Promise<Category[]> {
  const json = await safeFetch(
    `${API_URL}/api/categories?populate=*`
  );

  if (!json?.data) return [];

  return json.data.map(mapCategory);
}

/* -------------------------------------------------------------------------- */
/* FILTER */
/* -------------------------------------------------------------------------- */

export interface CategoryFilterResult {
  products: Product[];
  selectedCategoryName?: string;
}

export function filterProductsByCategory(
  products: Product[],
  categories: Category[],
  selectedSlug?: string
): CategoryFilterResult {
  if (!selectedSlug) {
    return { products };
  }

  return {
    products: products.filter(
      (p) => p.category?.slug === selectedSlug
    ),
    selectedCategoryName: categories.find(
      (c) => c.slug === selectedSlug
    )?.name,
  };
}

/* -------------------------------------------------------------------------- */

export async function getProduct(
  slug: string
): Promise<Product | undefined> {
  const json = await safeFetch(
    `${API_URL}/api/products?filters[slug][$eq]=${encodeURIComponent(
      slug
    )}&populate=*`
  );

  if (!json?.data?.length) return undefined;

  return mapProduct(json.data[0]);
}