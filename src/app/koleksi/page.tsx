"use client";

import { useState } from "react";
import Link from "next/link";;
import { motion } from "framer-motion";
import { SlidersHorizontal, ChevronRight } from "lucide-react";
import { products, categories, formatPrice } from "@/lib/data";
import { Footer } from "@/components/footer";
import { usePageMeta } from "@/lib/use-page-meta";

export default function Koleksi() {
  usePageMeta(
    "Koleksi | RESNARA",
    "Jelajahi koleksi gamis syar'i premium RESNARA. Dibuat dari bahan terbaik untuk muslimah modern."
  );

  const [activeCategory, setActiveCategory] = useState("Semua");
  const [sortBy, setSortBy] = useState("default");

  let filtered =
    activeCategory === "Semua"
      ? [...products]
      : products.filter((p) => p.category === activeCategory);

  if (sortBy === "price-low") {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  } else if (sortBy === "newest") {
    filtered = [...filtered].sort((a, b) => b.id - a.id);
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--bg-primary)" }}>
      <div className="relative h-[50vh] md:h-[40vh] overflow-hidden">
        <img
          src="/images/collection-hero.png"
          alt="Koleksi RESNARA"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-heading text-[clamp(3rem,8vw,6rem)] text-white leading-none tracking-wide"
          >
            Koleksi
          </motion.h1>
          <motion.nav
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center gap-2 mt-4 font-body text-sm text-white/70"
          >
            <Link href="/">
              <span
                className="cursor-pointer hover:text-white transition-colors duration-300"
                data-testid="link-breadcrumb-home"
              >
                Home
              </span>
            </Link>
            <ChevronRight size={14} className="text-white/40" />
            <span className="text-white">Koleksi</span>
          </motion.nav>
        </div>
      </div>

      <div
        className="sticky top-12 md:top-0 z-50 glass"
        data-testid="filter-bar"
      >
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-3 flex items-center justify-between gap-4">
          <div className="flex gap-2 overflow-x-auto hide-scrollbar flex-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="flex-shrink-0 px-4 py-2 rounded-full font-body text-xs uppercase tracking-wider cursor-pointer transition-all duration-300"
                style={{
                  backgroundColor:
                    activeCategory === cat
                      ? "var(--accent-gold)"
                      : "transparent",
                  color: activeCategory === cat ? "#0A0A0A" : "var(--text-secondary)",
                  border:
                    activeCategory === cat
                      ? "1px solid var(--accent-gold)"
                      : "1px solid var(--glass-border)",
                }}
                data-testid={`filter-${cat.toLowerCase().replace(/\s/g, "-")}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <SlidersHorizontal
              size={14}
              style={{ color: "var(--text-secondary)" }}
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="font-body text-xs px-3 py-2 rounded-md outline-none cursor-pointer border"
              style={{
                backgroundColor: "var(--bg-elevated)",
                color: "var(--text-primary)",
                borderColor: "var(--glass-border)",
              }}
              data-testid="select-sort"
            >
              <option value="default">Urutkan</option>
              <option value="price-low">Harga: Rendah ke Tinggi</option>
              <option value="price-high">Harga: Tinggi ke Rendah</option>
              <option value="newest">Terbaru</option>
            </select>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-8 md:py-12">
        <p
          className="font-body text-sm mb-6"
          style={{ color: "var(--text-secondary)" }}
          data-testid="text-results-count"
        >
          Menampilkan {filtered.length} produk
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filtered.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              data-testid={`product-card-${product.id}`}
            >
              <Link href={`/produk/${product.slug}`}>
                <div className="group cursor-pointer transition-transform duration-300 hover:scale-[1.02]">
                  <div className="relative image-shine rounded-md overflow-hidden">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      loading="lazy"
                      className="w-full aspect-[3/4] object-cover"
                    />
                    {product.badge && (
                      <span
                        className="absolute top-3 left-3 gold-gradient font-body text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-sm"
                        style={{ color: "#0A0A0A" }}
                      >
                        {product.badge}
                      </span>
                    )}
                  </div>
                  <div className="mt-3 space-y-1">
                    <h3
                      className="font-heading text-sm md:text-base truncate"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {product.name}
                    </h3>
                    <p
                      className="font-body text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {product.material} · {product.color}
                    </p>
                    <p className="font-body text-sm md:text-base font-semibold gold-text">
                      {formatPrice(product.price)}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
