"use client";
import "../index.css";
import { queryClient } from "@/lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@/lib/theme-context";
import { CartProvider } from "@/lib/cart-context";
import { WishlistProvider } from "@/lib/wishlist-context";
import { ToastProvider } from "@/lib/toast-context";
import { Navbar } from "@/components/navbar";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";
import { ScrollProgress } from "@/components/scroll-progress";
import { WhatsAppFAB } from "@/components/whatsapp-fab";
import { Loader } from "@/components/loader";
import { ReactLenis } from "lenis/react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <title>RESNARA | Premium Syar'i Fashion</title>
      </head>
      <body>
        <ReactLenis root options={{ lerp: 0.08, duration: 1.5, smoothWheel: true }}>
          <QueryClientProvider client={queryClient}>
            <ThemeProvider>
              <CartProvider>
                <WishlistProvider>
                  <ToastProvider>
                    <Loader />
                    <ScrollProgress />
                    <Navbar />
                    {children}
                    <MobileBottomNav />
                    <WhatsAppFAB />
                  </ToastProvider>
                </WishlistProvider>
              </CartProvider>
            </ThemeProvider>
          </QueryClientProvider>
        </ReactLenis>
      </body>
    </html>
  );
}
