import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import FeaturesBar from "@/components/FeaturesBar";
import CategorySection from "@/components/CategorySection";
import ProductSection from "@/components/ProductSection";
import ScrollReveal from "@/components/ScrollReveal";
import Editorial from "@/components/Editorial";
import Newsletter from "@/components/Newsletter";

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
  const products = await getProducts();
  const categories = await getCategories();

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