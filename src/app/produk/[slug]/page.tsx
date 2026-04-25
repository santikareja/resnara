"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  Truck,
  RefreshCw,
  CheckCircle,
  Zap,
  Scissors,
  Ruler,
  Move,
  Sparkles,
  Heart,
  ShoppingBag,
  ChevronLeft,
  X,
} from "lucide-react";
import { products, sizeChart, formatPrice } from "@/lib/data";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
import { useToastCustom } from "@/lib/toast-context";
import { Footer } from "@/components/footer";
import { usePageMeta } from "@/lib/use-page-meta";

const iconMap: Record<string, typeof Scissors> = {
  fabric: Scissors,
  ruler: Ruler,
  measure: Move,
  sparkle: Sparkles,
};

const reviews = [
  { name: "Aisyah R.", rating: 5, quote: "MasyaAllah, bahannya adem dan jahitannya sangat rapi. Sangat puas dengan kualitasnya." },
  { name: "Fatimah S.", rating: 5, quote: "Sesuai ekspektasi, longgar dan nyaman dipakai seharian. Sudah repeat order." },
  { name: "Khadijah M.", rating: 5, quote: "Warna sesuai foto, pengiriman cepat. Recommended untuk semua muslimah!" },
];

export default function ProductDetail() {
  const params = useParams();
  const slug = params?.slug as string;
  const router = useRouter();
  const navigate = router.push;
  const product = products.find((p) => p.slug === slug);
  const [selectedSize, setSelectedSize] = useState("");
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();
  const { showToast } = useToastCustom();

  usePageMeta(
    product ? `${product.name} | RESNARA` : "Produk | RESNARA",
    product ? product.description : "Produk gamis syar'i premium RESNARA."
  );

  if (!product) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center gap-6 pt-20"
        style={{ backgroundColor: "var(--bg-primary)" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <h1
            className="font-heading text-4xl md:text-5xl"
            style={{ color: "var(--text-primary)" }}
          >
            Produk tidak ditemukan
          </h1>
          <p className="font-body text-sm" style={{ color: "var(--text-secondary)" }}>
            Produk yang Anda cari tidak tersedia.
          </p>
          <Link href="/koleksi">
            <span
              className="inline-flex items-center gap-2 font-body text-sm cursor-pointer transition-opacity hover:opacity-70"
              style={{ color: "var(--accent-gold)" }}
            >
              <ChevronLeft size={16} />
              Kembali ke Koleksi
            </span>
          </Link>
        </motion.div>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);
  if (relatedProducts.length < 4) {
    const more = products
      .filter((p) => p.id !== product.id && !relatedProducts.includes(p))
      .slice(0, 4 - relatedProducts.length);
    relatedProducts.push(...more);
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      showToast({ message: "Pilih ukuran terlebih dahulu", type: "warning" });
      return;
    }
    addItem(product.id, selectedSize);
    showToast({
      message: `${product.name} ditambahkan ke keranjang`,
      type: "cart",
      action: { label: "Lihat", onClick: () => navigate("/keranjang") },
    });
  };

  const handleWishlist = () => {
    toggleItem(product.id);
    if (isInWishlist(product.id)) {
      showToast({ message: "Dihapus dari wishlist", type: "remove" });
    } else {
      showToast({ message: "Disimpan ke wishlist", type: "wishlist" });
    }
  };

  return (
    <div className="pt-14 md:pt-16 pb-14 md:pb-0" style={{ backgroundColor: "var(--bg-primary)" }}>
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="py-5 flex items-center gap-2 font-body text-xs tracking-wide"
          style={{ color: "var(--text-secondary)" }}
        >
          <Link href="/">
            <span className="cursor-pointer transition-colors hover:opacity-70">Home</span>
          </Link>
          <span className="mx-1" style={{ color: "var(--border-color)" }}>/</span>
          <Link href="/koleksi">
            <span className="cursor-pointer transition-colors hover:opacity-70">Koleksi</span>
          </Link>
          <span className="mx-1" style={{ color: "var(--border-color)" }}>/</span>
          <span style={{ color: "var(--text-primary)" }}>{product.name}</span>
        </motion.nav>

        {/* Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 pb-16 md:pb-24">
          {/* LEFT - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:sticky lg:top-24 lg:self-start"
          >
            <div className="relative group image-shine aspect-[3/4] overflow-hidden">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="eager"
              />
              {product.badge && (
                <div
                  className="absolute top-4 left-4 gold-gradient px-4 py-1.5 font-body text-[10px] uppercase tracking-[0.2em] font-semibold"
                  style={{ color: "#0A0A0A" }}
                >
                  {product.badge}
                </div>
              )}
              <div
                className="absolute bottom-0 left-0 right-0 glass px-4 py-3 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <ShoppingBag size={14} style={{ color: "var(--text-secondary)" }} />
                <span className="font-body text-[11px] tracking-wider uppercase" style={{ color: "var(--text-secondary)" }}>
                  Ketuk untuk memperbesar
                </span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT - Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 lg:py-4"
          >
            {/* Category */}
            <span
              className="font-body text-[10px] uppercase tracking-[0.25em] font-medium"
              style={{ color: "var(--text-secondary)" }}
            >
              {product.category}
            </span>

            {/* Product Name */}
            <h1
              className="font-heading text-3xl md:text-5xl leading-tight"
              style={{ color: "var(--text-primary)" }}
            >
              {product.name}
            </h1>

            {/* Price */}
            <p className="gold-text font-heading text-2xl md:text-3xl">
              {formatPrice(product.price)}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < Math.floor(product.rating) ? "var(--accent-gold)" : "none"}
                    style={{ color: "var(--accent-gold)" }}
                  />
                ))}
              </div>
              <span className="font-body text-sm" style={{ color: "var(--text-secondary)" }}>
                {product.rating} ({product.reviewCount} ulasan) | {product.soldCount}+ terjual
              </span>
            </div>

            {/* Divider */}
            <div
              className="h-px w-full"
              style={{ background: "linear-gradient(to right, var(--accent-gold), transparent)", opacity: 0.3 }}
            />

            {/* Description */}
            <p
              className="font-quote text-lg md:text-xl leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              "{product.description}"
            </p>

            {/* Specs */}
            <div className="space-y-3 py-2">
              {product.specs.map((spec, i) => {
                const Icon = iconMap[spec.icon] || Sparkles;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.3 + i * 0.08 }}
                    className="flex items-center gap-3"
                  >
                    <div
                      className="w-8 h-8 flex items-center justify-center rounded-full"
                      style={{ backgroundColor: "var(--bg-card)" }}
                    >
                      <Icon size={14} style={{ color: "var(--accent-gold)" }} />
                    </div>
                    <span className="font-body text-sm" style={{ color: "var(--text-primary)" }}>
                      {spec.text}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {/* Size Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span
                  className="font-body text-xs uppercase tracking-[0.15em] font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Ukuran
                </span>
                <button
                  onClick={() => setShowSizeGuide(true)}
                  className="font-body text-xs underline underline-offset-4 cursor-pointer transition-opacity hover:opacity-70"
                  style={{ color: "var(--accent-gold)" }}
                  data-testid="button-size-guide"
                >
                  Panduan Ukuran
                </button>
              </div>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className="min-w-[48px] h-12 px-3 flex items-center justify-center font-body text-sm border cursor-pointer transition-all duration-300"
                      style={{
                        borderColor: isSelected ? "var(--accent-gold)" : "var(--border-color)",
                        color: isSelected ? "#0A0A0A" : "var(--text-primary)",
                        backgroundColor: isSelected ? "var(--accent-gold)" : "transparent",
                      }}
                      data-testid={`size-${size}`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2">
              <Zap size={14} style={{ color: "var(--accent-gold)" }} />
              <span className="font-body text-sm font-medium" style={{ color: "var(--accent-gold)" }}>
                Tersisa {product.stock} pcs
              </span>
            </div>

            {/* Buttons */}
            <div className="space-y-3 pt-2">
              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                className="w-full h-14 gold-gradient font-body text-sm uppercase tracking-[0.15em] font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 hover:brightness-110 active:scale-[0.99]"
                style={{ color: "#0A0A0A" }}
                data-testid="button-add-to-cart"
              >
                <ShoppingBag size={16} />
                Tambah ke Keranjang
              </button>

              {/* Wishlist */}
              <button
                onClick={handleWishlist}
                className="w-full h-12 font-body text-sm uppercase tracking-[0.15em] border flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 hover:opacity-80"
                style={{
                  borderColor: "var(--border-color)",
                  color: isInWishlist(product.id) ? "var(--accent-gold)" : "var(--text-primary)",
                  backgroundColor: "transparent",
                }}
                data-testid="button-wishlist"
              >
                <Heart
                  size={16}
                  fill={isInWishlist(product.id) ? "var(--accent-gold)" : "none"}
                  style={{ color: isInWishlist(product.id) ? "var(--accent-gold)" : "var(--text-primary)" }}
                />
                {isInWishlist(product.id) ? "Sudah Disimpan" : "Simpan ke Wishlist"}
              </button>

              {/* WhatsApp */}
              <a
                href="https://wa.me/6281200000000"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 flex items-center justify-center gap-2 font-body text-sm uppercase tracking-[0.15em] font-medium text-white cursor-pointer transition-all duration-300 hover:brightness-110"
                style={{ backgroundColor: "#25D366" }}
                data-testid="button-whatsapp"
              >
                Pesan via WhatsApp
              </a>
            </div>

            {/* Trust Badges */}
            <div
              className="grid grid-cols-3 gap-4 pt-4 mt-2 border-t"
              style={{ borderColor: "var(--border-color)" }}
            >
              {[
                { icon: Truck, label: "Gratis Ongkir", sub: "Min. Rp500K" },
                { icon: RefreshCw, label: "Tukar Mudah", sub: "3 Hari" },
                { icon: CheckCircle, label: "Garansi", sub: "Kualitas Jahitan" },
              ].map(({ icon: TrustIcon, label, sub }) => (
                <div key={label} className="flex flex-col items-center text-center gap-1.5">
                  <TrustIcon size={18} style={{ color: "var(--accent-gold)" }} />
                  <span className="font-body text-[11px] font-medium" style={{ color: "var(--text-primary)" }}>
                    {label}
                  </span>
                  <span className="font-body text-[10px]" style={{ color: "var(--text-secondary)" }}>
                    {sub}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Reviews Section */}
        <section
          className="py-16 md:py-24 border-t"
          style={{ borderColor: "var(--border-color)" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2
              className="font-heading text-2xl md:text-3xl mb-3"
              style={{ color: "var(--text-primary)" }}
            >
              Ulasan Pelanggan
            </h2>
            <div className="flex items-center gap-3 mb-10">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="var(--accent-gold)" style={{ color: "var(--accent-gold)" }} />
                ))}
              </div>
              <span className="font-body text-sm" style={{ color: "var(--text-secondary)" }}>
                {product.rating} dari {product.reviewCount} ulasan
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviews.map((review, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="glass-card p-6 space-y-4"
                >
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: review.rating }).map((_, j) => (
                      <Star key={j} size={14} fill="var(--accent-gold)" style={{ color: "var(--accent-gold)" }} />
                    ))}
                  </div>
                  <p
                    className="font-quote text-base leading-relaxed"
                    style={{ color: "var(--text-primary)" }}
                  >
                    "{review.quote}"
                  </p>
                  <p className="font-body text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                    -- {review.name}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Related Products */}
        <section
          className="py-16 md:py-24 border-t"
          style={{ borderColor: "var(--border-color)" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2
              className="font-heading text-2xl md:text-3xl mb-10"
              style={{ color: "var(--text-primary)" }}
            >
              Produk Terkait
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((p) => (
                <Link key={p.id} href={`/produk/${p.slug}`}>
                  <motion.div
                    className="group cursor-pointer"
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.3 }}
                    data-testid={`card-product-${p.id}`}
                  >
                    <div className="relative image-shine aspect-[3/4] overflow-hidden mb-3">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      {p.badge && (
                        <div
                          className="absolute top-2 left-2 gold-gradient px-2.5 py-1 font-body text-[9px] uppercase tracking-[0.15em] font-semibold"
                          style={{ color: "#0A0A0A" }}
                        >
                          {p.badge}
                        </div>
                      )}
                    </div>
                    <div className="space-y-1">
                      <span
                        className="font-body text-[10px] uppercase tracking-wider"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {p.category}
                      </span>
                      <h3
                        className="font-heading text-sm md:text-base leading-snug"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {p.name}
                      </h3>
                      <p className="gold-text font-body text-sm font-semibold">
                        {formatPrice(p.price)}
                      </p>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </motion.div>
        </section>
      </div>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {showSizeGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[10000] flex items-center justify-center p-4"
            onClick={() => setShowSizeGuide(false)}
          >
            <div
              className="absolute inset-0 backdrop-blur-xl"
              style={{ backgroundColor: "rgba(10,10,10,0.85)" }}
            />
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="relative w-full max-w-lg glass-card p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3
                  className="font-heading text-xl"
                  style={{ color: "var(--text-primary)" }}
                >
                  Panduan Ukuran
                </h3>
                <button
                  onClick={() => setShowSizeGuide(false)}
                  className="w-8 h-8 flex items-center justify-center cursor-pointer transition-opacity hover:opacity-70"
                  style={{ color: "var(--text-secondary)" }}
                  data-testid="button-close-size-guide"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr
                      className="border-b"
                      style={{ borderColor: "var(--border-color)" }}
                    >
                      {["Size", "Bahu", "Dada", "Panjang"].map((col) => (
                        <th
                          key={col}
                          className="font-body text-[10px] uppercase tracking-[0.15em] text-left py-3 pr-4"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sizeChart.map((row) => (
                      <tr
                        key={row.size}
                        className="border-b"
                        style={{ borderColor: "var(--border-color)" }}
                      >
                        <td
                          className="font-body text-sm py-3 pr-4 font-semibold"
                          style={{ color: "var(--accent-gold)" }}
                        >
                          {row.size}
                        </td>
                        <td className="font-body text-sm py-3 pr-4" style={{ color: "var(--text-primary)" }}>
                          {row.bahu}
                        </td>
                        <td className="font-body text-sm py-3 pr-4" style={{ color: "var(--text-primary)" }}>
                          {row.dada}
                        </td>
                        <td className="font-body text-sm py-3" style={{ color: "var(--text-primary)" }}>
                          {row.panjang}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
