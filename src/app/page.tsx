"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ProductImage } from "@/components/product-image";
import { products, testimonials, formatPrice } from "@/lib/data";
import { ChevronDown, Star, Shield, Gem, Award, ArrowRight } from "lucide-react";
import { Footer } from "@/components/footer";
import { usePageMeta } from "@/lib/use-page-meta";

const featured = products.filter((p) => [1, 2, 5].includes(p.id));
const newArrivals = products.filter((p) => [3, 6, 7, 8].includes(p.id));

function ScrollReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  usePageMeta(
    "RESNARA | Premium Syar'i Fashion",
    "Gamis syar'i premium untuk muslimah modern. Dibuat dengan bahan terbaik dan detail yang sempurna."
  );

  const [emblaRef] = useEmblaCarousel({ dragFree: true, containScroll: "trimSnaps" });

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroScroll, [0, 1], [0, -200]);
  const heroOpacity = useTransform(heroScroll, [0, 0.8], [1, 0]);

  const brandPromises = [
    {
      icon: Shield,
      title: "Syar'i Sejati",
      desc: "Longgar, menutup sempurna, tidak menerawang. Sesuai tuntunan syar'i tanpa kompromi.",
    },
    {
      icon: Gem,
      title: "Bahan Premium",
      desc: "Crepe Turki, linen import, dan satin pilihan untuk kenyamanan sepanjang hari.",
    },
    {
      icon: Award,
      title: "Jaminan Kualitas",
      desc: "7 tahap quality check sebelum dikirim. Kepuasan Anda adalah prioritas kami.",
    },
  ];

  return (
    <div className="pb-14 md:pb-0">
      {/* HERO */}
      <section
        ref={heroRef}
        className="relative h-screen overflow-hidden flex items-center justify-center"
      >
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <img
            src="/images/hero-main.png"
            alt="Resnara Hero"
            className="w-full h-[120%] object-cover"
            loading="lazy"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.5) 40%, rgba(0,0,0,0.8) 80%, rgba(0,0,0,0.95) 100%)",
            }}
          />
        </motion.div>

        <motion.div
          className="relative z-10 text-center px-4"
          style={{ opacity: heroOpacity }}
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-body text-[10px] md:text-xs uppercase tracking-[0.4em] mb-6"
            style={{ color: "var(--accent-gold)" }}
          >
            Premium Syar'i Fashion
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading leading-[0.95] mb-6"
            style={{
              fontSize: "clamp(4rem, 12vw, 10rem)",
              color: "#F5F0E8",
            }}
          >
            RESNARA
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ delay: 0.9, duration: 1, ease: "easeOut" }}
            className="font-quote text-lg md:text-2xl mb-12"
            style={{ color: "rgba(245,240,232,0.8)" }}
          >
            Keindahan yang Mengundang Ridha-Nya
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link href="/koleksi">
              <span
                className="inline-block px-10 py-4 font-body text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 cursor-pointer hover:shadow-[0_0_20px_rgba(202,138,4,0.3)] hover:-translate-y-1"
                style={{
                  backgroundColor: "var(--accent-gold)",
                  color: "#0A0A0A",
                }}
                data-testid="button-lihat-koleksi"
              >
                Jelajahi Koleksi
              </span>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span
            className="font-body text-[10px] uppercase tracking-[0.3em]"
            style={{ color: "rgba(245,240,232,0.4)" }}
          >
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown size={16} style={{ color: "rgba(245,240,232,0.4)" }} />
          </motion.div>
        </motion.div>
      </section>

      {/* MARQUEE BANNER */}
      <section
        className="py-6 md:py-8 overflow-hidden"
        style={{ backgroundColor: "var(--bg-elevated)" }}
      >
        <div
          className="flex whitespace-nowrap"
          style={{ animation: "marquee 60s linear infinite" }}
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className="font-body text-sm md:text-base uppercase mx-6"
              style={{
                color: "var(--accent-gold)",
                letterSpacing: "0.3em",
              }}
            >
              SYAR'I / PREMIUM / AMANAH / INDONESIA / RESNARA /&nbsp;
            </span>
          ))}
        </div>
      </section>

      {/* FEATURED COLLECTION */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-20 md:py-32">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p
              className="font-body text-[10px] md:text-xs uppercase tracking-[0.3em] mb-3"
              style={{ color: "var(--accent-gold)" }}
            >
              Pilihan Terbaik
            </p>
            <h2
              className="font-heading text-[clamp(2rem,5vw,3.5rem)]"
              style={{ color: "var(--text-primary)" }}
            >
              Koleksi Pilihan
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {featured.map((product, i) => (
            <ScrollReveal key={product.id} delay={i * 0.15}>
              <Link href={`/produk/${product.slug}`}>
                <div
                  className="group relative cursor-pointer overflow-hidden"
                  data-testid={`card-featured-${product.id}`}
                >
                  <div className="relative" style={{ aspectRatio: "3/4" }}>
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0 transition-opacity duration-400"
                      style={{
                        background:
                          "linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.7) 100%)",
                      }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 glass">
                      <h3
                        className="font-heading text-lg md:text-xl mb-1"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {product.name}
                      </h3>
                      <p
                        className="font-body text-sm font-semibold mb-3"
                        style={{ color: "var(--accent-gold)" }}
                      >
                        {formatPrice(product.price)}
                      </p>
                      <span
                        className="font-body text-xs uppercase tracking-[0.2em] inline-flex items-center gap-1 transition-all duration-300 group-hover:gap-2 cursor-pointer"
                        style={{ color: "var(--accent-gold)" }}
                        data-testid={`link-lihat-${product.id}`}
                      >
                        Lihat <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* QUOTE SECTION */}
      <section
        className="py-20 md:py-32 px-4"
        style={{ backgroundColor: "var(--bg-card)" }}
      >
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center">
            <div
              className="w-24 h-[1px] mx-auto mb-10 gold-gradient"
              style={{ opacity: 0.6 }}
            />
            <p
              className="font-heading text-[clamp(1.6rem,4vw,2.8rem)] leading-relaxed mb-4 select-none"
              style={{ color: "var(--accent-gold)" }}
              dir="rtl"
            >
              يُدْنِينَ عَلَيْهِنَّ مِن جَلَابِيبِهِنَّ
            </p>
            <p
              className="font-quote text-base md:text-lg mt-6"
              style={{ color: "var(--text-secondary)" }}
            >
              QS. Al-Ahzab: 59
            </p>
            <div
              className="w-24 h-[1px] mx-auto mt-10 gold-gradient"
              style={{ opacity: 0.6 }}
            />
          </div>
        </ScrollReveal>
      </section>

      {/* NEW ARRIVALS */}
      <section className="py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-12">
              <div>
                <p
                  className="font-body text-[10px] md:text-xs uppercase tracking-[0.3em] mb-3"
                  style={{ color: "var(--accent-gold)" }}
                >
                  Koleksi Terbaru
                </p>
                <h2
                  className="font-heading text-[clamp(2rem,5vw,3.5rem)]"
                  style={{ color: "var(--text-primary)" }}
                >
                  Yang Baru
                </h2>
              </div>
              <Link href="/koleksi">
                <span
                  className="font-body text-xs uppercase tracking-[0.2em] cursor-pointer transition-opacity duration-300 hover:opacity-70 hidden md:inline-flex items-center gap-2"
                  style={{ color: "var(--accent-gold)" }}
                  data-testid="link-lihat-semua"
                >
                  Lihat Semua <ArrowRight size={14} />
                </span>
              </Link>
            </div>
          </ScrollReveal>
        </div>

        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          <div className="overflow-hidden cursor-grab active:cursor-grabbing pb-4 -mx-4 px-4 md:mx-0 md:px-0" ref={emblaRef}>
            <div className="flex gap-5 md:gap-6 touch-pan-y" style={{ touchAction: "pan-y pinch-zoom" }}>
              {newArrivals.map((product, i) => (
                <Link
                  key={product.id}
                  href={`/produk/${product.slug}`}
                  className="flex-shrink-0 w-[72vw] md:w-[calc(25%-18px)]"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-5%" }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
                    className="group"
                    data-testid={`card-new-${product.id}`}
                  >
                    <div
                      className="relative overflow-hidden mb-4 rounded-sm"
                      style={{ aspectRatio: "3/4" }}
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      {product.badge && (
                        <span
                          className="absolute top-3 left-3 px-3 py-1 font-body text-[10px] uppercase tracking-wider font-semibold z-10 shadow-sm"
                          style={{
                            backgroundColor: "var(--accent-gold)",
                            color: "#0A0A0A",
                          }}
                        >
                          {product.badge}
                        </span>
                      )}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500 flex items-center justify-center">
                        <span
                          className="font-body text-xs uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:translate-y-0 translate-y-4"
                          style={{ color: "#F5F0E8" }}
                        >
                          Lihat Detail
                        </span>
                      </div>
                    </div>
                    <h3
                      className="font-heading text-lg md:text-xl mb-1"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {product.name}
                    </h3>
                    <p
                      className="font-body text-sm font-semibold tracking-wide"
                      style={{ color: "var(--accent-gold)" }}
                    >
                      {formatPrice(product.price)}
                    </p>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BRAND PROMISE */}
      <section className="py-20 md:py-32 px-4">
        <div className="max-w-[1400px] mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2
                className="font-heading text-[clamp(2rem,5vw,3.5rem)]"
                style={{ color: "var(--text-primary)" }}
              >
                Kenapa Resnara
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {brandPromises.map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.15}>
                <div
                  className="glass-card p-8 md:p-10 text-center"
                  data-testid={`card-promise-${i}`}
                >
                  <div
                    className="w-14 h-14 mx-auto mb-6 flex items-center justify-center rounded-full"
                    style={{
                      border: "1px solid var(--accent-gold)",
                      color: "var(--accent-gold)",
                    }}
                  >
                    <item.icon size={24} strokeWidth={1.5} />
                  </div>
                  <h3
                    className="font-heading text-xl mb-3"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="font-body text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {item.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section
        className="py-20 md:py-32 px-4"
        style={{ backgroundColor: "var(--bg-card)" }}
      >
        <div className="max-w-[1400px] mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p
                className="font-body text-[10px] md:text-xs uppercase tracking-[0.3em] mb-3"
                style={{ color: "var(--accent-gold)" }}
              >
                Testimoni
              </p>
              <h2
                className="font-heading text-[clamp(2rem,5vw,3.5rem)]"
                style={{ color: "var(--text-primary)" }}
              >
                Dari Mereka yang Percaya
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.slice(0, 3).map((t, i) => (
              <ScrollReveal key={t.id} delay={i * 0.15}>
                <div
                  className="glass-card p-8"
                  data-testid={`card-testimonial-${t.id}`}
                >
                  <div className="flex items-center gap-1 mb-5">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star
                        key={j}
                        size={14}
                        fill="var(--accent-gold)"
                        style={{ color: "var(--accent-gold)" }}
                      />
                    ))}
                  </div>
                  <p
                    className="font-quote text-lg md:text-xl leading-relaxed mb-6"
                    style={{ color: "var(--text-primary)" }}
                  >
                    "{t.quote}"
                  </p>
                  <div
                    className="w-8 h-[1px] mb-4"
                    style={{ backgroundColor: "var(--accent-gold)", opacity: 0.4 }}
                  />
                  <p
                    className="font-body text-sm font-medium"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {t.name}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA INSTAGRAM */}
      <section className="py-20 md:py-32 px-4 gold-gradient">
        <ScrollReveal>
          <div className="max-w-2xl mx-auto text-center">
            <h2
              className="font-heading text-[clamp(2rem,5vw,3rem)] mb-4"
              style={{ color: "#0A0A0A" }}
            >
              Ikuti Perjalanan Kami
            </h2>
            <p
              className="font-body text-sm md:text-base mb-8"
              style={{ color: "rgba(10,10,10,0.7)" }}
            >
              Dapatkan inspirasi gaya syar'i terbaru dan update koleksi langsung
              di Instagram.
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-4 font-body text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 cursor-pointer hover:brightness-110 hover:-translate-y-0.5"
              style={{
                backgroundColor: "#0A0A0A",
                color: "#F5F0E8",
              }}
              data-testid="link-follow-instagram"
            >
              @resnara.official
            </a>
          </div>
        </ScrollReveal>
      </section>

      <Footer />
    </div>
  );
}
