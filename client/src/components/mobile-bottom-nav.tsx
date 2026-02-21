import { Link, useLocation } from "wouter";
import { Home, Search, Heart, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/koleksi", label: "Koleksi", icon: Search },
  { href: "/tentang", label: "Tentang", icon: Heart },
  { href: "/keranjang", label: "Keranjang", icon: ShoppingBag },
];

export function MobileBottomNav() {
  const [location] = useLocation();
  const { totalItems } = useCart();
  const wishlist = useWishlist();

  return (
    <div
      className="md:hidden fixed bottom-0 left-0 right-0 z-[9998] glass-strong flex items-center justify-around h-16 pb-safe"
      data-testid="mobile-bottom-nav"
    >
      {items.map((item) => {
        const isActive = location === item.href;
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
    </div>
  );
}
