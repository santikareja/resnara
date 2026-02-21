import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useToastCustom } from "@/lib/toast-context";
import { products, formatPrice } from "@/lib/data";
import { Footer } from "@/components/footer";
import { usePageMeta } from "@/lib/use-page-meta";

export default function Keranjang() {
  usePageMeta("Keranjang | RESNARA", "Keranjang belanja Anda di RESNARA.");
  const { items, updateQuantity, removeItem, subtotal } = useCart();
  const { showToast } = useToastCustom();
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const shipping = subtotal >= 500000 ? 0 : 20000;
  const discount = promoApplied ? 50000 : 0;
  const total = subtotal + shipping - discount;

  const handleRemove = (productId: number, size: string) => {
    removeItem(productId, size);
    showToast({ message: "Dihapus dari keranjang", type: "remove" });
  };

  const handlePromo = () => {
    if (promoCode.toUpperCase() === "RESNARA50") {
      setPromoApplied(true);
      showToast({ message: "Kode promo berhasil diterapkan!", type: "cart" });
    } else {
      showToast({ message: "Kode promo tidak valid", type: "error" });
    }
  };

  if (items.length === 0) {
    return (
      <div className="pt-14 md:pt-16 pb-14 md:pb-0">
        <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8"
          >
            <ShoppingBag size={80} strokeWidth={0.5} style={{ color: "var(--text-secondary)" }} />
          </motion.div>
          <h1 className="font-heading text-2xl md:text-3xl mb-3" style={{ color: "var(--text-primary)" }}>
            Keranjang masih kosong
          </h1>
          <p className="font-body text-sm mb-8" style={{ color: "var(--text-secondary)" }}>
            Yuk, mulai belanja dan temukan gamis impianmu.
          </p>
          <Link href="/koleksi">
            <span
              className="inline-block px-8 py-3.5 font-body text-sm uppercase tracking-wider font-medium transition-all duration-300 hover:brightness-110"
              style={{ backgroundColor: "var(--accent-gold)", color: "#0A0A0A" }}
              data-testid="button-mulai-belanja"
            >
              Mulai Belanja →
            </span>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="pt-14 md:pt-16 pb-14 md:pb-0">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="font-body text-xs mb-8" style={{ color: "var(--text-secondary)" }}>
          <Link href="/"><span className="hover:opacity-70 transition-opacity">Beranda</span></Link>
          <span className="mx-2">›</span>
          <span style={{ color: "var(--text-primary)" }}>Keranjang</span>
        </nav>

        <h1 className="font-heading text-3xl md:text-4xl mb-8" style={{ color: "var(--text-primary)" }}>
          Keranjang ({items.reduce((s, i) => s + i.quantity, 0)} item)
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-[65%_35%] gap-8 md:gap-12">
          {/* Items */}
          <div className="space-y-0">
            <AnimatePresence>
              {items.map((item) => {
                const product = products.find((p) => p.id === item.productId);
                if (!product) return null;
                return (
                  <motion.div
                    key={`${item.productId}-${item.size}`}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    className="flex gap-4 py-6 border-b"
                    style={{ borderColor: "var(--border-color)" }}
                  >
                    <Link href={`/produk/${product.slug}`} className="flex-shrink-0">
                      <div
                        className="w-20 h-[100px] overflow-hidden"
                        style={{ borderRadius: "2px" }}
                      >
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link href={`/produk/${product.slug}`}>
                        <h3 className="font-heading text-sm md:text-base truncate" style={{ color: "var(--text-primary)" }}>
                          {product.name}
                        </h3>
                      </Link>
                      <p className="font-body text-xs mt-1" style={{ color: "var(--text-secondary)" }}>
                        Ukuran {item.size} · {product.color}
                      </p>
                      <div className="flex items-center gap-3 mt-3">
                        <button
                          onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center border"
                          style={{ borderColor: "var(--border-color)", color: "var(--text-primary)" }}
                          data-testid={`button-decrease-${item.productId}`}
                        >
                          <Minus size={14} />
                        </button>
                        <span className="font-body text-sm w-6 text-center" style={{ color: "var(--text-primary)" }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center border"
                          style={{ borderColor: "var(--border-color)", color: "var(--text-primary)" }}
                          data-testid={`button-increase-${item.productId}`}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => handleRemove(item.productId, item.size)}
                        className="w-8 h-8 flex items-center justify-center hover:opacity-70 transition-opacity"
                        style={{ color: "var(--text-secondary)" }}
                        data-testid={`button-remove-${item.productId}`}
                      >
                        <X size={16} />
                      </button>
                      <span className="font-body text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                        {formatPrice(product.price * item.quantity)}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div className="md:sticky md:top-24 md:self-start">
            <div
              className="p-6 md:p-8 space-y-5"
              style={{
                backgroundColor: "var(--bg-card)",
                border: "1px solid var(--border-color)",
              }}
            >
              <h2 className="font-heading text-lg mb-4" style={{ color: "var(--text-primary)" }}>Ringkasan Pesanan</h2>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="font-body text-sm" style={{ color: "var(--text-secondary)" }}>Subtotal</span>
                  <span className="font-body text-sm" style={{ color: "var(--text-primary)" }}>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-body text-sm" style={{ color: "var(--text-secondary)" }}>Ongkos Kirim</span>
                  <span className="font-body text-sm" style={{ color: shipping === 0 ? "var(--accent-gold)" : "var(--text-primary)" }}>
                    {shipping === 0 ? "GRATIS" : formatPrice(shipping)}
                  </span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between">
                    <span className="font-body text-sm" style={{ color: "var(--text-secondary)" }}>Diskon</span>
                    <span className="font-body text-sm" style={{ color: "var(--accent-gold)" }}>-{formatPrice(discount)}</span>
                  </div>
                )}
              </div>

              <div className="h-px" style={{ backgroundColor: "var(--border-color)" }} />

              <div className="flex justify-between">
                <span className="font-body text-base font-medium" style={{ color: "var(--text-primary)" }}>Total</span>
                <span className="font-body text-lg font-semibold" style={{ color: "var(--accent-gold)" }}>{formatPrice(total)}</span>
              </div>

              {/* Promo */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Kode promo"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 px-3 py-2 font-body text-sm border outline-none"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border-color)",
                    color: "var(--text-primary)",
                  }}
                  data-testid="input-promo"
                />
                <button
                  onClick={handlePromo}
                  className="px-4 py-2 font-body text-xs uppercase tracking-wider"
                  style={{ backgroundColor: "var(--bg-elevated)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }}
                  data-testid="button-apply-promo"
                >
                  Terapkan
                </button>
              </div>

              <button
                className="w-full h-14 font-body text-sm uppercase tracking-wider font-medium transition-all duration-300 hover:brightness-110"
                style={{ backgroundColor: "var(--accent-gold)", color: "#0A0A0A" }}
                data-testid="button-checkout"
              >
                Lanjut ke Pembayaran →
              </button>

              <p className="font-body text-[10px] text-center" style={{ color: "var(--text-secondary)" }}>
                Free ongkir min. Rp 500.000 (Jabodetabek)
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
