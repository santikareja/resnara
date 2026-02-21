import { useState } from "react";
import { Link, useParams, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Truck, RefreshCw, CheckCircle, Zap, Scissors, Ruler, Move, Sparkles } from "lucide-react";
import { ProductImage } from "@/components/product-image";
import { products, sizeChart, formatPrice } from "@/lib/data";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
import { useToastCustom } from "@/lib/toast-context";
import { Footer } from "@/components/footer";
import { usePageMeta } from "@/lib/use-page-meta";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [, navigate] = useLocation();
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
      <div className="pt-20 text-center min-h-screen flex items-center justify-center">
        <div>
          <h1 className="font-heading text-4xl mb-4" style={{ color: "var(--text-primary)" }}>Produk tidak ditemukan</h1>
          <Link href="/koleksi">
            <span className="font-body text-sm" style={{ color: "var(--accent-gold)" }}>Kembali ke Koleksi →</span>
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);
  if (relatedProducts.length < 4) {
    const more = products.filter((p) => p.id !== product.id && !relatedProducts.includes(p)).slice(0, 4 - relatedProducts.length);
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

  const reviews = [
    { name: "Aisyah R.", rating: 5, quote: "MasyaAllah, bahannya adem dan jahitannya sangat rapi." },
    { name: "Fatimah S.", rating: 5, quote: "Sesuai ekspektasi, longgar dan nyaman dipakai seharian." },
    { name: "Khadijah M.", rating: 5, quote: "Warna sesuai foto, pengiriman cepat. Recommended!" },
  ];

  return (
    <div className="pt-14 md:pt-16 pb-14 md:pb-0">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        {/* Breadcrumb */}
        <div className="py-4">
          <nav className="font-body text-xs" style={{ color: "var(--text-secondary)" }}>
            <Link href="/"><span className="hover:opacity-70 transition-opacity">Beranda</span></Link>
            <span className="mx-2">›</span>
            <Link href="/koleksi"><span className="hover:opacity-70 transition-opacity">Koleksi</span></Link>
            <span className="mx-2">›</span>
            <span style={{ color: "var(--text-primary)" }}>{product.name}</span>
          </nav>
        </div>

        {/* Product Layout */}
        <div className="grid grid-cols-1 md:grid-cols-[55%_45%] gap-8 md:gap-16 py-4 md:py-8">
          {/* Gallery */}
          <div className="md:sticky md:top-24 md:self-start">
            <div className="relative group">
              <ProductImage
                src={product.images[0]}
                alt={product.name}
                reducedIntensity
                showOverlay={false}
              />
              <div
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: "linear-gradient(180deg, transparent 0%, rgba(168,136,42,0.08) 100%)",
                }}
              />
            </div>
          </div>

          {/* Info */}
          <div className="space-y-6">
            {product.badge && (
              <span
                className="inline-block font-body text-[10px] uppercase tracking-widest px-3 py-1"
                style={{ backgroundColor: "var(--accent-gold)", color: "#0A0A0A" }}
              >
                {product.badge}
              </span>
            )}

            <h1 className="font-heading text-2xl md:text-3xl" style={{ color: "var(--text-primary)" }}>
              {product.name}
            </h1>

            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "var(--accent-gold)" : "none"} style={{ color: "var(--accent-gold)" }} />
                ))}
              </div>
              <span className="font-body text-sm" style={{ color: "var(--text-secondary)" }}>
                {product.rating} ({product.reviewCount} ulasan) | {product.soldCount}+ terjual
              </span>
            </div>

            <div className="h-px w-full" style={{ backgroundColor: "var(--accent-gold)", opacity: 0.3 }} />

            <p className="font-body text-2xl font-semibold" style={{ color: "var(--accent-gold)" }}>
              {formatPrice(product.price)}
            </p>

            <p className="font-quote text-base md:text-lg" style={{ color: "var(--text-secondary)" }}>
              "{product.description}"
            </p>

            {/* Specs */}
            <div className="space-y-3">
              {product.specs.map((spec, i) => {
                const iconMap: Record<string, typeof Scissors> = { fabric: Scissors, ruler: Ruler, measure: Move, sparkle: Sparkles };
                const Icon = iconMap[spec.icon] || Sparkles;
                return (
                  <div key={i} className="flex items-center gap-3">
                    <Icon size={16} style={{ color: "var(--accent-gold)" }} />
                    <span className="font-body text-sm" style={{ color: "var(--text-primary)" }}>{spec.text}</span>
                  </div>
                );
              })}
            </div>

            {/* Size Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-body text-xs uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>Ukuran</span>
                <button
                  onClick={() => setShowSizeGuide(true)}
                  className="font-body text-xs underline transition-opacity hover:opacity-70"
                  style={{ color: "var(--accent-gold)" }}
                  data-testid="button-size-guide"
                >
                  Panduan Ukuran
                </button>
              </div>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className="w-12 h-12 flex items-center justify-center font-body text-sm border transition-all duration-300"
                    style={{
                      borderColor: selectedSize === size ? "var(--accent-gold)" : "var(--border-color)",
                      color: selectedSize === size ? "var(--accent-gold)" : "var(--text-primary)",
                      backgroundColor: "transparent",
                    }}
                    data-testid={`size-${size}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2">
              <Zap size={14} style={{ color: "#B8860B" }} />
              <span className="font-body text-sm" style={{ color: "#B8860B" }}>
                Tersisa {product.stock} pcs
              </span>
            </div>

            {/* Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleAddToCart}
                className="w-full h-14 font-body text-sm uppercase tracking-wider font-medium transition-all duration-300 hover:brightness-110"
                style={{ backgroundColor: "var(--accent-gold)", color: "#0A0A0A" }}
                data-testid="button-add-to-cart"
              >
                + Tambah ke Keranjang
              </button>
              <button
                onClick={handleWishlist}
                className="w-full h-12 font-body text-sm uppercase tracking-wider border transition-all duration-300 hover:opacity-80"
                style={{
                  borderColor: "var(--border-color)",
                  color: "var(--text-primary)",
                  backgroundColor: "transparent",
                }}
                data-testid="button-wishlist"
              >
                {isInWishlist(product.id) ? "Sudah Disimpan" : "Simpan ke Wishlist"}
              </button>
              <a
                href="https://wa.me/6281200000000"
                target="_blank"
                rel="noopener"
                className="w-full h-12 flex items-center justify-center font-body text-sm uppercase tracking-wider text-white transition-all duration-300 hover:brightness-110"
                style={{ backgroundColor: "#25D366" }}
                data-testid="button-whatsapp"
              >
                Pesan via WhatsApp
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex items-center gap-4 flex-wrap pt-2">
              <div className="flex items-center gap-2">
                <Truck size={14} style={{ color: "var(--text-secondary)" }} />
                <span className="font-body text-xs" style={{ color: "var(--text-secondary)" }}>Free ongkir min. Rp500K</span>
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw size={14} style={{ color: "var(--text-secondary)" }} />
                <span className="font-body text-xs" style={{ color: "var(--text-secondary)" }}>Tukar 3 hari</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={14} style={{ color: "var(--text-secondary)" }} />
                <span className="font-body text-xs" style={{ color: "var(--text-secondary)" }}>Garansi jahitan</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <section className="py-16 md:py-24 border-t" style={{ borderColor: "var(--border-color)" }}>
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} fill="var(--accent-gold)" style={{ color: "var(--accent-gold)" }} />
                ))}
              </div>
              <span className="font-body text-sm" style={{ color: "var(--text-secondary)" }}>
                {product.rating} dari {product.reviewCount} ulasan
              </span>
            </div>

            <div className="space-y-6">
              {reviews.map((review, i) => (
                <div key={i} className="border-b pb-6" style={{ borderColor: "var(--border-color)" }}>
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: review.rating }).map((_, j) => (
                      <Star key={j} size={12} fill="var(--accent-gold)" style={{ color: "var(--accent-gold)" }} />
                    ))}
                  </div>
                  <p className="font-body text-sm mb-2" style={{ color: "var(--text-primary)" }}>
                    "{review.quote}"
                  </p>
                  <p className="font-body text-xs" style={{ color: "var(--text-secondary)" }}>
                    — {review.name}
                  </p>
                </div>
              ))}
            </div>

            <button className="font-body text-sm mt-6" style={{ color: "var(--accent-gold)" }}>
              Lihat semua {product.reviewCount} ulasan →
            </button>
          </div>
        </section>

        {/* Related */}
        <section className="py-16 md:py-24 border-t" style={{ borderColor: "var(--border-color)" }}>
          <h2 className="font-heading text-2xl mb-10" style={{ color: "var(--text-primary)" }}>
            Produk Serupa
          </h2>
          <div className="flex gap-6 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-4">
            {relatedProducts.map((p) => (
              <Link key={p.id} href={`/produk/${p.slug}`} className="flex-shrink-0 w-[60vw] md:w-[23%] snap-start">
                <ProductImage src={p.images[0]} alt={p.name} />
                <div className="mt-3 space-y-1">
                  <h3 className="font-heading text-sm" style={{ color: "var(--text-primary)" }}>{p.name}</h3>
                  <p className="font-body text-sm font-semibold" style={{ color: "var(--accent-gold)" }}>{formatPrice(p.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {showSizeGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] flex items-center justify-center p-4"
            onClick={() => setShowSizeGuide(false)}
          >
            <div className="absolute inset-0 backdrop-blur-lg" style={{ backgroundColor: "rgba(10,10,10,0.9)" }} />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative w-full max-w-lg p-8"
              style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-heading text-xl mb-6" style={{ color: "var(--text-primary)" }}>Panduan Ukuran</h3>
              <table className="w-full">
                <thead>
                  <tr className="border-b" style={{ borderColor: "var(--border-color)" }}>
                    <th className="font-body text-xs uppercase tracking-wider text-left py-3" style={{ color: "var(--text-secondary)" }}>Size</th>
                    <th className="font-body text-xs uppercase tracking-wider text-left py-3" style={{ color: "var(--text-secondary)" }}>Bahu</th>
                    <th className="font-body text-xs uppercase tracking-wider text-left py-3" style={{ color: "var(--text-secondary)" }}>Dada</th>
                    <th className="font-body text-xs uppercase tracking-wider text-left py-3" style={{ color: "var(--text-secondary)" }}>Panjang</th>
                  </tr>
                </thead>
                <tbody>
                  {sizeChart.map((row) => (
                    <tr key={row.size} className="border-b" style={{ borderColor: "var(--border-color)" }}>
                      <td className="font-body text-sm py-3 font-medium" style={{ color: "var(--accent-gold)" }}>{row.size}</td>
                      <td className="font-body text-sm py-3" style={{ color: "var(--text-primary)" }}>{row.bahu}</td>
                      <td className="font-body text-sm py-3" style={{ color: "var(--text-primary)" }}>{row.dada}</td>
                      <td className="font-body text-sm py-3" style={{ color: "var(--text-primary)" }}>{row.panjang}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button
                onClick={() => setShowSizeGuide(false)}
                className="mt-6 font-body text-sm"
                style={{ color: "var(--accent-gold)" }}
                data-testid="button-close-size-guide"
              >
                Tutup
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
