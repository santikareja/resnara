import { Link, useLocation } from "wouter";
import { Home, Search, Heart, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/koleksi", label: "Koleksi", icon: Search },
  { href: "/tentang", label: "Tentang", icon: Heart },
  { href: "/keranjang", label: "Keranjang", icon: ShoppingBag },
];

export function MobileBottomNav() {
  const [location] = useLocation();
  const { totalItems } = useCart();

  return (
    <div
      className="md:hidden fixed bottom-0 left-0 right-0 z-[9998] border-t flex items-center justify-around h-14"
      style={{
        backgroundColor: "var(--bg-elevated)",
        borderColor: "var(--border-color)",
      }}
    >
      {items.map((item) => {
        const isActive = location === item.href;
        return (
          <Link key={item.label} href={item.href} data-testid={`bottom-nav-${item.label.toLowerCase()}`}>
            <div className="flex flex-col items-center gap-0.5 relative">
              <item.icon
                size={20}
                style={{ color: isActive ? "var(--accent-gold)" : "var(--text-secondary)" }}
              />
              <span
                className="text-[10px] font-body"
                style={{ color: isActive ? "var(--accent-gold)" : "var(--text-secondary)" }}
              >
                {item.label}
              </span>
              {item.label === "Keranjang" && totalItems > 0 && (
                <span
                  className="absolute -top-1 -right-2 w-4 h-4 text-[9px] font-bold flex items-center justify-center rounded-full"
                  style={{ backgroundColor: "var(--accent-gold)", color: "#0A0A0A" }}
                >
                  {totalItems}
                </span>
              )}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
