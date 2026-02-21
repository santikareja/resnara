import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Heart, ShoppingBag, Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "@/lib/theme-context";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";

const navLinks = [
  { href: "/koleksi", label: "Koleksi" },
  { href: "/tentang", label: "Tentang" },
  { href: "/kontak", label: "Kontak" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const { totalItems: cartCount } = useCart();
  const { totalItems: wishlistCount } = useWishlist();
  const isHome = location === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  const navBg = scrolled || !isHome
    ? "backdrop-blur-2xl border-b"
    : "border-b border-transparent";
  const navBgStyle = scrolled || !isHome
    ? { backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)" }
    : {};

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-[9999] transition-all duration-300 ${navBg}`}
        style={navBgStyle}
        initial={false}
      >
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 flex items-center justify-between h-14 md:h-16">
          <Link href="/" data-testid="link-home">
            <span className="font-heading text-xl md:text-2xl tracking-wider" style={{ color: "var(--text-primary)" }}>
              RESNARA
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} data-testid={`link-${link.label.toLowerCase()}`}>
                <span
                  className="font-heading text-sm tracking-wider relative py-1 transition-colors duration-300 hover:opacity-80"
                  style={{ color: location === link.href ? "var(--accent-gold)" : "var(--text-primary)" }}
                >
                  {link.label}
                  {location === link.href && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-[1px]"
                      style={{ backgroundColor: "var(--accent-gold)" }}
                    />
                  )}
                </span>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <button
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
              className="w-9 h-9 flex items-center justify-center transition-transform duration-300"
              style={{ color: "var(--accent-gold)" }}
              aria-label="Toggle theme"
            >
              <motion.span
                key={isDark ? "moon" : "sun"}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: 180 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="text-lg"
              >
                {isDark ? <Moon size={16} /> : <Sun size={16} />}
              </motion.span>
            </button>

            <Link href="/koleksi" className="hidden md:flex w-9 h-9 items-center justify-center" data-testid="link-search">
              <Search size={18} style={{ color: "var(--text-primary)" }} />
            </Link>

            <Link href="/keranjang" className="relative w-9 h-9 flex items-center justify-center" data-testid="link-wishlist">
              <Heart size={18} style={{ color: "var(--text-primary)" }} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 text-[10px] font-bold flex items-center justify-center rounded-full" style={{ backgroundColor: "var(--accent-gold)", color: "#0A0A0A" }}>
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link href="/keranjang" className="relative w-9 h-9 flex items-center justify-center" data-testid="link-cart">
              <ShoppingBag size={18} style={{ color: "var(--text-primary)" }} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 text-[10px] font-bold flex items-center justify-center rounded-full" style={{ backgroundColor: "var(--accent-gold)", color: "#0A0A0A" }}>
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden w-9 h-9 flex items-center justify-center"
              data-testid="button-mobile-menu"
              style={{ color: "var(--text-primary)" }}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[10000] flex flex-col"
            style={{ backgroundColor: "var(--bg-primary)" }}
          >
            <div className="flex items-center justify-between px-4 h-14">
              <span className="font-heading text-xl tracking-wider" style={{ color: "var(--text-primary)" }}>
                RESNARA
              </span>
              <motion.button
                onClick={() => setMobileMenuOpen(false)}
                whileTap={{ rotate: 90 }}
                className="w-9 h-9 flex items-center justify-center"
                data-testid="button-close-menu"
                style={{ color: "var(--text-primary)" }}
              >
                <X size={20} />
              </motion.button>
            </div>

            <div className="flex-1 flex flex-col justify-center px-8 gap-6">
              {[
                { href: "/", label: "Beranda" },
                ...navLinks,
              ].map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    data-testid={`mobile-link-${link.label.toLowerCase()}`}
                  >
                    <span
                      className="font-heading text-3xl tracking-wide"
                      style={{ color: location === link.href ? "var(--accent-gold)" : "var(--text-primary)" }}
                    >
                      {link.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="px-8 pb-8 flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className="text-lg"
                style={{ color: "var(--accent-gold)" }}
              >
                {isDark ? <Moon size={16} /> : <Sun size={16} />}
              </button>
              <span className="text-xs tracking-widest uppercase" style={{ color: "var(--text-secondary)" }}>
                IG / TikTok / WA
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
