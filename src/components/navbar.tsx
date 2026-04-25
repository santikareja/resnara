"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";;
import { motion, AnimatePresence } from "framer-motion";
import { Search, Heart, ShoppingBag, Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "@/lib/theme-context";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";

const navLinks = [
  { href: "/koleksi", label: "Koleksi", testId: "nav-koleksi" },
  { href: "/tentang", label: "Tentang", testId: "nav-tentang" },
  { href: "/kontak", label: "Kontak", testId: "nav-kontak" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const location = pathname;
  const { isDark, toggleTheme } = useTheme();
  const { totalItems: cartCount } = useCart();
  const { totalItems: wishlistCount } = useWishlist();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100, x: "-50%", opacity: 0 }}
        animate={{ y: 0, x: "-50%", opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.1 }}
        className="hidden md:block fixed top-6 left-1/2 -translate-x-1/2 z-[9999] rounded-full h-14 glass-strong transition-all duration-300 shadow-lg"
        style={{
          width: "min(90vw, 800px)",
          background: scrolled
            ? "var(--overlay)"
            : "var(--glass-bg)",
          backdropFilter: scrolled ? "blur(32px)" : "blur(20px)",
          WebkitBackdropFilter: scrolled ? "blur(32px)" : "blur(20px)",
          borderColor: "var(--glass-border)",
        }}
      >
        <div className="flex items-center justify-between h-full px-8">
          <Link href="/" data-testid="nav-logo" className="cursor-pointer">
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="font-heading text-xl tracking-[0.25em] uppercase block"
              style={{ color: "var(--text-primary)" }}
            >
              RESNARA
            </motion.span>
          </Link>

          <div className="flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = location === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  data-testid={link.testId}
                  className="cursor-pointer relative py-1"
                >
                  <span
                    className="font-body text-[11px] uppercase tracking-[0.15em] transition-colors duration-200"
                    style={{
                      color: isActive
                        ? "var(--accent-gold)"
                        : "var(--text-secondary)",
                    }}
                  >
                    {link.label}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-active-underline"
                      className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] rounded-full"
                      style={{ backgroundColor: "var(--accent-gold)" }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={toggleTheme}
              data-testid="theme-toggle"
              className="w-8 h-8 flex items-center justify-center cursor-pointer rounded-full transition-colors duration-200"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDark ? "dark" : "light"}
                  initial={{ scale: 0, rotate: -90, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  exit={{ scale: 0, rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center"
                  style={{ color: "var(--accent-gold)" }}
                >
                  {isDark ? <Moon size={15} /> : <Sun size={15} />}
                </motion.span>
              </AnimatePresence>
            </button>

            <Link
              href="/koleksi"
              data-testid="link-search"
              className="w-8 h-8 flex items-center justify-center cursor-pointer rounded-full transition-colors duration-200"
            >
              <Search size={15} style={{ color: "var(--text-primary)" }} />
            </Link>

            <Link
              href="/koleksi"
              data-testid="link-wishlist"
              className="relative w-9 h-9 flex items-center justify-center cursor-pointer rounded-full transition-all duration-300 hover:bg-black/5 dark:hover:bg-white/10 hover:scale-110"
            >
              <Heart size={16} style={{ color: "var(--text-primary)" }} />
              <AnimatePresence>
                {wishlistCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute top-1 right-0 w-3.5 h-3.5 text-[8px] font-bold flex items-center justify-center rounded-full"
                    style={{
                      backgroundColor: "var(--accent-gold)",
                      color: "#0A0A0A",
                    }}
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            <Link
              href="/keranjang"
              data-testid="link-cart"
              className="relative w-9 h-9 flex items-center justify-center cursor-pointer rounded-full transition-all duration-300 hover:bg-black/5 dark:hover:bg-white/10 hover:scale-110"
            >
              <ShoppingBag size={16} style={{ color: "var(--text-primary)" }} />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute top-1 right-0 w-3.5 h-3.5 text-[8px] font-bold flex items-center justify-center rounded-full"
                    style={{
                      backgroundColor: "var(--accent-gold)",
                      color: "#0A0A0A",
                    }}
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          </div>
        </div>
      </motion.nav>

      <div className="md:hidden fixed top-0 left-0 right-0 z-[9999] h-12 glass-strong transition-all duration-300"
        style={{
          background: scrolled ? "var(--overlay)" : "var(--glass-bg)",
          backdropFilter: scrolled ? "blur(32px)" : "blur(20px)",
          WebkitBackdropFilter: scrolled ? "blur(32px)" : "blur(20px)",
          borderColor: "var(--glass-border)",
        }}
      >
        <div className="flex items-center justify-between h-full px-4">
          <Link href="/" data-testid="nav-logo" className="cursor-pointer">
            <span
              className="font-heading text-lg tracking-[0.2em] uppercase"
              style={{ color: "var(--text-primary)" }}
            >
              RESNARA
            </span>
          </Link>

          <button
            onClick={() => setMobileMenuOpen(true)}
            data-testid="mobile-menu-toggle"
            className="w-9 h-9 flex items-center justify-center cursor-pointer"
            style={{ color: "var(--text-primary)" }}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[10000] flex flex-col glass-strong"
            style={{
              background: "var(--overlay)",
              backdropFilter: "blur(32px)",
              WebkitBackdropFilter: "blur(32px)",
            }}
          >
            <div className="flex items-center justify-between px-4 h-12">
              <span
                className="font-heading text-lg tracking-[0.2em] uppercase"
                style={{ color: "var(--text-primary)" }}
              >
                RESNARA
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                data-testid="mobile-menu-close"
                className="w-9 h-9 flex items-center justify-center cursor-pointer"
                style={{ color: "var(--text-primary)" }}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-center px-8 gap-8">
              {[{ href: "/", label: "Beranda" }, ...navLinks].map(
                (link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07, duration: 0.3 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="cursor-pointer"
                    >
                      <span
                        className="font-heading text-4xl tracking-wide"
                        style={{
                          color:
                            location === link.href
                              ? "var(--accent-gold)"
                              : "var(--text-primary)",
                        }}
                      >
                        {link.label}
                      </span>
                    </Link>
                  </motion.div>
                )
              )}
            </div>

            <div className="px-8 pb-10 flex items-center justify-between">
              <span
                className="font-body text-xs tracking-[0.15em] uppercase"
                style={{ color: "var(--text-secondary)" }}
              >
                IG / TikTok / WA
              </span>
              <button
                onClick={toggleTheme}
                data-testid="theme-toggle"
                className="w-9 h-9 flex items-center justify-center cursor-pointer"
                aria-label="Toggle theme"
                style={{ color: "var(--accent-gold)" }}
              >
                {isDark ? <Moon size={16} /> : <Sun size={16} />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
