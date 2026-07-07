import Image from "next/image";
import Link from "next/link";

import ScrollReveal from "./ScrollReveal";
import { Category } from "@/types/product";

interface Props {
  categories: Category[];
  productCounts?: Record<string, number>;
}

export default function CategorySection({
  categories,
  productCounts = {},
}: Props) {
  return (
    <section
      id="categories"
      className="bg-background py-16 px-6 scroll-mt-32"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row">

          <div>
            <p className="uppercase tracking-[0.25em] text-sm text-gray-500">
              Shop by Category
            </p>

            <h2 className="mt-4 text-5xl font-serif max-w-3xl">
              Discover furniture for every room.
            </h2>
          </div>

          <Link
            href="/#products"
            className="self-end border-b border-black"
          >
            View Products
          </Link>

        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {categories.map((category, index) => {

            const image = category.image?.[0];

            return (
              <ScrollReveal
                key={category.id}
                delay={index * 120}
              >

                <Link
                  href={`/?category=${category.slug}#products`}
                >
                  <div className="group relative aspect-[4/5] overflow-hidden rounded-xl">

                    {image ? (
                      <Image
                        src={image.url}
                        alt={category.name}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="h-full bg-gray-200" />
                    )}

                    <div className="absolute inset-0 bg-black/25" />

                    <div className="absolute bottom-5 left-5 text-white">

                      <h3 className="text-2xl font-semibold">
                        {category.name}
                      </h3>

                      <p className="text-sm">
                        {productCounts[category.slug] ?? 0} products
                      </p>

                    </div>

                  </div>
                </Link>

              </ScrollReveal>
            );
          })}

        </div>

      </div>
    </section>
  );
}