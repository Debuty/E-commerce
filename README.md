# 🛒 TechStore - Next.js E-Commerce Learning Project

A complete, fully-functional e-commerce application built with **Next.js 15**, **TypeScript**, and **Tailwind CSS**. This project is designed to help you learn modern web development by building a real-world application.

![Next.js](https://img.shields.io/badge/Next.js-15.5-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-06B6D4)

---

## ✨ Features

- 🏠 **Home Page** - Hero section with featured products
- 📦 **Products Listing** - Browse all products with category filtering
- 🔍 **Product Details** - Individual product pages with dynamic routing
- 🛒 **Shopping Cart** - Add, remove, and update quantities
- 💾 **Persistent Cart** - Cart saved to localStorage
- 📱 **Responsive Design** - Works on mobile, tablet, and desktop
- 🎨 **Modern UI** - Beautiful design with Tailwind CSS
- ⚡ **Fast Performance** - Server Components and optimized images
- 🔒 **Type Safety** - Full TypeScript support

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun

### Installation

1. **Clone the repository** (or you're already here!)

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

5. **Start exploring!** 🎉

---

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout (Header, Footer, Providers)
│   ├── page.tsx           # Home page
│   ├── About/             # About page
│   ├── products/          # Products pages
│   │   ├── page.tsx       # Products listing
│   │   └── [id]/          # Dynamic product detail pages
│   └── cart/              # Shopping cart page
├── components/            # Reusable React components
│   ├── Header.tsx        # Navigation bar
│   ├── Footer.tsx        # Footer
│   ├── ProductCard.tsx   # Product display card
│   └── Icons.tsx         # SVG icon components
├── context/
│   └── CartContext.tsx   # Global cart state management
├── data/
│   └── products.ts       # Product data (mock database)
└── types/
    └── index.ts          # TypeScript type definitions
```

---

## 🎓 Learning Resources

### 📘 Detailed Explanations
- **[LEARNING.md](./LEARNING.md)** - Comprehensive guide to Next.js concepts used in this project

### 🎯 Practice Tasks
- **[TASKS.md](./TASKS.md)** - 25+ practical tasks to improve your skills
  - ✅ **5 Easy Tasks** - For beginners
  - ✅ **7 Medium Tasks** - For intermediate developers
  - ✅ **6 Hard Tasks** - For advanced learners
  - ✅ **7 Advanced Tasks** - For experts
  
**Start with Task 1 in TASKS.md to begin improving!**

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| **Next.js 15** | React framework with App Router |
| **TypeScript** | Type safety and better DX |
| **Tailwind CSS** | Utility-first styling |
| **React Context** | Global state management |
| **localStorage** | Cart persistence |
| **Next/Image** | Optimized image loading |
| **Next/Font** | Automatic font optimization |

---

## 📚 Key Concepts Covered

### 1. **App Router** (Next.js 15)
- File-based routing
- Server and Client Components
- Dynamic routes with `[id]`
- Layouts and nested routes

### 2. **React Patterns**
- Functional components
- Hooks (useState, useEffect, useContext)
- Custom hooks (useCart)
- Props and TypeScript

### 3. **State Management**
- React Context API
- localStorage persistence
- Global state access

### 4. **TypeScript**
- Interface definitions
- Type safety
- Props typing
- Generic types

### 5. **Styling**
- Tailwind utility classes
- Responsive design
- Flexbox and Grid
- Hover states and transitions

---

## 🎯 What You'll Learn

By studying and extending this project, you'll learn:

✅ How to structure a Next.js application  
✅ Server vs Client Components  
✅ Dynamic routing and navigation  
✅ State management with Context API  
✅ TypeScript in React  
✅ Responsive design with Tailwind  
✅ Image optimization  
✅ Component composition  
✅ localStorage for data persistence  

---

## 📖 Quick Start Guide

### 1. Explore the App
- Browse products on the home page
- Click a product to view details
- Add items to your cart
- View and manage your cart
- Try the category filters

### 2. Study the Code
- Open `LEARNING.md` for concept explanations
- Read code comments in each file
- Understand the folder structure

### 3. Make Changes
- Open `TASKS.md` and start with **Task 1**
- Modify existing features
- Add new functionality
- Experiment and break things!

### 4. Build Your Own Features
- Think of improvements
- Plan your approach
- Implement step by step
- Test thoroughly

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Click "Deploy"

That's it! Your app is live. ✨

### Other Platforms
- **Netlify**: Similar process to Vercel
- **Railway**: Great for full-stack apps
- **AWS Amplify**: Enterprise-grade hosting

---

## 🐛 Troubleshooting

### Images not loading?
- Make sure you've restarted the dev server after configuring `next.config.ts`
- Check that `images.unsplash.com` is in the `remotePatterns`

### Cart not persisting?
- Check browser console for localStorage errors
- Ensure you're not in incognito/private mode

### TypeScript errors?
- Run `npm run build` to see all type errors
- Check that all imports match the file structure

---

## 🤝 Contributing

This is a learning project! Feel free to:
- Fork the repository
- Make improvements
- Share with others learning Next.js
- Submit pull requests

---

## 📝 License

This project is open source and available for educational purposes.

---

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Images from [Unsplash](https://unsplash.com)
- Icons from [Heroicons](https://heroicons.com)

---

## 💬 Questions or Feedback?

If you have questions or suggestions:
1. Check [LEARNING.md](./LEARNING.md) for explanations
2. Try the tasks in [TASKS.md](./TASKS.md)
3. Read the [Next.js Documentation](https://nextjs.org/docs)
4. Search [Stack Overflow](https://stackoverflow.com/questions/tagged/next.js)

---

## 🎉 Next Steps

1. ✅ Complete the setup above
2. 📖 Read [LEARNING.md](./LEARNING.md) to understand the concepts
3. 🎯 Start with **Task 1** in [TASKS.md](./TASKS.md)
4. 🚀 Build your own features
5. 🌐 Deploy to production
6. 💼 Add to your portfolio

**Happy coding! You're on your way to mastering Next.js!** 🚀
