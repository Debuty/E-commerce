# 🚀 Practice Tasks - Improve Your Skills & The App

This file contains practical tasks to help you improve your coding skills while enhancing the TechStore app. Tasks are organized by difficulty level.

## 📊 Overview: 55 Comprehensive Tasks

This guide will take you from beginner to **Next.js framework expert** and give you a **production-ready, commercial-grade e-commerce platform**.

### Task Categories:
- **Tasks 1-5** (Easy): React/Next.js fundamentals
- **Tasks 6-12** (Medium): Advanced React patterns & features
- **Tasks 13-18** (Hard): Database, authentication, APIs
- **Tasks 19-25** (Advanced): Payments, PWA, server actions
- **Tasks 26-40** (Production): Email, GDPR, security, customer features
- **Tasks 41-55** (Next.js Mastery): Deep framework knowledge

### Complete Next.js Topics Covered:

**✅ Routing & Navigation:**
- App Router (Task 14)
- Dynamic Routes (Already implemented in starter)
- Parallel Routes (Task 43)
- Intercepting Routes (Task 44)
- Route Groups (Task 45)
- Middleware (Task 42)

**✅ Rendering Strategies:**
- Server Components (Task 41)
- Client Components (Task 41)
- Static Site Generation - SSG (Task 47)
- Server-Side Rendering - SSR (Task 51)
- Incremental Static Regeneration - ISR (Task 46)
- Streaming with Suspense (Task 48)

**✅ Data Fetching:**
- Server-side fetching (Task 41)
- Client-side fetching (Task 14)
- API Routes/Route Handlers (Task 14, 52)
- Server Actions (Task 20)
- Caching strategies (Task 46, 51)
- Revalidation (Task 46)

**✅ Special Files:**
- `layout.tsx` (Already used)
- `page.tsx` (Already used)
- `loading.tsx` (Task 48)
- `error.tsx` (Task 49)
- `not-found.tsx` (Task 49)
- `template.tsx` (Task 53)
- `middleware.ts` (Task 42)
- `instrumentation.ts` (Task 55)
- `global-error.tsx` (Task 49)

**✅ Optimization:**
- Image Optimization (Task 50)
- Font Optimization (Task 50)
- Route Segment Config (Task 51)
- generateStaticParams (Task 47)
- Metadata & SEO (Task 31, 54)
- Edge Runtime (Task 51)

**✅ Advanced Features:**
- Authentication (Task 16)
- Database Integration (Task 15)
- File Uploads (Task 21)
- Internationalization (Task 24)
- Analytics (Task 23)
- PWA (Task 25)

**✅ Production Features:**
- Payment Processing (Task 19)
- Email Integration (Task 26)
- Error Monitoring (Task 37)
- Security (Task 39)
- GDPR Compliance (Task 40)

---

## 📋 How to Use This Guide

1. **Start with Easy tasks** - Build confidence
2. **Move to Medium tasks** - Learn new concepts
3. **Try Hard tasks** - Challenge yourself
4. **Complete Advanced tasks** - Master Next.js
5. **Add Production features** - Make it commercial-grade
6. **Master the framework** - Become a Next.js expert

✅ Check off tasks as you complete them!

**📝 Progress Tracking:** When you complete a task, let me know and I'll add it to a separate `COMPLETED_TASKS.md` file that tracks all your completed tasks with dates and notes.

---

## 🟢 EASY TASKS (Beginner Friendly)

### Task 1: Add More Products
**Goal**: Practice working with data structures

