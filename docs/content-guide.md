# CMS Content Guide

This guide explains how to manage content in the Forma CMS using Strapi.

---

# Overview

The Forma CMS is used to manage the content displayed on the storefront.

Administrators can:

- Create categories
- Add products
- Upload product images
- Edit existing content
- Publish or unpublish content

---

# Content Types

The CMS currently contains the following content types:

- Category
- Product

---

# Category

Categories organize products into groups.

## Required Fields

| Field | Description |
|---------|-------------|
| Name | Category name |
| Slug | Unique URL-friendly identifier |
| Image | Category image |

## Creating a Category

1. Open the Strapi Admin Panel.
2. Select **Content Manager**.
3. Choose **Category**.
4. Click **Create New Entry**.
5. Complete all required fields.
6. Save the entry.
7. Publish the category.

---

# Product

Products represent furniture items displayed in the storefront.

## Required Fields

| Field | Description |
|---------|-------------|
| Title | Product name |
| Slug | Unique product URL |
| Description | Product description |
| Price | Product price |
| Category | Product category |
| Image | Product image |

## Creating a Product

1. Open **Content Manager**.
2. Select **Product**.
3. Click **Create New Entry**.
4. Enter the required information.
5. Upload one or more product images.
6. Select a category.
7. Save the entry.
8. Publish the product.

---

# Image Upload

Images should meet the following recommendations:

- Use high-quality images.
- Keep image sizes optimized for web performance.
- Maintain a consistent aspect ratio.
- Use descriptive filenames.

Example:

```
oak-dining-table.jpg
```

instead of

```
IMG_12345.jpg
```

---

# Publishing Workflow

Content follows this workflow:

Draft

↓

Review

↓

Publish

Only published content is visible in the Next.js storefront.

---

# Best Practices

- Use clear and descriptive product names.
- Write concise product descriptions.
- Keep prices accurate.
- Upload high-quality images.
- Ensure every product belongs to a category.
- Publish only reviewed content.

---

# Troubleshooting

## Product is not visible

Check:

- The product has been published.
- A category has been assigned.
- The image has been uploaded.
- The frontend is connected to the CMS.

---

## Images are missing

Verify:

- The upload completed successfully.
- The media library contains the image.
- The image is attached to the product.

---

# Summary

Before publishing new content, verify the following:

- Category created
- Product information completed
- Images uploaded
- Category assigned
- Product published