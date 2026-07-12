"use client";

import Image from "next/image";
import { MouseEvent, useState } from "react";
import { Product } from "@/types/product";
import { useCart } from "./CartContext";
import { usePreview } from "./PreviewContext";

interface ProductCardProps {
  product: Product;
  collection?: Product[];
}

export default function ProductCard({
  product,
  collection,
}: ProductCardProps) {
  const { addItem } = useCart();
  const { open } = usePreview();

  const [added, setAdded] = useState(false);

  const image = product.image[0];

  function handleAdd(e: MouseEvent<HTMLButtonElement>) {
    e.stopPropagation();

    addItem(product);

    setAdded(true);

    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="group overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-lg">

      <div
        onClick={() => open(product, collection)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            open(product, collection);
          }
        }}
        role="button"
        tabIndex={0}
        className="relative aspect-[4/3] cursor-pointer overflow-hidden bg-gray-100"
      >
        {image ? (
          <Image
            src={image.url}
            alt={image.alternativeText || product.title}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-400">
            No Image
          </div>
        )}

        <button
          onClick={handleAdd}
          aria-label={`Add ${product.title} to cart`}
          className={`absolute bottom-0 left-0 right-0 py-3 font-medium transition
          ${
            added
              ? "bg-green-600 text-white"
              : "bg-black text-white"
          }`}
        >
          {added ? "Added ✓" : "Add to Cart"}
        </button>
      </div>

      <div className="space-y-2 p-5">

        <p className="text-sm text-gray-500">
          {product.category?.name}
        </p>

        <h2 className="text-xl font-semibold">
          {product.title}
        </h2>

        <p className="font-bold text-lg">
          ${product.price.toLocaleString()}
        </p>

      </div>

    </div>
  );
}