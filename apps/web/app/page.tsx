import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import FeaturesBar from "@/components/FeaturesBar";
import CategorySection from "@/components/CategorySection";
import ProductSection from "@/components/ProductSection";
import ScrollReveal from "@/components/ScrollReveal";
import Editorial from "@/components/Editorial";
import Newsletter from "@/components/Newsletter";

import type { Product, Category } from "@/types/product";

import {
  getProducts,
  getCategories,
  filterProductsByCategory,
} from "@/lib/strapi";

import {
  announcements,
  features,
  stats,
  editorialImage,
  footerColumns,
} from "@/lib/site-data";

interface HomeProps {
  searchParams: Promise<{
    category?: string | string[];
  }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;

  const selectedSlug =
    typeof params.category === "string"
      ? params.category
      : undefined;

  // Fetch data
  let products: Product[] = [];
  let categories: Category[] = [];

  try {
    products = await getProducts();
    categories = await getCategories();
  } catch (error) {
    console.error("Failed to load CMS data:", error);

    return (
      <main className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold">
            CMS Unavailable
          </h1>
          <p className="mt-2 text-gray-600">
            We couldn&apos;t load the product catalog.
            Please try again later.
          </p>
        </div>
      </main>
    );
  }

  // Hero product
  const firstProduct = products.length > 0 ? products[0] : undefined;

  // Count products per category
  const productCounts: Record<string, number> = {};

  products.forEach((product) => {
    const slug = product.category?.slug;

    if (!slug) return;

    productCounts[slug] = (productCounts[slug] ?? 0) + 1;
  });

  // Filter products
  const {
    products: filteredProducts,
    selectedCategoryName,
  } = filterProductsByCategory(
    products,
    categories,
    selectedSlug
  );

  return (
    <>
      <Navbar
        categories={categories}
        announcements={announcements}
        activeCategorySlug={selectedSlug}
      />

      <Hero
        href={
          firstProduct
            ? `/products/${firstProduct.slug}`
            : "/"
        }
        product={firstProduct}
      />

      <FeaturesBar features={features} />

      <CategorySection
        categories={categories}
        productCounts={productCounts}
      />

      <ProductSection
        products={filteredProducts}
        categories={categories}
        selectedCategoryName={selectedCategoryName}
      />

      <ScrollReveal duration={800} offset={32}>
        <Editorial
          stats={stats}
          image={editorialImage}
        />
      </ScrollReveal>

      <ScrollReveal duration={700} offset={24}>
        <Newsletter />
      </ScrollReveal>

      <ScrollReveal duration={700} offset={20}>
        <Footer columns={footerColumns} />
      </ScrollReveal>
    </>
  );
}