# ProductAdd - Luxury Watch Store

A modern, full-stack e-commerce application for luxury timepieces, built with the MERN stack (MongoDB, Express, React, Node.js) and TypeScript.

## 🚀 Overview

**ProductAdd** is designed to provide a premium shopping experience for high-end watches. It features a public-facing storefront with a sleek, dark-themed UI and an admin interface for managing the product catalog.

### Key Features

*   **Public Storefront**:
    *   Responsive, dark-themed design with glassmorphism effects.
    *   Product listing with masonry/grid layouts.
    *   Detailed product pages with image galleries and specifications.
    *   **Cart & Wishlist**: Manage items with local state persistence.
    *   **Coupons**: Apply discount codes (Percentage, Fixed Amount, Free Shipping).
    *   **Request Order**: Modal for special inquiries.
*   **Admin Panel**:
    *   Secure login (Environment-variable based authentication).
    *   Add, Edit, and Delete products.
    *   Image uploads (stored locally for MVP).
    *   Real-time updates to the storefront.

## 🛠️ Tech Stack

*   **Frontend**:
    *   **React** (Vite)
    *   **TypeScript**
    *   **Tailwind CSS** (Styling & Design System)
    *   **Lucide React** (Icons)
*   **Backend**:
    *   **Node.js** & **Express**
    *   **TypeScript**
    *   **MongoDB** & **Mongoose** (Database & ODM)
    *   **Multer** (File Uploads)
    *   **JWT** (Authentication)

## 📂 Project Structure

This project is organized as a monorepo:

```text
productapp/
├── apps/
│   ├── client/           # React Frontend Application
│   │   ├── src/
│   │   │   ├── components/  # Reusable UI components
│   │   │   ├── context/     # Global state (Cart, Wishlist)
│   │   │   ├── pages/       # Route components (Home, ProductDetail, etc.)
│   │   │   └── types/       # Shared TypeScript interfaces
│   │   └── vite.config.ts
│   │
│   └── server/           # Express Backend Application
│       ├── src/
│       │   ├── controllers/ # Request handlers
│       │   ├── models/      # Mongoose schemas (Product, Coupon, etc.)
│       │   ├── routes/      # API endpoints
│       │   └── index.ts     # Entry point
│       └── uploads/         # Stored product images
│
├── package.json          # Root configuration
└── README.md             # This file
```

## ⚡ Getting Started

### Prerequisites

*   **Node.js** (v16 or higher)
*   **pnpm** (recommended) or npm
*   **MongoDB**: A running instance (Local or Atlas)

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository_url>
    cd productadd
    ```

2.  Install dependencies (from the root directory):
    ```bash
    pnpm install
    ```

### Configuration

#### Server Setup

1.  Navigate to the server directory:
    ```bash
    cd apps/server
    ```
2.  Create a `.env` file (copy from `.env.example` if available) and add your credentials:
    ```env
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/productadd    # Or your MongoDB Atlas URI
    process.env.CLIENT_URL='http://localhost:5173'      # Adjust if client port differs
    
    # Admin Credentials
    ADMIN_USER=admin
    ADMIN_PASS=securepassword123
    JWT_SECRET=your_jwt_secret_key
    ```

#### Client Setup

No specific `.env` is required for the client by default, as it proxies requests to `http://localhost:5000` or uses the configured API URL.

### Running the Application

You can run both client and server concurrently from the root directory:

```bash
pnpm dev
```

*   **Client**: http://localhost:5173
*   **Server**: http://localhost:5000

## 📖 API Documentation

### Products

*   `GET /api/products`: Fetch all products (supports pagination `?page=1&limit=10`).
*   `GET /api/products/:slug`: Get a single product by slug.

### Admin (Requires Bearer Token)

*   `POST /api/admin/login`: Authenticate as admin. Returns `{ token: string }`.
*   `POST /api/admin/products`: Create a new product (multipart/form-data for images).
*   `PUT /api/admin/products/:id`: Update an existing product.
*   `DELETE /api/admin/products/:id`: Remove a product.

### Coupons

*   `GET /api/coupons`: List active coupons.
*   `POST /api/coupons/validate`: Validate a coupon code for a cart.

## 🤝 Contributing

1.  Fork the repository.
2.  Create a feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

## 📝 License

Distributed under the MIT License.
