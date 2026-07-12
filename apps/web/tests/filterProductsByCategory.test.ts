import { describe, it, expect } from "vitest";
import { filterProductsByCategory } from "@/lib/strapi";
import { Product, Category } from "@/types/product";

const categories: Category[] = [
  {
    id: 1,
    documentId: "cat-1",
    name: "Living Room",
    slug: "living-room",
  },
  {
    id: 2,
    documentId: "cat-2",
    name: "Bedroom",
    slug: "bedroom",
  },
];

const products: Product[] = [
  {
    id: 1,
    documentId: "prod-1",
    title: "Sofa",
    slug: "sofa",
    price: 1000,
    description: "",
    image: [],
    stock: 5,
    featured: false,
    category: categories[0],
  },
  {
    id: 2,
    documentId: "prod-2",
    title: "Bed",
    slug: "bed",
    price: 1500,
    description: "",
    image: [],
    stock: 3,
    featured: true,
    category: categories[1],
  },
];

describe("filterProductsByCategory", () => {
  it("returns all products when no category is selected", () => {
    const result = filterProductsByCategory(
      products,
      categories
    );

    expect(result.products).toHaveLength(2);
    expect(result.selectedCategoryName).toBeUndefined();
  });

  it("filters products by category slug", () => {
    const result = filterProductsByCategory(
      products,
      categories,
      "living-room"
    );

    expect(result.products).toHaveLength(1);
    expect(result.products[0].title).toBe("Sofa");
    expect(result.selectedCategoryName).toBe("Living Room");
  });

  it("returns an empty array for an unknown category", () => {
    const result = filterProductsByCategory(
      products,
      categories,
      "office"
    );

    expect(result.products).toHaveLength(0);
    expect(result.selectedCategoryName).toBeUndefined();
  });
});