**What to do:**
1. Open `src/data/products.ts`
2. Add 5 new products with different categories (e.g., "Gaming", "Office", "Audio")
3. Find images on [Unsplash](https://unsplash.com)

**You'll learn:**
- TypeScript interfaces
- Array manipulation
- Data structures

---

### Task 2: Create a "New Arrivals" Badge
**Goal**: Practice conditional rendering

**What to do:**
1. Add `isNew: boolean` to the Product interface in `src/types/index.ts`
2. Update some products in `products.ts` with `isNew: true`
3. In `ProductCard.tsx`, show a "NEW" badge on new products
4. Style the badge with Tailwind (e.g., `bg-red-500 text-white rounded px-2 py-1`)

**You'll learn:**
- Conditional rendering (`{isNew && <Badge />}`)
- Props and interfaces
- Tailwind styling

**Example:**
```tsx
{product.isNew && (
  <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
    NEW
  </span>
)}
```

---

### Task 3: Add Product Count to Page Title
**Goal**: Practice string interpolation

**What to do:**
1. In `src/app/products/page.tsx`, update the heading to show count
2. Change "All Products" to "All Products (10)" dynamically

**You'll learn:**
- Template literals
- Dynamic content
- Array length property

**Hint:** Use `{products.length}`

---

### Task 4: Create a "Back to Top" Button
**Goal**: Practice state and scroll events

**What to do:**
1. Create `src/components/BackToTop.tsx`
2. Show button only when user scrolls down 300px
3. Use `window.scrollTo()` to scroll to top when clicked

**You'll learn:**
- `useState` for visibility
- `useEffect` for scroll listener
- Event handling
- `window` API

---

### Task 5: Add a Sale Price Feature
**Goal**: Practice displaying calculated values

**What to do:**
1. Add `salePrice?: number` to Product interface (optional field)
2. Add sale prices to 3 products
3. In `ProductCard`, show both original and sale price
4. Strike through original price when on sale

**You'll learn:**
- Optional properties (`?`)
- Conditional rendering
- CSS classes (`line-through`)

**Example:**
```tsx
{product.salePrice ? (
  <>
    <span className="line-through text-gray-500">${product.price}</span>
    <span className="text-red-600 font-bold">${product.salePrice}</span>
  </>
) : (
  <span>${product.price}</span>
)}
```

---

## 🟡 MEDIUM TASKS (Intermediate)

### Task 6: Add Search Functionality
**Goal**: Learn filtering and state management

**What to do:**
1. In `app/products/page.tsx`, add a search input
2. Create `searchQuery` state with `useState`
3. Filter products by name/description as user types
4. Show "No results" message when nothing matches

**You'll learn:**
- Controlled inputs
- Array `filter()` method
- String `includes()` or `toLowerCase()`
- Complex state logic

**Hint:**
```tsx
const [searchQuery, setSearchQuery] = useState('');
const filtered = products.filter(p => 
  p.name.toLowerCase().includes(searchQuery.toLowerCase())
);
```

---

### Task 7: Add Sorting Options
**Goal**: Learn array sorting

**What to do:**
1. Add a dropdown: "Sort by: Price (Low to High), Price (High to Low), Name (A-Z)"
2. Create `sortOption` state
3. Sort the filtered products based on selection

**You'll learn:**
- Array `sort()` method
- Select inputs
- Multiple state variables

**Hint:**
```tsx
const sorted = [...filteredProducts].sort((a, b) => {
  if (sortOption === 'price-low') return a.price - b.price;
  if (sortOption === 'price-high') return b.price - a.price;
  // ... more options
});
```

---

### Task 8: Create a Loading Skeleton
**Goal**: Practice loading states

**What to do:**
1. Create `components/ProductSkeleton.tsx` with gray animated boxes
2. Show 6 skeletons while products "load"
3. Use `setTimeout` to simulate loading for 2 seconds

**You'll learn:**
- Loading states
- Skeleton UI pattern
- CSS animations (`animate-pulse`)

---

### Task 9: Add Product Reviews/Ratings
**Goal**: Practice nested data structures

**What to do:**
1. Add `rating: number` (1-5) to Product interface
2. Add `reviewCount: number` to products
3. Display stars (⭐) on ProductCard
4. Show average rating and review count

**You'll learn:**
- Rendering arrays (`.map()`)
- Conditional rendering
- Array methods

**Example:**
```tsx
{Array.from({ length: 5 }).map((_, i) => (
  <span key={i}>{i < product.rating ? '⭐' : '☆'}</span>
))}
```

---

### Task 10: Add "Add to Wishlist" Feature
**Goal**: Practice multiple contexts

**What to do:**
1. Create `context/WishlistContext.tsx` (similar to CartContext)
2. Add heart icon button to ProductCard
3. Store wishlist in localStorage
4. Create `/wishlist` page to view saved items

**You'll learn:**
- Creating custom contexts
- Multiple state management
- localStorage persistence
- Icon state changes

---

### Task 11: Add Quantity Selector on Product Detail Page
**Goal**: Practice controlled inputs

**What to do:**
1. In `app/products/[id]/page.tsx`, add quantity input (1-10)
2. Let user choose quantity before adding to cart
3. Update `addToCart` to accept quantity parameter

**You'll learn:**
- Controlled number inputs
- Function parameters
- Input validation

---

### Task 12: Create a Checkout Summary Modal
**Goal**: Learn modals and portals

**What to do:**
1. Create `components/CheckoutModal.tsx`
2. Show modal when "Proceed to Checkout" is clicked
3. Display order summary and close button
4. Use `useState` to control visibility

**You'll learn:**
- Modal patterns
- Overlay backgrounds
- Component composition
- Event handling

---

## 🔴 HARD TASKS (Advanced)

### Task 13: Add Product Pagination
**Goal**: Learn pagination logic

**What to do:**
1. Show only 8 products per page
2. Add "Previous" and "Next" buttons
3. Show page numbers (1, 2, 3...)
4. Maintain pagination when filtering/sorting

**You'll learn:**
- Array slicing
- Page calculation
- Complex state
- URL query parameters (optional)

---

### Task 14: Create API Routes
**Goal**: Learn Next.js API routes

**What to do:**
1. Create `app/api/products/route.ts`
2. Return products as JSON
3. Update pages to fetch from API instead of importing
4. Add filtering via query params (`/api/products?category=Electronics`)

**You'll learn:**
- Next.js Route Handlers
- API design
- `fetch()` on server
- Query parameters

**Example:**
```tsx
// app/api/products/route.ts
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  
  let filtered = products;
  if (category) {
    filtered = products.filter(p => p.category === category);
  }
  
  return Response.json(filtered);
}
```

---

### Task 15: Add Database Integration (MongoDB/Supabase)
**Goal**: Learn database operations

**What to do:**
1. Choose a database (MongoDB Atlas or Supabase - both have free tiers)
2. Create products table/collection
3. Update API routes to fetch from database
4. Add admin page to manage products

**You'll learn:**
- Database connections
- CRUD operations
- Environment variables
- Async/await

---

### Task 16: Add User Authentication
**Goal**: Learn auth patterns

**What to do:**
1. Install `next-auth` (NextAuth.js)
2. Add Google/GitHub login
3. Protect cart page (require login)
4. Associate cart with user account

**You'll learn:**
- Authentication flows
- Protected routes
- Session management
- OAuth

---

### Task 17: Add Real-time Stock Updates
**Goal**: Learn WebSockets or polling

**What to do:**
1. Create stock counter that decreases when items are "purchased"
2. Show "Only 3 left!" warnings
3. Update stock in real-time across tabs

**You'll learn:**
- Real-time updates
- `BroadcastChannel` API
- Optimistic updates

---

### Task 18: Add Order History
**Goal**: Learn complex state and persistence

**What to do:**
1. Create "Place Order" functionality
2. Save orders to localStorage (or database)
3. Create `/orders` page showing order history
4. Show order details (items, total, date)

**You'll learn:**
- Complex data structures
- Date formatting
- Order management
- Unique IDs

---

## 🔥 ADVANCED TASKS (Expert Level)

### Task 19: Add Stripe Payment Integration
**Goal**: Learn payment processing

**What to do:**
1. Sign up for Stripe (test mode)
2. Install `@stripe/stripe-js`
3. Create checkout session
4. Handle payment success/failure

**You'll learn:**
- Payment APIs
- Webhooks
- Secure transactions
- Error handling

---

### Task 20: Add Server Actions for Cart
**Goal**: Learn Next.js 15 Server Actions

**What to do:**
1. Move cart operations to server actions
2. Store cart in database instead of localStorage
3. Use `useFormState` for optimistic updates

**You'll learn:**
- Server Actions
- Progressive enhancement
- Optimistic UI
- Form handling

---

### Task 21: Add Image Upload for Admin
**Goal**: Learn file handling

**What to do:**
1. Create admin panel at `/admin`
2. Add form to create new products
3. Allow image upload (use Cloudinary or Vercel Blob)
4. Save product to database

**You'll learn:**
- File uploads
- FormData handling
- Image optimization
- Admin authentication

---

### Task 22: Add Product Recommendations
**Goal**: Learn recommendation algorithms

**What to do:**
1. On product detail page, show "You might also like"
2. Recommend products from same category
3. Exclude current product
4. Show 4 random recommendations

**You'll learn:**
- Algorithm design
- Array methods
- Related data

---

### Task 23: Add Analytics Dashboard
**Goal**: Learn data visualization

**What to do:**
1. Track page views, cart additions, purchases
2. Create `/dashboard` page
3. Show charts (use Chart.js or Recharts)
4. Display metrics: total sales, popular products, conversion rate

**You'll learn:**
- Data tracking
- Chart libraries
- Aggregation
- Dashboard design

---

### Task 24: Add Internationalization (i18n)
**Goal**: Learn multi-language support

**What to do:**
1. Install `next-intl`
2. Add language switcher (English/Spanish)
3. Translate all text
4. Format currency by locale

**You'll learn:**
- i18n patterns
- Language routing
- Translation files
- Locale formatting

---

### Task 25: Add PWA Features
**Goal**: Learn Progressive Web App

**What to do:**
1. Install `next-pwa`
2. Add service worker
3. Enable offline mode
4. Add "Install App" prompt

**You'll learn:**
- Service workers
- Caching strategies
- Offline functionality
- Mobile optimization

---

### Task 26: Add Email Notifications
**Goal**: Learn email integration

**What to do:**
1. Integrate email service (Resend, SendGrid, or Nodemailer)
2. Send order confirmation emails
3. Create HTML email templates
4. Include order details and receipt

**You'll learn:**
- Email APIs
- HTML email design
- Environment variables
- Async email sending

---

### Task 27: Add Coupon/Discount Code System
**Goal**: Learn promotional features

**What to do:**
1. Create coupon types (percentage off, fixed amount)
2. Add coupon input field in cart
3. Validate coupon codes
4. Apply discount to total price
5. Show savings to user

**You'll learn:**
- Discount calculations
- Validation logic
- State management
- User feedback

---

### Task 28: Add Product Variants (Size/Color)
**Goal**: Learn complex product structures

**What to do:**
1. Add `variants` array to Product interface
2. Create variant selector UI (size buttons, color swatches)
3. Update price/stock based on selected variant
4. Add variant info to cart items

**You'll learn:**
- Complex data structures
- Dynamic UI updates
- Inventory per variant
- User selection state

---

### Task 29: Add Advanced Product Filters
**Goal**: Learn multi-filter UI

**What to do:**
1. Add price range slider (min/max)
2. Add rating filter (4+ stars, 3+ stars)
3. Add brand/manufacturer filter
4. Show active filters with clear buttons
5. Show filter count (e.g., "5 filters applied")

**You'll learn:**
- Range inputs
- Multiple filter logic
- Complex state
- Filter UI patterns

---

### Task 30: Add Product Comparison Feature
**Goal**: Learn comparison tables

**What to do:**
1. Add "Compare" checkbox on product cards
2. Create floating comparison bar (max 4 products)
3. Create `/compare` page with side-by-side table
4. Compare price, specs, ratings

**You'll learn:**
- Multi-select UI
- Table layouts
- Sticky elements
- Data comparison

---

### Task 31: Add SEO Optimization
**Goal**: Learn SEO best practices

**What to do:**
1. Add dynamic meta tags for each product
2. Create `sitemap.xml` and `robots.txt`
3. Add structured data (JSON-LD) for products
4. Optimize images with alt text
5. Add Open Graph tags for social sharing

**You'll learn:**
- Next.js Metadata API
- SEO fundamentals
- Structured data
- Social media optimization

---

### Task 32: Add Customer Reviews System
**Goal**: Learn user-generated content

**What to do:**
1. Create review form (rating + text + optional image)
2. Display reviews on product detail page
3. Add helpful/not helpful buttons
4. Sort reviews (most recent, highest rated)
5. Store reviews in database

**You'll learn:**
- Form handling
- User input validation
- Review moderation
- Sorting algorithms

---

### Task 33: Add Shipping Address Management
**Goal**: Learn address handling

**What to do:**
1. Create address form (street, city, state, zip, country)
2. Allow multiple saved addresses
3. Set default shipping address
4. Add address validation
5. Store addresses in user profile

**You'll learn:**
- Form validation
- CRUD for addresses
- Default selection
- Data persistence

---

### Task 34: Add Order Tracking System
**Goal**: Learn status workflows

**What to do:**
1. Add order status (Processing, Shipped, Delivered)
2. Create tracking number field
3. Build order status timeline UI
4. Add status update functionality (admin)
5. Show estimated delivery date

**You'll learn:**
- State machines
- Timeline UI
- Date calculations
- Status workflows

---

### Task 35: Add Newsletter Subscription
**Goal**: Learn email marketing integration

**What to do:**
1. Create newsletter signup form (footer)
2. Integrate with email service (Mailchimp, ConvertKit)
3. Add email validation
4. Show success message
5. Store subscribers in database

**You'll learn:**
- Email list APIs
- Form submission
- Validation
- Privacy compliance

---

### Task 36: Add Social Sharing
**Goal**: Learn social media integration

**What to do:**
1. Add share buttons (Facebook, Twitter, WhatsApp)
2. Pre-fill share text with product name and price
3. Add copy link button
4. Show share count (optional)

**You'll learn:**
- Web Share API
- Social media URLs
- Clipboard API
- Share analytics

---

### Task 37: Add Error Monitoring
**Goal**: Learn production debugging

**What to do:**
1. Integrate error tracking (Sentry, LogRocket)
2. Add custom error boundaries
3. Log user actions before errors
4. Create user-friendly error pages
5. Add retry mechanisms

**You'll learn:**
- Error boundaries
- Logging
- Production monitoring
- Error recovery

---

### Task 38: Add Live Chat Support
**Goal**: Learn real-time communication

**What to do:**
1. Integrate chat widget (Tawk.to, Crisp, or build custom)
2. Add chat button to all pages
3. Store chat history
4. Add offline message form

**You'll learn:**
- Third-party integrations
- Real-time messaging
- Customer support patterns
- WebSocket connections

---

### Task 39: Add Security Features
**Goal**: Learn security best practices

**What to do:**
1. Add rate limiting for API routes
2. Implement CSRF protection
3. Add input sanitization
4. Set up security headers
5. Add password strength requirements

**You'll learn:**
- Security patterns
- Rate limiting
- Input validation
- Security headers

---

### Task 40: Add GDPR Compliance
**Goal**: Learn privacy regulations

**What to do:**
1. Add cookie consent banner
2. Create privacy policy page
3. Add "Download my data" feature
4. Add "Delete my account" feature
5. Create cookie management UI

**You'll learn:**
- Privacy laws
- Cookie management
- Data export
- User data deletion

---

## 🟣 NEXT.JS MASTERY TASKS (Framework Deep Dive)

### Task 41: Master Server vs Client Components
**Goal**: Understand Next.js rendering paradigm

**What to do:**
1. Refactor products page to use Server Components for data fetching
2. Keep filters/search as Client Components
3. Create a mixed component tree (Server wrapping Client)
4. Move async data fetching to Server Components
5. Pass fetched data as props to Client Components

**You'll learn:**
- Server Component benefits
- 'use client' directive
- Component boundaries
- Data fetching patterns
- When to use each type

**Example:**
```tsx
// Server Component (no 'use client')
async function ProductList() {
  const products = await fetchProducts(); // Runs on server
  return <ClientFilters products={products} />;
}
```

---

### Task 42: Implement Middleware
**Goal**: Learn request interception

**What to do:**
1. Create `middleware.ts` in root
2. Add authentication check (redirect to login if not authenticated)
3. Add rate limiting for API routes
4. Add A/B testing (redirect 50% users to variant page)
5. Log request analytics

**You'll learn:**
- Middleware pattern
- Request/Response manipulation
- NextResponse API
- Redirects and rewrites
- Edge runtime

**Example:**
```tsx
export function middleware(request: NextRequest) {
  const isAuthenticated = request.cookies.get('auth');
  if (!isAuthenticated && request.nextUrl.pathname.startsWith('/cart')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
}
```

---

### Task 43: Add Parallel Routes
**Goal**: Learn advanced routing patterns

**What to do:**
1. Create parallel routes for product page: `@details` and `@reviews`
2. Show product details and reviews side-by-side
3. Each can have independent loading states
4. Add independent error handling for each slot

**You'll learn:**
- Parallel Routes (@folder syntax)
- Independent loading states
- Slot-based layouts
- Complex layouts

**File structure:**
```
app/products/[id]/
  @details/page.tsx
  @reviews/page.tsx
  layout.tsx
```

---

### Task 44: Add Intercepting Routes
**Goal**: Learn modal routing patterns

**What to do:**
1. Create intercepting route for product quick view
2. Click product card → opens modal (intercepting route)
3. Share URL → opens full page
4. Use `(..)products/[id]` syntax

**You'll learn:**
- Intercepting Routes
- Modal patterns with routing
- Soft navigation vs hard navigation
- Complex routing patterns

---

### Task 45: Implement Route Groups
**Goal**: Learn URL organization without affecting paths

**What to do:**
1. Create `(shop)` route group for customer pages
2. Create `(admin)` route group for admin pages
3. Each group has its own layout
4. Routes don't include group name in URL

**You'll learn:**
- Route Groups `(folder)` syntax
- Layout organization
- Shared layouts per section
- URL structure control

**Structure:**
```
app/
  (shop)/
    layout.tsx  (customer layout)
    products/page.tsx
  (admin)/
    layout.tsx  (admin layout)
    dashboard/page.tsx
```

---

### Task 46: Add ISR and Revalidation
**Goal**: Master data freshness strategies

**What to do:**
1. Make product pages static with ISR (revalidate every 60 seconds)
2. Add `revalidatePath` on product update
3. Add `revalidateTag` for tagged caching
4. Implement on-demand revalidation from admin

**You'll learn:**
- Incremental Static Regeneration
- `revalidatePath()` function
- `revalidateTag()` function
- Cache management
- Build-time vs runtime rendering

**Example:**
```tsx
export const revalidate = 60; // Revalidate every 60 seconds

// Or in route handler:
revalidatePath('/products');
```

---

### Task 47: Add generateStaticParams
**Goal**: Learn static generation for dynamic routes

**What to do:**
1. Add `generateStaticParams` to product detail pages
2. Pre-generate all product pages at build time
3. Combine with ISR for best performance
4. Add fallback handling for new products

**You'll learn:**
- Static generation for dynamic routes
- `generateStaticParams` function
- Build-time optimization
- Fallback strategies

**Example:**
```tsx
export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({
    id: product.id.toString(),
  }));
}
```

---

### Task 48: Implement Streaming with Suspense
**Goal**: Learn progressive page rendering

**What to do:**
1. Wrap slow components in `<Suspense>`
2. Create separate fallback for each section
3. Stream product details, then reviews, then recommendations
4. Add `loading.tsx` for route-level loading

**You'll learn:**
- React Suspense in Next.js
- Streaming SSR
- Progressive rendering
- `loading.tsx` files
- Parallel data fetching

**Example:**
```tsx
<Suspense fallback={<ProductSkeleton />}>
  <ProductDetails id={id} />
</Suspense>
<Suspense fallback={<ReviewsSkeleton />}>
  <ProductReviews id={id} />
</Suspense>
```

---

### Task 49: Add Complete Error Handling
**Goal**: Master error UI patterns

**What to do:**
1. Create `error.tsx` for products route (catches runtime errors)
2. Create `not-found.tsx` for 404 pages
3. Create `global-error.tsx` for root errors
4. Add error recovery mechanisms (reset button)
5. Create custom error pages per route segment

**You'll learn:**
- `error.tsx` files
- `not-found.tsx` files
- Error boundaries per route
- `notFound()` function
- Error recovery

---

### Task 50: Optimize Images and Fonts
**Goal**: Master Next.js optimization features

**What to do:**
1. Convert all images to use Next.js `<Image>` component
2. Add proper `width`, `height`, `alt` attributes
3. Use `next/font` for font optimization
4. Add custom font with `localFont`
5. Implement blur placeholders for images

**You'll learn:**
- Next.js Image component
- Automatic image optimization
- Font optimization
- `next/font/google`
- `next/font/local`
- Lazy loading images

**Example:**
```tsx
import Image from 'next/image';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

<Image 
  src="/product.jpg"
  alt="Product"
  width={500}
  height={300}
  placeholder="blur"
/>
```

---

### Task 51: Add Route Segment Config
**Goal**: Learn route-level configuration

**What to do:**
1. Add `export const dynamic = 'force-dynamic'` to cart (always SSR)
2. Add `export const runtime = 'edge'` to API routes
3. Configure `fetchCache` for different routes
4. Set `revalidate` at route level

**You'll learn:**
- Route Segment Config options
- `dynamic` export
- `runtime` export (Edge vs Node.js)
- `fetchCache` configuration
- Per-route optimization

**Options:**
```tsx
export const dynamic = 'auto' | 'force-dynamic' | 'error' | 'force-static';
export const runtime = 'nodejs' | 'edge';
export const revalidate = false | 0 | number;
```

---

### Task 52: Master Route Handlers (All Methods)
**Goal**: Learn complete API route patterns

**What to do:**
1. Create RESTful API with all HTTP methods
2. `GET /api/products` - list products
3. `POST /api/products` - create product
4. `PUT /api/products/[id]` - update product
5. `DELETE /api/products/[id]` - delete product
6. `PATCH /api/products/[id]` - partial update

**You'll learn:**
- All HTTP methods in Route Handlers
- Request/Response patterns
- Status codes
- Headers manipulation
- CORS handling

**Example:**
```tsx
export async function GET(request: Request) { }
export async function POST(request: Request) { }
export async function PUT(request: Request) { }
export async function DELETE(request: Request) { }
export async function PATCH(request: Request) { }
```

---

### Task 53: Add Template.tsx Pattern
**Goal**: Learn template vs layout difference

**What to do:**
1. Create `template.tsx` for products route
2. Add animation that triggers on every navigation
3. Compare with `layout.tsx` behavior (doesn't remount)
4. Use template for page transition effects

**You'll learn:**
- `template.tsx` vs `layout.tsx`
- When to use templates
- Animation on route changes
- Component lifecycle differences

---

### Task 54: Implement Dynamic Metadata
**Goal**: Master SEO with dynamic metadata

**What to do:**
1. Add `generateMetadata` function to product pages
2. Generate title, description, keywords per product
3. Add Open Graph images dynamically
4. Add Twitter Card metadata
5. Add JSON-LD structured data

**You'll learn:**
- `generateMetadata` function
- Dynamic SEO optimization
- Open Graph protocol
- Twitter Cards
- Structured data

**Example:**
```tsx
export async function generateMetadata({ params }) {
  const product = await getProduct(params.id);
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      images: [product.image],
    },
  };
}
```

---

### Task 55: Add Instrumentation
**Goal**: Learn app-level initialization

**What to do:**
1. Create `instrumentation.ts` in root
2. Initialize monitoring (Sentry, DataDog)
3. Set up database connection pooling
4. Configure global error handlers
5. Add performance monitoring

**You'll learn:**
- `instrumentation.ts` file
- `register()` function
- Server startup logic
- Global initialization
- Performance monitoring setup

---

## 🎯 BONUS CHALLENGES

### Challenge 1: Performance Optimization
- Add lazy loading for images
- Implement route prefetching
- Add React Suspense boundaries
- Optimize bundle size
- Achieve 90+ Lighthouse score

### Challenge 2: Accessibility (a11y)
- Add keyboard navigation
- Include ARIA labels
- Test with screen reader
- Add skip links
- Ensure color contrast

### Challenge 3: Testing
- Add unit tests (Jest)
- Add component tests (React Testing Library)
- Add E2E tests (Playwright)
- Achieve 80% code coverage

### Challenge 4: DevOps
- Set up CI/CD with GitHub Actions
- Deploy to Vercel/Netlify
- Add environment variables
- Set up staging environment

### Challenge 5: Mobile App Version
- Create React Native version
- Share code with web app
- Add mobile-specific features
- Deploy to App Store/Play Store

### Challenge 6: AI Features
- Add AI product recommendations
- Implement chatbot for customer service
- Add visual search (upload image to find product)
- Generate product descriptions with AI

---

## 📚 Learning Resources

### For Each Task Category:

**Easy Tasks (1-5):**
- [React Docs](https://react.dev)
- [JavaScript Info](https://javascript.info)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)

**Medium Tasks (6-12):**
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Hooks](https://react.dev/reference/react)

**Hard Tasks (13-18):**
- [API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [MongoDB Tutorial](https://www.mongodb.com/docs/drivers/node/current/)
- [Supabase Docs](https://supabase.com/docs)
- [NextAuth.js](https://next-auth.js.org/)

**Advanced Tasks (19-25):**
- [Stripe Docs](https://stripe.com/docs)
- [Next.js Server Actions](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations)
- [PWA Guide](https://web.dev/progressive-web-apps/)

**Production Tasks (26-40):**
- [Resend Email API](https://resend.com/docs)
- [Sentry Docs](https://docs.sentry.io/)
- [GDPR Guide](https://gdpr.eu/)
- [Web Performance](https://web.dev/learn-web-vitals/)

**Next.js Mastery Tasks (41-55):**
- [Server Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
- [Client Components](https://nextjs.org/docs/app/building-your-application/rendering/client-components)
- [Middleware](https://nextjs.org/docs/app/building-your-application/routing/middleware)
- [Parallel Routes](https://nextjs.org/docs/app/building-your-application/routing/parallel-routes)
- [Intercepting Routes](https://nextjs.org/docs/app/building-your-application/routing/intercepting-routes)
- [Route Groups](https://nextjs.org/docs/app/building-your-application/routing/route-groups)
- [Caching & Revalidation](https://nextjs.org/docs/app/building-your-application/caching)
- [Image Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/images)
- [Font Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/fonts)

---

## 🎓 Tips for Success

1. **Start Small**: Don't jump to hard tasks immediately
2. **Read Docs**: Always check official documentation first
3. **Break It Down**: Split large tasks into smaller steps
4. **Test Often**: Test after each small change
5. **Git Commits**: Commit after completing each task
6. **Ask Questions**: Use ChatGPT, Stack Overflow, Discord communities
7. **Review Code**: Look at how others solve similar problems
8. **Refactor**: Come back and improve your old code

---

## 📊 Track Your Progress

Create a checklist:

```
Easy Tasks (1-5):       [ ] [ ] [ ] [ ] [ ] (0/5)
Medium Tasks (6-12):    [ ] [ ] [ ] [ ] [ ] [ ] [ ] (0/7)
Hard Tasks (13-18):     [ ] [ ] [ ] [ ] [ ] [ ] (0/6)
Advanced Tasks (19-25): [ ] [ ] [ ] [ ] [ ] [ ] [ ] (0/7)
Production Tasks (26-40): [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] (0/15)
Next.js Mastery (41-55): [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] (0/15)
Total: 0/55 tasks
```

---

## 🏆 Milestones

- ⭐ **Bronze**: Complete all Easy tasks (Tasks 1-5) - **Basic React/Next.js skills**
- ⭐⭐ **Silver**: Complete Easy + Medium tasks (Tasks 1-12) - **Job-ready skills**
- ⭐⭐⭐ **Gold**: Complete through Hard tasks (Tasks 1-18) - **Professional developer**
- 💎 **Diamond**: Complete through Advanced tasks (Tasks 1-25) - **Senior-level skills**
- 🔥 **Platinum**: Complete through Production tasks (Tasks 1-40) - **Commercial-grade app**
- 🏅 **Master**: Complete ALL including Next.js Mastery (Tasks 1-55) - **Next.js Expert**

---

## 💡 After Completing Tasks

### After Bronze (Tasks 1-5):
- ✅ Solid React/Next.js fundamentals
- ✅ Understanding of state and props
- ✅ Basic UI/UX skills

### After Silver (Tasks 1-12):
- ✅ Intermediate Next.js skills
- ✅ Complex state management
- ✅ Professional UI patterns
- ✅ Ready for junior developer roles

### After Gold (Tasks 1-18):
- ✅ Advanced Next.js features
- ✅ Database integration
- ✅ Authentication patterns
- ✅ API design skills
- ✅ Ready for mid-level positions

### After Diamond (Tasks 1-25):
- ✅ Expert-level Next.js
- ✅ Payment integration
- ✅ Server Actions
- ✅ PWA capabilities
- ✅ Ready for senior roles

### After Platinum (Tasks 1-40):
- ✅ **Production-ready e-commerce platform**
- ✅ Enterprise-level features
- ✅ Security & compliance
- ✅ Email & notifications
- ✅ Advanced filters & search
- ✅ Customer support integration
- ✅ SEO optimized
- ✅ GDPR compliant
- ✅ Portfolio-worthy project
- ✅ **Ready to deploy and sell or use commercially**
- ✅ Confidence to build any web application

### After Master (All 55 Tasks):
- ✅ **Complete Next.js framework mastery**
- ✅ Deep understanding of Server/Client Components
- ✅ Advanced routing patterns (Parallel, Intercepting, Route Groups)
- ✅ Performance optimization expert (ISR, Streaming, Caching)
- ✅ Complete rendering strategies (SSG, SSR, ISR, Streaming)
- ✅ Middleware and Edge runtime knowledge
- ✅ Production monitoring and instrumentation
- ✅ **Can architect and optimize any Next.js application**
- ✅ **Expert-level framework knowledge**
- ✅ **Ready to teach others or work at Vercel**
- ✅ **Qualified for principal/staff engineer roles**

---

## 🚀 What's Next?

1. **Deploy your app** to Vercel (free)
2. **Add to portfolio** with live demo
3. **Build something new** using what you learned
4. **Contribute to open source** Next.js projects
5. **Teach others** what you learned

---

## 🎯 Real-World E-Commerce Readiness

### Core Features (Tasks 1-18):
These are **essential** for any e-commerce site:
- Product catalog with search/filter/sort
- Shopping cart functionality
- Product details and images
- Order history
- User authentication
- Database integration
- Basic UI/UX

### Professional Features (Tasks 19-25):
These make your app **professional-grade**:
- Payment processing (Stripe)
- Admin panel
- Analytics dashboard
- Product recommendations
- Multi-language support
- Offline capabilities (PWA)

### Production-Ready Features (Tasks 26-40):
These make your app **production-ready and commercial-grade**:
- **Marketing**: Email notifications, newsletters, coupons, social sharing
- **Advanced Product Features**: Variants (sizes/colors), comparison, advanced filters
- **Customer Experience**: Reviews system, live chat, order tracking
- **SEO & Discoverability**: SEO optimization, structured data, social sharing
- **Security & Compliance**: GDPR compliance, security features, error monitoring
- **Operations**: Shipping management, address handling

### Next.js Mastery Features (Tasks 41-55):
These make you a **Next.js framework expert**:
- **Rendering Mastery**: Server/Client Components, SSG, SSR, ISR, Streaming
- **Advanced Routing**: Parallel Routes, Intercepting Routes, Route Groups, Middleware
- **Performance**: Caching strategies, revalidation, generateStaticParams
- **Special Files**: error.tsx, loading.tsx, not-found.tsx, template.tsx, instrumentation.ts
- **Optimization**: Image/Font optimization, Route Segment Config, Edge runtime
- **Complete API Patterns**: All HTTP methods, dynamic metadata, SEO mastery

### Summary:
- **Tasks 1-12**: Learning project ✅
- **Tasks 1-18**: Job-ready portfolio project ✅
- **Tasks 1-25**: Impressive startup MVP ✅
- **Tasks 1-40**: **COMMERCIAL-GRADE E-COMMERCE PLATFORM** 🔥
- **Tasks 1-55**: **NEXT.JS FRAMEWORK MASTERY + PRODUCTION APP** 🏆

**With all 40 tasks completed, you'll have:**
- A real business you can launch
- A platform you can sell to clients
- Skills to work at any e-commerce company
- Portfolio that stands out to employers

**With all 55 tasks completed, you'll have EVERYTHING ABOVE PLUS:**
- Complete Next.js framework expertise
- Ability to optimize any Next.js application
- Deep understanding of rendering strategies
- Advanced architectural knowledge
- Qualified for senior/staff/principal engineer positions
- Can mentor other developers
- Framework-level understanding

---

Good luck! Remember: **Every expert was once a beginner.** 💪

Start with Task 1 and work your way up! 🎯

