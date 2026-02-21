# RESNARA - Premium Muslim Fashion E-commerce

## Overview
RESNARA is a premium, photo-first Muslim fashion e-commerce website selling high-end syar'i abayas. The brand targets young women beginning their hijrah journey and young mothers committed to modest wear.

## Tech Stack
- **Frontend**: React 18 + TypeScript + Wouter (routing) + Framer Motion (animations) + TailwindCSS
- **Backend**: Express.js (minimal API for contact form and product data)
- **Styling**: Custom CSS variables with dark/light theme support, Google Fonts (Cormorant, Montserrat), Glassmorphism/Liquid Glass design
- **State Management**: React Context (Cart, Wishlist, Theme, Toast)

## Architecture
- `client/src/pages/` - Page components (Home, Koleksi, ProductDetail, Tentang, Keranjang, Kontak)
- `client/src/components/` - Shared components (Navbar, Footer, ProductImage, Loader, WhatsAppFAB, etc.)
- `client/src/lib/` - Context providers, data, utilities
- `shared/schema.ts` - TypeScript types and Zod schemas
- `server/routes.ts` - API endpoints

## Key Features
- Dark mode default with smooth theme toggle
- Animated SVG loader on first visit (session-based)
- Tilt card effect on product images (mouse-based, disabled on touch)
- Custom pill-shaped toast notification system
- Scroll progress bar
- WhatsApp FAB with expandable actions
- Mobile bottom navigation
- Product filtering and sorting on collection page
- Size guide modal on product detail
- Client-side cart with promo code support

## Design System
- Style: Liquid Glass / Glassmorphism with backdrop-filter blur effects
- Dark mode: #0A0A0A bg, #F5F0E8 text, #CA8A04 gold accent
- Light mode: #FAFAF9 bg, #1C1917 text, #CA8A04 gold accent
- Glass effects: .glass, .glass-strong, .glass-card CSS classes
- Gold effects: .gold-gradient, .gold-text CSS classes
- Border radius: 2px (sharp, luxury)
- Typography: Cormorant (headings, serif), Montserrat (body, sans)
- Font classes: .font-heading, .font-body, .font-quote
- AI-generated product images (12 products + 3 hero images)

## Running
- `npm run dev` starts Express + Vite dev server on port 5000

## Recent Changes
- Feb 21, 2026: Massive UI/UX redesign - Liquid Glass style, Cormorant/Montserrat typography, glassmorphism effects, floating glass navbar, AI-generated product images, redesigned all 6 pages
- Feb 21, 2026: Initial build - complete e-commerce frontend with all pages and animations
