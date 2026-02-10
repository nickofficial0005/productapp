Nice — this is clear. Below I made a **high-level, detailed PRD in JERA format** (Jobs — Experience — Requirements — Acceptance) as a Markdown document you can drop into `Requirement.md` (or `PRD.md`).
I also included a **project structure** that mirrors the screenshot you shared and a practical technical appendix: DB model, API endpoints, env variables, recommended packages, and short implementation notes (image uploads, admin login logic, Tailwind dark theme).

---

# ProductAdd — PRD (JERA)

## Project name

**ProductAdd** — simple, open-source product-add admin + public storefront
Tech: **TypeScript, React, TailwindCSS, Node/Express, MongoDB**

---

# JERA

## J — Jobs to be done (What problem this solves)

* **Admin**: Quickly add product entries (name, images, description, metadata) through a clean admin panel and publish them instantly to a catalog.
* **Visitor**: Browse an attractive, dark-themed product catalog with smooth, interactive UI; view product details.
* **Developer / OSS contributor**: Easy-to-understand codebase with minimal friction to run locally (single `.env` for admin credentials), clear folder structure and TypeScript types.

---

## E — Experience (UX / UI / Interaction expectations)

* **Visual style**

  * Dark theme by default with translucent, glassmorphism-style cards and soft shadows.
  * Smooth micro-interactions (hover elevation, subtle scale, skeleton loading).
  * Clean, modern typography and spacing; mobile-first responsive design.
* **Admin flow**

  * Admin visits `/admin` and logs in using credentials defined in `.env` (no signup flow).
  * On successful login, admin sees a dashboard with an “Add Product” CTA.
  * Add Product is a modal or a dedicated page with form fields, client-side validation and image preview before upload.
  * Once submitted, product appears instantly on the public home page without page refresh (websocket or client polling / optimistic UI).
* **Public flow**

  * Home page shows products in a masonry or 3-column grid (responsive), each product card with image, title, short description, and CTA to view details.
  * Product detail shows larger images, full description, metadata.
* **Accessibility & performance**

  * Keyboard navigable forms, alt text for images, meaningful color contrast for readability.
  * Images are optimized on upload (server-side resizing or client-side compress) and served compressed.

---

## R — Requirements

### Functional requirements

1. **Admin authentication**

   * Single admin account defined by env variables `ADMIN_USER` and `ADMIN_PASS`.
   * Login endpoint verifies credentials, returns a short-lived JWT or session cookie.
2. **Add product**

   * Admin can add:

     * `name` (string)
     * `slug` (auto from name or editable)
     * `description` (rich text or markdown)
     * `images` (one or more)
     * `price` (optional)
     * `tags` / `category` (optional)
     * `isFeatured` boolean (optional)
   * Images can be uploaded; server stores them in `/uploads` (or GridFS/S3 for production).
3. **Edit/Delete product**

   * Admin can edit product fields and remove or add images.
   * Admin can delete product (soft delete optional).
4. **Public catalog**

   * GET products endpoint supports pagination and search/filter.
   * Newly added products appear instantly on home page (UI updates).
5. **Storage**

   * MongoDB database `productadd` used to store product documents.
6. **No user registration**

   * No user accounts beyond admin defined in `.env`. Open source.
7. **Config**

   * Environment variables for DB URI, admin creds, JWT secret, server port.

### Non-functional requirements

* **TypeScript** with proper typing for server, client and DB models.
* **TailwindCSS** for styling; dark theme enabled in config.
* **Responsive** design (desktop/tablet/mobile).
* **Secure-ish**: credentials stored in `.env`, server-side password check; use HTTPS in production.
* **Developer DX**: `pnpm` or `npm` scripts to bootstrap, dev and build.
* **Testing**: basic unit/integration tests for API endpoints (recommended).

---

## A — Acceptance Criteria (How we verify)

### Admin login

* Given correct `.env` credentials, admin can log in and a token/cookie is returned.
* Given wrong credentials, server returns 401 and no token.

### Add Product

* Admin fills form and uploads at least one image → server returns 201 and product record includes persisted image URL(s).
* Newly added product is visible in the public catalog within <2s (on the next fetch or via real-time update).

### Edit/Delete

* Admin can update product fields and images; changes are persisted and reflected on public pages.
* Delete removes the product from public catalog (or marks as archived if soft delete).

### Public browsing

* Home page lists products in dark theme cards with images and titles and is responsive.
* Product detail page loads the product and images successfully.

### Edge cases

* File upload limits and validation applied (max image size, allowed types).
* Form client-side validation prevents empty required fields.

---

# Deliverables (mvp)

* `apps/client` — React + TypeScript + Tailwind UI
* `apps/server` — Express + TypeScript + Mongoose + file-upload
* `README.md` with run steps, `.env.example`, schema docs
* Basic unit tests for server endpoints
* `pnpm` workspace config (if using pnpm)

---

# Project structure (as initialized in your screenshot)

