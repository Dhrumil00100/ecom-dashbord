# ShopVault — E-Commerce Dashboard

A fully responsive, authentication-protected e-commerce dashboard built with React, React Router, and Tailwind CSS.

## ✨ Features

- **Authentication** — Register, login with session expiry (5 min), protected routes
- **Dashboard** — Welcome screen, stats, session timer
- **Products** — Infinite scroll, search, category filter, DummyJSON API
- **Cart** — Add/remove/quantity control, subtotals, persist per user
- **Profile** — View and edit name, email, password
- **Dark UI** — Modern dark aesthetic with orange accent color
- **Toast notifications** — For all key actions
- **Fully responsive** — Mobile, tablet, desktop

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## 🔐 Auth Flow

1. Register a new account at `/register`
2. Login at `/login` 
3. Session lasts **5 minutes** then auto-expires
4. All `/dashboard`, `/products`, `/cart`, `/profile` routes are protected

## 📦 Tech Stack

- **React 18** + **Vite**
- **React Router v6**
- **Tailwind CSS v3**
- **react-hot-toast**
- **DummyJSON API** (https://dummyjson.com)
- localStorage for user data + cart persistence

## 🌍 Deploy to Vercel/Netlify

### Vercel
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload /dist folder to Netlify, or connect GitHub repo
```

> **Important for Netlify/Vercel SPA routing:** Add redirect rule:
> - Netlify: `public/_redirects` → `/* /index.html 200`
> - Vercel: `vercel.json` → `{"rewrites": [{"source": "/(.*)", "destination": "/index.html"}]}`

## 📁 Project Structure

```
src/
  components/
    Layout.jsx        # Wraps pages with Navbar
    Navbar.jsx        # Top nav with session timer
    ProductCard.jsx   # Product grid card
    ProtectedRoute.jsx # Auth guard
  context/
    AuthContext.jsx   # Auth state + localStorage
    CartContext.jsx   # Cart state + persistence
  hooks/
    useProducts.js    # Product fetch, categories, session timer
  pages/
    Login.jsx
    Register.jsx
    Dashboard.jsx
    Products.jsx
    Cart.jsx
    Profile.jsx
  App.jsx             # Routes
  main.jsx
  index.css
```
