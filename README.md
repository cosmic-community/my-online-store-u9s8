# My Online Store

![App Preview](https://imgix.cosmicjs.com/828b93c0-5005-11f1-8004-49554e815733-autopilot-photo-1514228742587-6b1558fcca3d-1778812002038.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern e-commerce storefront built with Next.js 16 and Cosmic CMS, featuring products, categories, variants, and customer reviews.

## Features

- 🛍️ Complete product catalog with detail pages
- 🏷️ Category browsing pages
- 🎨 Product variants with pricing and inventory
- ⭐ Customer review system with star ratings
- 📱 Fully responsive design
- ⚡ Server-side rendering with Next.js 16
- 🎨 Modern UI with Tailwind CSS

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a068407b4bc78a77bbdc6ea&clone_repository=6a068512b4bc78a77bbdc74a)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for an online store with products (including images, pricing, description, and inventory status), product categories, and customer reviews.
>
> User instructions: An e-commerce store with products, categories, variants, and customer reviews"

### Code Generation Prompt

> Build a Next.js application for an online business called "My Online Store". The content is managed in Cosmic CMS with the following object types: categories, products, variants, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: An e-commerce store with products, categories, variants, and customer reviews

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) - React framework with App Router
- [Cosmic](https://www.cosmicjs.com/docs) - Headless CMS
- [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS
- [TypeScript](https://www.typescriptlang.org) - Type safety
- [Cosmic SDK](https://www.cosmicjs.com/docs) - Content API

## Getting Started

### Prerequisites
- Bun installed
- A Cosmic account with bucket configured

### Installation

```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all products with related data
const { objects } = await cosmic.objects
  .find({ type: 'products' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single product
const { object } = await cosmic.objects
  .findOne({ type: 'products', slug })
  .depth(1)
```

## Cosmic CMS Integration

The app uses Cosmic to manage all content:
- **Products** with images, pricing, inventory, and category relationships
- **Categories** for organizing products
- **Variants** linked to parent products
- **Reviews** with ratings linked to products

## Deployment

Deploy to Vercel or Netlify. Set the following environment variables:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`

<!-- README_END -->