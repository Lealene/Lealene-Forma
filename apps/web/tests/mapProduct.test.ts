import { describe, it, expect } from "vitest";
import { mapProduct, mapCategory } from "@/lib/strapi";

/* -------------------------------------------------------------------------- */
/* mapCategory                                                                 */
/* -------------------------------------------------------------------------- */

describe("mapCategory", () => {
  it("maps a Strapi category to a frontend Category", () => {
    const result = mapCategory({
      id: 1,
      documentId: "cat-1",
      name: "Living Room",
      slug: "living-room",
      image: {
        id: 10,
        documentId: "img-1",
        url: "/uploads/room_abc123.jpg",
        name: "room.jpg",
        width: 800,
        height: 600,
        alternativeText: "Living room",
      },
    });

    expect(result).toEqual({
      id: 1,
      documentId: "cat-1",
      name: "Living Room",
      slug: "living-room",
      image: [
        {
          id: 10,
          documentId: "img-1",
          url: "http://localhost:1337/uploads/room_abc123.jpg",
          name: "room.jpg",
          width: 800,
          height: 600,
          alternativeText: "Living room",
        },
      ],
    });
  });

  it("returns an empty image array when image is null", () => {
    const result = mapCategory({
      id: 2,
      documentId: "cat-2",
      name: "Bedroom",
      slug: "bedroom",
      image: null,
    });

    expect(result.image).toEqual([]);
  });

  it("returns an empty image array when image is undefined", () => {
    const result = mapCategory({
      id: 3,
      documentId: "cat-3",
      name: "Office",
      slug: "office",
    });

    expect(result.image).toEqual([]);
  });

  it("handles a single image object (not wrapped in array)", () => {
    const result = mapCategory({
      id: 4,
      documentId: "cat-4",
      name: "Dining",
      slug: "dining",
      image: {
        id: 20,
        documentId: "img-2",
        url: "/uploads/dining.jpg",
        name: "dining.jpg",
      },
    });

    expect(result.image).toHaveLength(1);
    expect(result.image?.[0].url).toBe(
      "http://localhost:1337/uploads/dining.jpg"
    );
  });
});

/* -------------------------------------------------------------------------- */
/* mapProduct                                                                 */
/* -------------------------------------------------------------------------- */

describe("mapProduct", () => {
  it("maps a full Strapi product to a frontend Product", () => {
    const result = mapProduct({
      id: 1,
      documentId: "prod-1",
      title: "Oslo Sofa",
      slug: "oslo-sofa",
      price: 1200,
      description: "A comfortable sofa.",
      image: {
        id: 50,
        documentId: "img-50",
        url: "/uploads/oslo.jpg",
        name: "oslo.jpg",
        width: 1200,
        height: 800,
        alternativeText: "Oslo Sofa",
      },
      category: {
        id: 1,
        documentId: "cat-1",
        name: "Living Room",
        slug: "living-room",
      },
      stock: 10,
      featured: true,
    });

    expect(result).toEqual({
      id: 1,
      documentId: "prod-1",
      title: "Oslo Sofa",
      slug: "oslo-sofa",
      price: 1200,
      description: "A comfortable sofa.",
      image: [
        {
          id: 50,
          documentId: "img-50",
          url: "http://localhost:1337/uploads/oslo.jpg",
          name: "oslo.jpg",
          width: 1200,
          height: 800,
          alternativeText: "Oslo Sofa",
        },
      ],
      stock: 10,
      featured: true,
      category: {
        id: 1,
        documentId: "cat-1",
        name: "Living Room",
        slug: "living-room",
        image: [],
      },
    });
  });

  it("converts string price to a number", () => {
    const result = mapProduct({
      id: 2,
      documentId: "prod-2",
      title: "Bergen Chair",
      slug: "bergen-chair",
      price: 899,
      image: null,
      stock: 5,
      featured: false,
    });

    expect(result.price).toBe(899);
    expect(typeof result.price).toBe("number");
  });

  it("defaults stock to 0 when missing", () => {
    const result = mapProduct({
      id: 3,
      documentId: "prod-3",
      title: "Stavanger Table",
      slug: "stavanger-table",
      price: 450,
      image: null,
    });

    expect(result.stock).toBe(0);
  });

  it("defaults featured to false when missing", () => {
    const result = mapProduct({
      id: 4,
      documentId: "prod-4",
      title: "Tromso Lamp",
      slug: "tromso-lamp",
      price: 120,
      image: null,
    });

    expect(result.featured).toBe(false);
  });

  it("returns undefined category when category is absent", () => {
    const result = mapProduct({
      id: 5,
      documentId: "prod-5",
      title: "Nordic Shelf",
      slug: "nordic-shelf",
      price: 300,
      image: null,
    });

    expect(result.category).toBeUndefined();
  });

  it("normalizes a rich-text description into plain text", () => {
    const result = mapProduct({
      id: 6,
      documentId: "prod-6",
      title: "Fjord Bookshelf",
      slug: "fjord-bookshelf",
      price: 650,
      image: null,
      description: [
        {
          type: "paragraph",
          children: [{ text: "Line one." }],
        },
        {
          type: "paragraph",
          children: [{ text: "Line two." }],
        },
      ],
    });

    expect(result.description).toBe("Line one.\n\nLine two.");
  });

  it("returns an empty string for undefined description", () => {
    const result = mapProduct({
      id: 7,
      documentId: "prod-7",
      title: "Simple Item",
      slug: "simple-item",
      price: 100,
      image: null,
    });

    expect(result.description).toBe("");
  });

  it("handles multiple images as an array", () => {
    const result = mapProduct({
      id: 8,
      documentId: "prod-8",
      title: "Gallery Piece",
      slug: "gallery-piece",
      price: 2000,
      image: [
        {
          id: 100,
          url: "/uploads/a.jpg",
          name: "a.jpg",
        },
        {
          id: 101,
          url: "/uploads/b.jpg",
          name: "b.jpg",
        },
      ],
      stock: 1,
      featured: true,
    });

    expect(result.image).toHaveLength(2);
    expect(result.image[0].url).toBe("http://localhost:1337/uploads/a.jpg");
    expect(result.image[1].url).toBe("http://localhost:1337/uploads/b.jpg");
  });
});
