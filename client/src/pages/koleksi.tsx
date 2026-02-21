import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ProductImage } from "@/components/product-image";
import { products, categories, formatPrice } from "@/lib/data";
import { Footer } from "@/components/footer";
import { usePageMeta } from "@/lib/use-page-meta";

export default function Koleksi() {
  usePageMeta("Koleksi | RESNARA", "Jelajahi koleksi gamis syar'i premium RESNARA. Dibuat dari bahan terbaik untuk muslimah modern.");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [sortBy, setSortBy] = useState("default");

  let filtered = activeCategory === "Semua"
    ? products
    : products.filter((p) => p.category === activeCategory);

  if (sortBy === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === "name") filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="pt-14 md:pt-16 pb-14 md:pb-0">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        {/* Breadcrumb */}
        <div className="py-4">
          <nav className="font-body text-xs" style={{ color: "var(--text-secondary)" }}>
            <Link href="/">
              <span className="hover:opacity-70 transition-opacity">Beranda</span>
            </Link>
            <span className="mx-2">›</span>
            <span style={{ color: "var(--text-primary)" }}>Koleksi</span>
          </nav>
        </div>

        {/* Header */}
        <div className="py-8 md:py-12">
          <h1 className="font-heading text-[clamp(2.5rem,5vw,4rem)]" style={{ color: "var(--text-primary)" }}>
            Koleksi
          </h1>
          <p className="font-body text-sm mt-2" style={{ color: "var(--text-secondary)" }}>
            {filtered.length} produk
          </p>
        </div>

        {/* Filter Strip */}
        <div
          className="sticky top-14 md:top-16 z-50 py-4 flex items-center justify-between gap-4 -mx-4 px-4 md:-mx-8 md:px-8"
          style={{ backgroundColor: "var(--bg-primary)" }}
        >
          <div className="flex gap-2 overflow-x-auto hide-scrollbar flex-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="flex-shrink-0 px-4 py-2 font-body text-xs uppercase tracking-wider transition-all duration-300"
                style={{
                  backgroundColor: activeCategory === cat ? "var(--accent-gold)" : "var(--bg-elevated)",
                  color: activeCategory === cat ? "#0A0A0A" : "var(--text-secondary)",
                }}
                data-testid={`filter-${cat.toLowerCase().replace(/\s/g, "-")}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="font-body text-xs px-3 py-2 border outline-none cursor-pointer"
            style={{
              backgroundColor: "var(--bg-elevated)",
              color: "var(--text-primary)",
              borderColor: "var(--border-color)",
            }}
            data-testid="select-sort"
          >
            <option value="default">Urutkan</option>
            <option value="price-asc">Harga: Rendah ke Tinggi</option>
            <option value="price-desc">Harga: Tinggi ke Rendah</option>
            <option value="name">Nama A-Z</option>
          </select>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-[60px] py-8 md:py-12">
          {filtered.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40, rotateX: 15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <Link href={`/produk/${product.slug}`}>
                <div className="group cursor-pointer">
                  <div className="relative">
                    <ProductImage
                      src={product.images[0]}
                      alt={product.name}
                      className="transition-transform duration-500 group-hover:-translate-y-1"
                    />
                    {product.badge && (
                      <span
                        className="absolute top-3 left-3 font-body text-[10px] uppercase tracking-widest px-2.5 py-1"
                        style={{
                          backgroundColor: "var(--accent-gold)",
                          color: "#0A0A0A",
                        }}
                      >
                        {product.badge}
                      </span>
                    )}
                  </div>
                  <div className="mt-3 space-y-1">
                    <h3 className="font-heading text-sm md:text-base truncate" style={{ color: "var(--text-primary)" }}>
                      {product.name}
                    </h3>
                    <p className="font-body text-xs" style={{ color: "var(--text-secondary)" }}>
                      {product.material} · {product.color}
                    </p>
                    <p className="font-body text-sm md:text-base font-semibold" style={{ color: "var(--accent-gold)" }}>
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
