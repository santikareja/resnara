"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, Heart, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
import { motion, AnimatePresence } from "framer-motion";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/koleksi", label: "Koleksi", icon: Search },
  { href: "/tentang", label: "Tentang", icon: Heart },
  { href: "/keranjang", label: "Keranjang", icon: ShoppingBag },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const wishlist = useWishlist();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show navbar if scrolled past 100px
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Only hide on the home page when at the hero section (top). 
  // On other pages, we can show it by default, or just universally hide at top.
  // The logic below hides it at the very top of ANY page, to be consistent with "scroll to reveal" UX.
  const isVisible = scrolled;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="md:hidden fixed bottom-0 left-0 right-0 z-[9998] glass-strong flex items-center justify-around h-16 pb-safe"
          data-testid="mobile-bottom-nav"
        >
          {items.map((item) => {
            const isActive = pathname === item.href;
            const badgeCount = item.label === "Keranjang" ? totalItems : item.label === "Wishlist" ? wishlist.totalItems : 0;
            return (
              <Link key={item.label} href={item.href} data-testid={`bottom-nav-${item.label.toLowerCase()}`}>
                <div className="flex flex-col items-center gap-0.5 relative cursor-pointer py-2 px-3">
                  <item.icon
                    size={20}
                    strokeWidth={isActive ? 2.5 : 1.5}
                    style={{ color: isActive ? "var(--accent-gold)" : "var(--text-secondary)" }}
                  />
                  <span
                    className="text-[10px] font-body tracking-wide"
                    style={{ color: isActive ? "var(--accent-gold)" : "var(--text-secondary)" }}
                  >
                    {item.label}
                  </span>
                  {badgeCount > 0 && (
                    <span
                      className="absolute -top-0.5 right-0 w-4 h-4 text-[9px] font-bold flex items-center justify-center rounded-full"
                      style={{ backgroundColor: "var(--accent-gold)", color: "#0A0A0A" }}
                    >
                      {badgeCount}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
