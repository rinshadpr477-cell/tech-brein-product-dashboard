#  Product Management Dashboard

A responsive Product Management Dashboard built with **Next.js**, **TypeScript**, and **Tailwind CSS**. Users can view, search, filter, sort, and add products, powered by the [Fake Store API](https://fakestoreapi.com/).

Live Demo: https://tech-brein-product-dashboard.vercel.app/

---

##  Features

- **Product Grid** — displays product image, title, category, price, and rating in a responsive card layout
- **Search** — live filtering of products by title
- **Category Filter** — filter by All / Electronics / Jewellery / Men's Clothing / Women's Clothing
- **Sorting** — Price (Low → High / High → Low), Name (A-Z / Z-A)
- **Add Product** — modal form with client-side validation (required fields, error messages) that adds the new product to the UI instantly
- **Responsive Design** — adapts cleanly from mobile to desktop, with a collapsible sidebar on smaller screens
- **Loading & Empty States** — spinner while fetching, friendly message when no products match filters

---

##  Tech Stack

| Layer      | Tech                              |
|------------|------------------------------------|
| Framework  | [Next.js](https://nextjs.org/) (App Router) |
| Language   | TypeScript                         |
| Styling    | Tailwind CSS                       |
| HTTP Client| Axios                              |
| Icons      | react-icons                        |
| API        | [Fake Store API](https://fakestoreapi.com/products) |
| Deployment | Vercel                             |

---

##  Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/rinshadpr477-cell/tech-brein-product-dashboard.git
cd tech-brein-product-dashboard
npm install
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

---

##  Project Structure

product-dashboard/
├── app/
│   ├── page.tsx        # Main dashboard page (sidebar, search, filters, grid, modal)
│   ├── layout.tsx       # Root layout
│   └── globals.css      # Tailwind directives
├── public/               # Static assets
├── package.json
├── tailwind.config.ts
├── tsconfig.json

---

##  API Reference

Products are fetched from the public [Fake Store API](https://fakestoreapi.com/products):
GET https://fakestoreapi.com/products

Each product returned has the shape:

```ts
interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}
```

> Note: Adding a product via the "Add Product" form updates the UI only — it does not persist to the API (Fake Store API doesn't support real writes).

---
<img width="1892" height="1031" alt="image" src="https://github.com/user-attachments/assets/b052892b-5af3-461b-82b1-5071ed142b86" />




<img width="1892" height="1031" alt="image" src="https://github.com/user-attachments/assets/28291c4e-3f18-4197-8249-dd3af93e4ebb" />
