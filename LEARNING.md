# TechStore - Next.js E-Commerce Learning Project

This is a complete e-commerce application built with Next.js 15 to help you learn the framework.

## 🎯 What You'll Learn

### 1. **App Router** (File-based Routing)
- **Location**: `src/app/` directory
- **How it works**: Each folder in `app/` becomes a route
  - `app/page.tsx` → `/` (Home page)
  - `app/products/page.tsx` → `/products` (Products listing)
  - `app/products/[id]/page.tsx` → `/products/1` (Dynamic product detail)
  - `app/cart/page.tsx` → `/cart` (Cart page)
  - `app/About/page.tsx` → `/About` (About page)

### 2. **Server Components vs Client Components**

#### Server Components (Default)
- **Files**: `app/page.tsx`, `components/Footer.tsx`
- **Characteristics**: 
  - No `'use client'` directive
  - Can't use hooks (useState, useEffect)
  - Great for static content
  - Rendered on the server
  - Better performance

#### Client Components
- **Files**: `context/CartContext.tsx`, `components/Header.tsx`, `components/ProductCard.tsx`
- **Characteristics**:
  - Have `'use client'` at the top
  - Can use React hooks
  - Interactive elements (buttons, forms)
  - Run in the browser

### 3. **Dynamic Routes**
- **File**: `app/products/[id]/page.tsx`
- **Concept**: The `[id]` in the folder name creates a dynamic segment
- **Usage**:
  ```tsx
  const params = useParams();
  const productId = Number(params.id);
  ```

### 4. **Layouts**
- **File**: `app/layout.tsx`
- **Purpose**: Shared UI that wraps all pages
- **Features**:
  - Header and Footer on every page
  - Global state provider (CartProvider)
  - Metadata for SEO

### 5. **State Management with Context API**
- **File**: `context/CartContext.tsx`
- **What it does**:
  - Manages shopping cart across entire app
  - Persists cart to localStorage
  - Provides cart operations (add, remove, update)
- **Usage**:
  ```tsx
  const { cart, addToCart, removeFromCart } = useCart();
  ```

### 6. **TypeScript Types**
- **File**: `src/types/index.ts`
- **Benefits**:
  - Type safety for products and cart items
  - Better IDE autocomplete
  - Catches errors early

### 7. **Image Optimization**
- **Component**: Next.js `<Image>` component
- **Benefits**:
  - Automatic lazy loading
  - Responsive images
  - WebP conversion
- **Usage**:
  ```tsx
  <Image src={product.image} alt={product.name} fill />
  ```

### 8. **Tailwind CSS**
- **Styling**: Utility-first CSS framework
- **Examples**:
  - `className="bg-blue-600 text-white px-4 py-2 rounded-lg"`
  - Responsive: `sm:grid-cols-2 lg:grid-cols-3`

## 📁 Project Structure

```
src/
├── app/                    # App Router pages
│   ├── layout.tsx         # Root layout (wraps all pages)
│   ├── page.tsx           # Home page (/)
│   ├── About/
│   │   └── page.tsx       # About page (/About)
│   ├── products/
│   │   ├── page.tsx       # Products listing (/products)
│   │   └── [id]/
│   │       └── page.tsx   # Product detail (/products/:id)
│   └── cart/
│       └── page.tsx       # Cart page (/cart)
├── components/            # Reusable components
│   ├── Header.tsx        # Navigation header
│   ├── Footer.tsx        # Footer
│   ├── ProductCard.tsx   # Product card component
│   └── Icons.tsx         # SVG icons
├── context/
│   └── CartContext.tsx   # Cart state management
├── data/
│   └── products.ts       # Mock product data
└── types/
    └── index.ts          # TypeScript interfaces
```

## 🚀 Key Features Implemented

### 1. Product Browsing
- Home page with featured products
- Products listing with category filtering
- Product detail pages with images and descriptions

### 2. Shopping Cart
- Add products to cart
- Update quantities
- Remove items
- Persistent cart (localStorage)
- Real-time total calculation
- Cart badge in header

### 3. Navigation
- Header with links to all pages
- Cart icon with item count
- Breadcrumb navigation
- Responsive mobile menu

### 4. UI/UX
- Responsive design (mobile, tablet, desktop)
- Loading states
- Empty states (empty cart)
- Hover effects and transitions
- Product availability status

## 🛠️ How to Run

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   - Navigate to `http://localhost:3000`

## 📚 Next Steps to Learn More

### Add More Features:
1. **Search functionality** - Filter products by name
2. **User authentication** - Login/logout with NextAuth.js
3. **API Routes** - Create `/api/products` endpoint
4. **Database integration** - Connect to MongoDB or PostgreSQL
5. **Checkout flow** - Add payment with Stripe
6. **Product reviews** - Add ratings and comments
7. **Wishlist** - Save favorite products
8. **Order history** - Track past purchases

### Learn More About:
- **Server Actions** - Form handling in Next.js 15
- **Middleware** - Protect routes
- **Data Fetching** - `fetch()` with caching
- **Streaming and Suspense** - Loading UI patterns
- **Metadata API** - SEO optimization
- **Static Site Generation (SSG)** - `generateStaticParams()`
- **Incremental Static Regeneration (ISR)** - Revalidation

## 📖 Helpful Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## 💡 Tips for Learning

1. **Start small**: Understand each component before moving to the next
2. **Console.log**: Use console.log to see how data flows
3. **Break things**: Try changing code to see what happens
4. **Read comments**: I've added comments explaining key concepts
5. **Experiment**: Add your own features and styling
6. **Ask questions**: Don't hesitate to research when confused

## 🎓 Key Takeaways

1. **Next.js App Router** uses file-based routing
2. **Server Components** are default and faster
3. **Client Components** needed for interactivity
4. **Dynamic routes** use `[param]` syntax
5. **Context API** manages global state
6. **TypeScript** provides type safety
7. **Tailwind** makes styling fast and consistent

Happy Learning! 🚀

