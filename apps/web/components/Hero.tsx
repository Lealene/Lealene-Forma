import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";
import ProductPreviewTrigger from "./ProductPreviewTrigger";

interface HeroProps {
  href: string;
  product?: Product;
}

export default function Hero({ href, product }: HeroProps) {
  const imageUrl = product?.image?.[0]?.url;
  const price = Number(product?.price ?? 0);

  return (
    <section className="bg-background py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left Content */}
          <div>

            <div className="animate-hero animate-hero-1 flex items-center gap-4 mb-8">
              <div className="w-8 h-px bg-green-mid" />

              <p className="uppercase tracking-[0.3em] text-xs text-green-mid">
                Spring Collection 2026
              </p>
            </div>

            <h1 className="animate-hero animate-hero-2 text-[clamp(2.75rem,7vw,4.5rem)] leading-[1.05] font-serif text-foreground">
              Furniture made to
              <br />
              be <span className="italic text-green-mid">lived with.</span>
            </h1>

            <p className="animate-hero animate-hero-3 mt-8 max-w-md text-muted leading-8">
              Solid oak, natural wool, and quiet, considered lines.
              Pieces built once, kept for decades, never thrown away.
            </p>

            <div className="animate-hero animate-hero-4 flex flex-col sm:flex-row gap-4 mt-10">

              <Link
                href={href}
                className="btn-press bg-green-deep text-white px-8 py-4 rounded-sm hover:bg-green-hover transition"
              >
                Shop the collection →
              </Link>

              <a
                href="#categories"
                className="btn-press border border-cream-border px-8 py-4 rounded-sm hover:bg-white transition"
              >
                Explore by room
              </a>

            </div>

          </div>

          {/* Right Content */}
          {product && (
            <ProductPreviewTrigger product={product}>

              <div className="relative w-full max-w-2xl mx-auto">

                <div className="animate-hero-img relative w-full aspect-[4/5] rounded-md overflow-hidden shadow-2xl bg-gray-100">

                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt={product.title}
                      fill
                      priority
                      className="object-cover transition-transform duration-500 hover:scale-105"
                      sizes="(max-width:768px) 100vw, (max-width:1024px) 80vw, 50vw"
                    />
                  ) : (
                    <div className="flex items-center justify-center w-full h-full text-gray-400">
                      No image available
                    </div>
                  )}

                </div>

                <div className="absolute left-4 sm:left-6 bottom-4 sm:bottom-6 bg-background/95 backdrop-blur-sm p-5 shadow-xl rounded-md w-52">

                  <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400">
                    Featured
                  </p>

                  <h3 className="mt-2 text-xl sm:text-2xl font-serif text-foreground">
                    {product.title}
                  </h3>

                  <p className="mt-3 text-lg font-semibold text-foreground">
                    ${price.toLocaleString()}
                  </p>

                </div>

              </div>

            </ProductPreviewTrigger>
          )}

        </div>

      </div>
    </section>
  );
}