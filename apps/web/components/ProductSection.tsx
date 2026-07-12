import Link from "next/link";

import ProductCard from "./ProductCard";
import CategoryFilter from "./CategoryFilter";
import ScrollReveal from "./ScrollReveal";

import { Category, Product } from "@/types/product";

interface Props {
  products: Product[];
  categories: Category[];
  selectedCategoryName?: string;
}

export default function ProductSection({
  products,
  categories,
  selectedCategoryName,
}: Props) {
  return (
    <section
      id="products"
      className="bg-background py-16 px-6 scroll-mt-32"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row">

          <div>

            <p className="uppercase tracking-[0.25em] text-sm text-gray-500">
              {selectedCategoryName ?? "Our Collection"}
            </p>

            <h2 className="mt-4 text-5xl font-serif max-w-3xl">

              {selectedCategoryName
                ? `${products.length} Products`
                : "Crafted for modern living."}

            </h2>

          </div>

          <Link
            href="/#products"
            className="self-end border-b border-black"
          >
            View All
          </Link>

        </div>

        <CategoryFilter categories={categories} />

        {products.length === 0 ? (

          <div className="mt-10 rounded-xl border border-dashed border-gray-300 py-16 text-center">

            <h3 className="text-2xl font-semibold">
              No products found
            </h3>

            <p className="mt-2 text-gray-500">
              There are no products available in this category yet.
            </p>

          </div>

        ) : (

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

            {products.map((product, index) => (

              <ScrollReveal
                key={product.id}
                delay={(index % 3) * 100}
              >
                <ProductCard
                  product={product}
                  collection={products}
                />
              </ScrollReveal>

            ))}

          </div>

        )}

      </div>
    </section>
  );
}