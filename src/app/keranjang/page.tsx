"use client";

import { useState } from "react";
import Link from "next/link";;
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, X, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useToastCustom } from "@/lib/toast-context";
import { products, formatPrice } from "@/lib/data";
import { Footer } from "@/components/footer";
import { usePageMeta } from "@/lib/use-page-meta";

const PROMO_CODES: Record<string, { label: string; percent: number }> = {
  RESNARA10: { label: "RESNARA10", percent: 10 },
  FIRSTORDER: { label: "FIRSTORDER", percent: 15 },
};

export default function Keranjang() {
  usePageMeta("Keranjang | RESNARA", "Keranjang belanja Anda di RESNARA.");
  const { items, updateQuantity, removeItem, subtotal } = useCart();
  const { showToast } = useToastCustom();
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<{ label: string; percent: number } | null>(null);

  const discount = appliedPromo ? Math.round(subtotal * (appliedPromo.percent / 100)) : 0;
  const total = subtotal - discount;

  const handleRemove = (productId: number, size: string) => {
    removeItem(productId, size);
    showToast({ message: "Dihapus dari keranjang", type: "remove" });
  };

  const handlePromo = () => {
    const code = promoCode.trim().toUpperCase();
    const promo = PROMO_CODES[code];
    if (promo) {
      setAppliedPromo(promo);
      showToast({ message: `Kode promo ${promo.label} berhasil diterapkan! Diskon ${promo.percent}%`, type: "cart" });
    } else {
      showToast({ message: "Kode promo tidak valid", type: "error" });
    }
  };

  if (items.length === 0) {
    return (
      <div className="pt-14 md:pt-16 pb-14 md:pb-0">
        <div className="min-h-[75vh] flex flex-col items-center justify-center px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div
              className="w-28 h-28 mx-auto flex items-center justify-center rounded-full mb-6"
              style={{ backgroundColor: "var(--bg-card)" }}
            >
              <ShoppingBag size={48} strokeWidth={1} style={{ color: "var(--text-secondary)" }} />
            </div>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-heading text-3xl md:text-4xl mb-3"
            style={{ color: "var(--text-primary)" }}
          >
            Keranjang masih kosong
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-body text-sm mb-10 max-w-sm"
            style={{ color: "var(--text-secondary)" }}
          >
            Yuk, mulai belanja dan temukan gamis impianmu dari koleksi terbaik kami.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Link href="/koleksi">
              <span
                className="inline-flex items-center gap-2 px-10 py-4 font-body text-sm uppercase tracking-[3px] font-medium gold-gradient cursor-pointer transition-all duration-300 hover:brightness-110"
                style={{ color: "#0A0A0A" }}
                data-testid="button-mulai-belanja"
              >
                Mulai Belanja
                <ArrowRight size={16} />
              </span>
            </Link>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="pt-14 md:pt-16 pb-14 md:pb-0">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-8 md:py-12">
        <nav className="font-body text-xs mb-6" style={{ color: "var(--text-secondary)" }}>
          <Link href="/">
            <span className="cursor-pointer hover:opacity-70 transition-opacity" data-testid="link-breadcrumb-home">Beranda</span>
          </Link>
          <span className="mx-2">/</span>
          <span style={{ color: "var(--text-primary)" }}>Keranjang</span>
        </nav>

        <h1 className="font-heading text-3xl md:text-4xl mb-10" style={{ color: "var(--text-primary)" }}>
          Keranjang
          <span className="font-body text-sm ml-3" style={{ color: "var(--text-secondary)" }}>
            ({items.reduce((s, i) => s + i.quantity, 0)} item)
          </span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 lg:gap-12">
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {items.map((item) => {
                const product = products.find((p) => p.id === item.productId);
                if (!product) return null;
                return (
                  <motion.div
                    key={`${item.productId}-${item.size}`}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    className="glass-card p-4 md:p-6"
                  >
                    <div className="flex gap-4 md:gap-6">
                      <Link href={`/produk/${product.slug}`}>
                        <div className="w-20 h-24 md:w-24 md:h-28 flex-shrink-0 overflow-hidden cursor-pointer" style={{ borderRadius: "2px" }}>
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover"
                            data-testid={`img-cart-item-${item.productId}`}
                          />
                        </div>
                      </Link>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link href={`/produk/${product.slug}`}>
                              <h3
                                className="font-heading text-base md:text-lg truncate cursor-pointer"
                                style={{ color: "var(--text-primary)" }}
                                data-testid={`text-cart-name-${item.productId}`}
                              >
                                {product.name}
                              </h3>
                            </Link>
                            <p className="font-body text-xs mt-1" style={{ color: "var(--text-secondary)" }}>
                              Ukuran {item.size} | {product.color}
                            </p>
                            <p className="font-body text-sm mt-1" style={{ color: "var(--accent-gold)" }}>
                              {formatPrice(product.price)}
                            </p>
                          </div>
                          <button
                            onClick={() => handleRemove(item.productId, item.size)}
                            className="w-8 h-8 flex items-center justify-center cursor-pointer transition-opacity hover:opacity-70 flex-shrink-0"
                            style={{ color: "var(--text-secondary)" }}
                            data-testid={`button-remove-${item.productId}`}
                          >
                            <X size={18} />
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}
                              className="w-9 h-9 flex items-center justify-center cursor-pointer transition-colors"
                              style={{
                                border: "1px solid var(--border-color)",
                                color: "var(--text-primary)",
                                backgroundColor: "var(--bg-elevated)",
                              }}
                              data-testid={`button-decrease-${item.productId}`}
                            >
                              <Minus size={14} />
                            </button>
                            <span
                              className="w-10 h-9 flex items-center justify-center font-body text-sm"
                              style={{
                                border: "1px solid var(--border-color)",
                                color: "var(--text-primary)",
                                backgroundColor: "var(--bg-elevated)",
                              }}
                              data-testid={`text-quantity-${item.productId}`}
                            >
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
                              className="w-9 h-9 flex items-center justify-center cursor-pointer transition-colors"
                              style={{
                                border: "1px solid var(--border-color)",
                                color: "var(--text-primary)",
                                backgroundColor: "var(--bg-elevated)",
                              }}
                              data-testid={`button-increase-${item.productId}`}
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <span className="font-body text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                            {formatPrice(product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="glass-card p-6 md:p-8">
              <h2 className="font-heading text-xl mb-6" style={{ color: "var(--text-primary)" }}>
                Ringkasan Pesanan
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between gap-2">
                  <span className="font-body text-sm" style={{ color: "var(--text-secondary)" }}>Subtotal</span>
                  <span className="font-body text-sm" style={{ color: "var(--text-primary)" }}>{formatPrice(subtotal)}</span>
                </div>
                {appliedPromo && (
                  <div className="flex justify-between gap-2">
                    <span className="font-body text-sm" style={{ color: "var(--text-secondary)" }}>
                      Diskon ({appliedPromo.label})
                    </span>
                    <span className="font-body text-sm" style={{ color: "var(--accent-gold)" }}>
                      -{formatPrice(discount)}
                    </span>
                  </div>
                )}
              </div>

              <div className="h-px mb-6" style={{ backgroundColor: "var(--border-color)" }} />

              <div className="flex justify-between gap-2 mb-6">
                <span className="font-body text-base font-semibold" style={{ color: "var(--text-primary)" }}>Total</span>
                <span className="font-heading text-2xl gold-text">{formatPrice(total)}</span>
              </div>

              <div className="flex gap-2 mb-6">
                <input
                  type="text"
                  placeholder="Kode promo"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 px-4 py-3 font-body text-sm border outline-none transition-colors focus:border-[var(--accent-gold)]"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border-color)",
                    color: "var(--text-primary)",
                  }}
                  data-testid="input-promo"
                />
                <button
                  onClick={handlePromo}
                  className="px-5 py-3 font-body text-xs uppercase tracking-wider cursor-pointer transition-all duration-300 hover:brightness-110"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    color: "var(--text-primary)",
                    border: "1px solid var(--border-color)",
                  }}
                  data-testid="button-apply-promo"
                >
                  Terapkan
                </button>
              </div>

              <button
                className="w-full py-4 font-body text-sm uppercase tracking-[3px] font-medium gold-gradient cursor-pointer transition-all duration-300 hover:brightness-110 flex items-center justify-center gap-2"
                style={{ color: "#0A0A0A" }}
                data-testid="button-checkout"
              >
                Lanjut ke Pembayaran
                <ArrowRight size={16} />
              </button>

              <div className="mt-6 pt-6" style={{ borderTop: "1px solid var(--border-color)" }}>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  {["Pembayaran Aman", "Garansi Kualitas", "Pengiriman Cepat"].map((badge) => (
                    <span
                      key={badge}
                      className="font-body text-[10px] uppercase tracking-wider px-3 py-1"
                      style={{
                        color: "var(--text-secondary)",
                        border: "1px solid var(--border-color)",
                      }}
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