```
productadd/
├── apps/
│   ├── client/
│   │   ├── node_modules/
│   │   ├── public/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   ├── pages/                # if using file-based routing (Next) OR routes if Vite+React Router
│   │   │   ├── styles/
│   │   │   ├── App.tsx
│   │   │   └── main.tsx
│   │   ├── .gitignore
│   │   ├── eslint.config.js
│   │   ├── index.html
│   │   ├── package.json
│   │   ├── tsconfig.app.json
│   │   ├── tsconfig.json
│   │   └── vite.config.ts            # or next.config.js if Next.js
│   └── server/
│       ├── node_modules/
│       ├── src/
│       │   ├── controllers/
│       │   ├── models/
│       │   │   └── Product.ts
│       │   ├── routes/
│       │   │   ├── public.ts
│       │   │   └── admin.ts
│       │   ├── utils/
│       │   ├── index.ts
│       │   └── uploads/               # product images (gitignored)
│       ├── .env.local                 # (local dev copy; add to .gitignore)
│       ├── package.json
│       └── tsconfig.json
├── node_modules/
├── package.json                       # workspace root
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
└── Requirement.md                     # (this PRD)
```

> Note: In your screenshot the client appears Vite-based (index.html present). If you prefer Next.js replace `vite.config.ts` and `index.html` with Next structure.

---

# API design (minimal)

### Auth

* `POST /api/admin/login`

  * body: `{ user: string, pass: string }`
  * checks against `ADMIN_USER` & `ADMIN_PASS` from `.env`
  * returns `{ token }` (JWT signed with `JWT_SECRET`) or 401

### Products (admin)

* `POST /api/admin/products` — create product (multipart/form-data with images)
* `PUT /api/admin/products/:id` — update product
* `DELETE /api/admin/products/:id` — delete product

### Products (public)

* `GET /api/products?page=1&limit=12&search=abc` — paginated list
* `GET /api/products/:slug` — product detail

Authentication middleware should guard admin routes by verifying JWT.

---

# MongoDB product model (example)

```ts
// apps/server/src/models/Product.ts
import { Schema, model, Document } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  slug: string;
  description: string;
  images: string[]; // URLs or file paths
  price?: number;
  tags?: string[];
  isFeatured?: boolean;
  createdAt: Date;
}

const ProductSchema = new Schema<IProduct>({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, default: '' },
  images: { type: [String], default: [] },
  price: { type: Number },
  tags: { type: [String], default: [] },
  isFeatured: { type: Boolean, default: false },
}, { timestamps: true });

export default model<IProduct>('Product', ProductSchema);
```

---

# .env example

```
MONGO_URI=mongodb://localhost:27017
DB_NAME=productadd
ADMIN_USER=admin
ADMIN_PASS=supersecret
JWT_SECRET=reallystrongsecret
PORT=4000
```

> Save local secrets in `.env.local` and keep `.env` out of version control. Add `.env.local` to `.gitignore`.

---

# Recommended packages

### Server

* `express`, `cors`, `mongoose`, `multer` (file upload), `dotenv`, `jsonwebtoken`, `bcrypt` (optional if you want to hash admin pass in env), `helmet`, `morgan`, `express-validator`
* dev: `ts-node-dev`, `typescript`, `@types/*`

### Client

* `react`, `react-dom`, `react-router-dom` (or Next.js routes), `axios`/`fetch`, `tailwindcss`, `clsx`
* dev: `typescript`, `vite` (or next), postcss, autoprefixer

---

# Implementation notes & recommendations

* **Image uploads**: For MVP use multer to save to `/uploads` and serve them statically from server. For production, swap to S3 or other blob storage and store URLs in MongoDB.
* **Admin login**: Simple env-based check is OK for OSS. Use JWT stored in `localStorage` or an HttpOnly cookie; if security matters, prefer cookie + CSRF protection.
* **Instant publish**: Use optimistic UI (client updates list immediately after successful response) or add a small websocket (socket.io) or SSE to push new products to clients.
* **Tailwind dark theme**:

  * Enable dark mode in `tailwind.config.js` with `darkMode: 'class'` or `'media'`.
  * Add a simple theme switcher or default to dark.
* **Image optimization**: On upload, resize to a few sizes (thumbnail, full) using `sharp` (server-side) so homepage uses smaller images.
* **SEO & Open Graph**: Add meta tags for product pages (title, description, og:image).
* **Testing**: Add a few endpoint tests using `supertest` + `jest` or `vitest`.

---

# Quick start (dev)

Assuming pnpm workspace like in your screenshot:

**Root**

```bash
pnpm install
pnpm -w add -D concurrently
```

**Server**

```bash
cd apps/server
pnpm install
pnpm dev # your script using ts-node-dev to start server
```

**Client**

```bash
cd apps/client
pnpm install
pnpm dev # vite or next dev
```

In root `package.json` provide helpful scripts:

```json
"scripts": {
  "dev": "concurrently \"pnpm --filter ./apps/server dev\" \"pnpm --filter ./apps/client dev\"",
  "start": "pnpm --filter ./apps/server start",
  "build": "pnpm --filter ./apps/client build"
}
```

---
