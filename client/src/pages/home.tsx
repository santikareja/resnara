import { useRef, useState } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { ProductImage } from "@/components/product-image";
import { products, testimonials, formatPrice } from "@/lib/data";
import { ChevronDown, Star, Gem } from "lucide-react";
import { Footer } from "@/components/footer";
import { usePageMeta } from "@/lib/use-page-meta";

const featured = products.filter((p) => [1, 2, 5].includes(p.id));
const newArrivals = products.filter((p) => [3, 6, 7, 8].includes(p.id));

function ScrollReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  usePageMeta("RESNARA | Premium Syar'i Fashion", "Gamis syar'i premium untuk muslimah modern. Dibuat dengan bahan terbaik dan detail yang sempurna.");
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroScroll, [0, 1], [0, -300]);

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  return (
    <div className="pb-14 md:pb-0">
      {/* HERO */}
      <section ref={heroRef} className="relative h-screen overflow-hidden flex items-end justify-center pb-24 md:pb-32">
        <motion.div
          className="absolute inset-0"
          style={{ y: heroY }}
        >
          <div className="absolute inset-0" style={{
            background: "linear-gradient(180deg, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.7) 60%, rgba(10,10,10,0.95) 100%)",
          }} />
          <div className="absolute inset-0" style={{
            background: "linear-gradient(135deg, #141414 0%, #1C1C1C 30%, #0A0A0A 70%, #141414 100%)",
          }} />
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.06]">
            <svg width="600" height="800" viewBox="0 0 300 400" fill="none">
              <g transform="translate(150,200)" stroke="var(--accent-gold)" strokeWidth="0.5" fill="none">
                <path d="M0,-120 C-15,-110 -25,-90 -30,-60 C-35,-30 -40,10 -45,50 C-50,90 -55,120 -60,150 C-55,155 -30,160 0,160 C30,160 55,155 60,150 C55,120 50,90 45,50 C40,10 35,-30 30,-60 C25,-90 15,-110 0,-120Z"/>
                <path d="M-30,-60 C-45,-50 -60,-30 -70,0 C-75,20 -70,40 -55,50"/>
                <path d="M30,-60 C45,-50 60,-30 70,0 C75,20 70,40 55,50"/>
                <ellipse cx="0" cy="-130" rx="20" ry="25"/>
              </g>
            </svg>
          </div>
        </motion.div>

        <div className="relative z-10 text-center max-w-3xl mx-auto px-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-body text-xs uppercase tracking-[4px] mb-6"
            style={{ color: "var(--text-secondary)" }}
          >
            KOLEKSI TERBARU 2026
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="font-heading text-[clamp(3rem,7vw,6.5rem)] leading-[1.05] mb-6"
            style={{ color: "#F0EBE1" }}
          >
            Keindahan yang<br />Mengundang<br />Ridha-Nya.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="font-quote text-lg md:text-xl mb-10"
            style={{ color: "rgba(240,235,225,0.7)" }}
          >
            Gamis syar'i premium · Jakarta, Indonesia
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="flex items-center justify-center gap-4"
          >
            <Link href="/koleksi">
              <span
                className="inline-block px-8 py-3.5 font-body text-sm uppercase tracking-wider font-medium transition-all duration-300 hover:brightness-110 hover:-translate-y-0.5"
                style={{ backgroundColor: "var(--accent-gold)", color: "#0A0A0A" }}
                data-testid="button-lihat-koleksi"
              >
                Lihat Koleksi
              </span>
            </Link>
            <Link href="/tentang">
              <span
                className="inline-block px-8 py-3.5 font-body text-sm uppercase tracking-wider font-medium border transition-all duration-300 hover:-translate-y-0.5"
                style={{ borderColor: "var(--accent-gold)", color: "var(--accent-gold)" }}
                data-testid="button-tentang-resnara"
              >
                Tentang Resnara
              </span>
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-body text-[10px] uppercase tracking-widest" style={{ color: "var(--text-secondary)" }}>
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown size={16} style={{ color: "var(--text-secondary)" }} />
          </motion.div>
        </motion.div>
      </section>

      {/* MARQUEE */}
      <section
        className="h-[100px] md:h-[120px] flex items-center overflow-hidden"
        style={{ backgroundColor: "var(--bg-elevated)" }}
      >
        <div className="flex whitespace-nowrap" style={{ animation: "marquee 80s linear infinite" }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="font-heading text-5xl md:text-7xl mx-8 text-stroke-gold select-none">
              SYAR'I · PREMIUM · AMANAH · INDONESIA · RESNARA ·{" "}
            </span>
          ))}
        </div>
      </section>

      {/* FEATURED COLLECTION */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-20 md:py-32">
        <ScrollReveal>
          <div className="mb-12">
            <p className="font-body text-xs uppercase tracking-[3px] mb-3" style={{ color: "var(--text-secondary)" }}>
              PILIHAN TERBAIK
            </p>
            <h2 className="font-heading text-[clamp(2rem,4vw,3.5rem)]" style={{ color: "var(--text-primary)" }}>
              Koleksi Unggulan
            </h2>
          </div>
        </ScrollReveal>

        <div className="hidden md:grid grid-cols-2 gap-8">
          <ScrollReveal className="row-span-2">
            <Link href={`/produk/${featured[0].slug}`}>
              <div className="group">
                <ProductImage
                  src={featured[0].images[0]}
                  alt={featured[0].name}
                  aspectRatio="3/4"
                />
                <div className="mt-4 space-y-1">
                  <h3 className="font-heading text-lg" style={{ color: "var(--text-primary)" }}>{featured[0].name}</h3>
                  <p className="font-body text-lg font-semibold" style={{ color: "var(--accent-gold)" }}>{formatPrice(featured[0].price)}</p>
                  <span className="font-body text-[10px] uppercase tracking-widest" style={{ color: "var(--text-secondary)" }}>{featured[0].category}</span>
                </div>
              </div>
            </Link>
          </ScrollReveal>
          {featured.slice(1).map((product, i) => (
            <ScrollReveal key={product.id}>
              <Link href={`/produk/${product.slug}`}>
                <div className="group">
                  <ProductImage
                    src={product.images[0]}
                    alt={product.name}
                    aspectRatio="4/3"
                  />
                  <div className="mt-4 space-y-1">
                    <h3 className="font-heading text-lg" style={{ color: "var(--text-primary)" }}>{product.name}</h3>
                    <p className="font-body text-lg font-semibold" style={{ color: "var(--accent-gold)" }}>{formatPrice(product.price)}</p>
                    <span className="font-body text-[10px] uppercase tracking-widest" style={{ color: "var(--text-secondary)" }}>{product.category}</span>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        {/* Mobile: stacked cards */}
        <div className="md:hidden space-y-8">
          {featured.map((product) => (
            <Link key={product.id} href={`/produk/${product.slug}`}>
              <div className="group">
                <ProductImage
                  src={product.images[0]}
                  alt={product.name}
                />
                <div className="mt-3 space-y-1">
                  <h3 className="font-heading text-base" style={{ color: "var(--text-primary)" }}>{product.name}</h3>
                  <p className="font-body font-semibold" style={{ color: "var(--accent-gold)" }}>{formatPrice(product.price)}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* QUOTE */}
      <section className="py-28 md:py-40 text-center px-4" style={{ backgroundColor: "var(--bg-primary)" }}>
        <ScrollReveal>
          <p className="font-heading text-[clamp(1.8rem,4vw,3rem)] leading-relaxed mb-6 select-none" style={{ color: "var(--accent-gold)" }} dir="rtl">
            يُدْنِينَ عَلَيْهِنَّ مِن جَلَابِيبِهِنَّ
          </p>
          <p className="font-quote text-base md:text-lg" style={{ color: "var(--text-secondary)" }}>
            QS. Al-Ahzab: 59
          </p>
        </ScrollReveal>
      </section>

      {/* NEW ARRIVALS */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-20 md:py-32">
        <ScrollReveal>
          <div className="mb-10">
            <h2 className="font-heading text-[clamp(2rem,4vw,3rem)]" style={{ color: "var(--text-primary)" }}>
              Terbaru
            </h2>
            <p className="font-body text-sm mt-2" style={{ color: "var(--text-secondary)" }}>
              4 item baru ditambahkan
            </p>
          </div>
        </ScrollReveal>

        <div className="flex gap-6 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-4">
          {newArrivals.map((product) => (
            <Link key={product.id} href={`/produk/${product.slug}`} className="flex-shrink-0 w-[70vw] md:w-[28%] snap-start">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <ProductImage src={product.images[0]} alt={product.name} />
                <div className="mt-3 space-y-1">
                  <h3 className="font-heading text-base" style={{ color: "var(--text-primary)" }}>{product.name}</h3>
                  <p className="font-body font-semibold" style={{ color: "var(--accent-gold)" }}>{formatPrice(product.price)}</p>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* BRAND PROMISE */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {[
            { title: "Syar'i Beneran", desc: "Longgar, menutup sempurna, tidak menerawang." },
            { title: "Bahan Premium", desc: "Crepe Turki, linen, dan satin pilihan." },
            { title: "Jaminan Kualitas", desc: "7 tahap quality check sebelum dikirim." },
          ].map((item, i) => (
            <ScrollReveal key={i}>
              <div className="flex items-start gap-4">
                <Gem size={18} className="mt-1 shrink-0" style={{ color: "var(--accent-gold)" }} />
                <div>
                  <h3 className="font-heading text-lg mb-2" style={{ color: "var(--text-primary)" }}>{item.title}</h3>
                  <p className="font-body text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{item.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 md:py-32 px-4" style={{ backgroundColor: "var(--bg-card)" }}>
        <div className="max-w-[1400px] mx-auto">
          <ScrollReveal>
            <h2 className="font-heading text-[clamp(2rem,4vw,3rem)] text-center mb-16" style={{ color: "var(--text-primary)" }}>
              Yang Mereka Rasakan
            </h2>
          </ScrollReveal>

          <div className="relative max-w-2xl mx-auto text-center">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center justify-center gap-1 mb-6">
                {Array.from({ length: testimonials[currentTestimonial].rating }).map((_, i) => (
                  <Star key={i} size={16} fill="var(--accent-gold)" style={{ color: "var(--accent-gold)" }} />
                ))}
              </div>
              <p className="font-quote text-xl md:text-2xl leading-relaxed mb-8" style={{ color: "var(--text-primary)" }}>
                "{testimonials[currentTestimonial].quote}"
              </p>
              <p className="font-body text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
                — {testimonials[currentTestimonial].name}
              </p>
            </motion.div>

            <div className="flex items-center justify-center gap-2 mt-10">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentTestimonial(i)}
                  className="w-2 h-2 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: i === currentTestimonial ? "var(--accent-gold)" : "var(--border-color)",
                  }}
                  data-testid={`testimonial-dot-${i}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-20 md:py-32 text-center">
        <ScrollReveal>
          <h2 className="font-heading text-2xl md:text-3xl mb-2" style={{ color: "var(--text-primary)" }}>
            @resnara.official
          </h2>
          <p className="font-body text-sm mb-10" style={{ color: "var(--text-secondary)" }}>
            Follow for daily inspiration
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-0">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="aspect-square group relative overflow-hidden cursor-pointer"
              style={{ background: `linear-gradient(${135 + i * 30}deg, var(--bg-card), var(--bg-elevated))` }}
            >
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ backgroundColor: "rgba(10,10,10,0.5)" }}>
                <span className="text-white text-lg">📷</span>
              </div>
            </div>
          ))}
        </div>

        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener"
          className="inline-block font-body text-sm mt-8 transition-colors duration-300 hover:opacity-70"
          style={{ color: "var(--accent-gold)" }}
        >
          Follow di Instagram →
        </a>
      </section>

      <Footer />
    </div>
  );
}
