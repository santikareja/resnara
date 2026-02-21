import { useRef } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Footer } from "@/components/footer";
import { usePageMeta } from "@/lib/use-page-meta";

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

function CountUp({ target, suffix = "" }: { target: number | string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <span ref={ref} className="font-heading text-[clamp(2.5rem,5vw,4rem)]" style={{ color: "var(--text-primary)" }}>
      {isInView ? (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {target}{suffix}
        </motion.span>
      ) : (
        "0"
      )}
    </span>
  );
}

export default function Tentang() {
  usePageMeta("Tentang | RESNARA", "Kisah di balik RESNARA. Brand gamis syar'i premium yang lahir dari cinta akan kesederhanaan dan keanggunan.");
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -200]);

  const storyItems = [
    {
      num: "01",
      title: "Dari Garasi",
      text: "Dimulai dari satu kegelisahan: gamis yang benar-benar syar'i dan benar-benar premium.",
    },
    {
      num: "02",
      title: "Untuk Ukhti",
      text: "Ribuan muslimah ingin berpakaian karena taat, bukan karena tren. Resnara hadir untuk mereka.",
    },
    {
      num: "03",
      title: "Resnara",
      text: 'Terpenuhi (Resna) dan damai (Nara). Itulah yang ingin kami hadirkan.',
    },
  ];

  const stats = [
    { value: "234+", label: "Pesanan/Bulan" },
    { value: "5.0", label: "Rating Rata-rata" },
    { value: "100%", label: "Quality Checked" },
    { value: "7", label: "Tahap Produksi" },
  ];

  const values = [
    "Ittiba' As-Sunnah",
    "Jujur dalam Kualitas",
    "Premium Tanpa Ria'",
    "Pelayanan Seperti Ukhuwah",
  ];

  return (
    <div className="pb-14 md:pb-0">
      {/* Hero */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0"
          style={{ y: heroY }}
        >
          <div className="absolute inset-0" style={{
            background: "linear-gradient(135deg, #0A0A0A 0%, #1C1C1C 40%, #0A0A0A 100%)",
          }} />
        </motion.div>
        <div className="relative z-10 text-center px-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-body text-xs uppercase tracking-[4px] mb-6"
            style={{ color: "#A8882A" }}
          >
            OUR STORY
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="font-heading text-[clamp(3rem,7vw,6rem)]"
            style={{ color: "#F0EBE1" }}
          >
            Lahir dari Keyakinan.
          </motion.h1>
        </div>
      </section>

      {/* Brand Story */}
      <section className="max-w-[1000px] mx-auto px-4 md:px-8 py-24 md:py-40 space-y-24 md:space-y-32">
        {storyItems.map((item, i) => (
          <ScrollReveal key={i}>
            <div className="grid grid-cols-[60px_1fr] md:grid-cols-[120px_1fr] gap-6 md:gap-12 items-start">
              <span
                className="font-heading text-[clamp(3rem,8vw,6rem)] leading-none select-none"
                style={{ color: "var(--accent-gold)", opacity: 0.08 }}
              >
                {item.num}
              </span>
              <div className="pt-4">
                <h2 className="font-heading text-2xl md:text-3xl mb-4" style={{ color: "var(--text-primary)" }}>
                  {item.title}
                </h2>
                <p className="font-body text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {item.text}
                </p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </section>

      {/* Stats */}
      <section className="py-20 md:py-32" style={{ backgroundColor: "var(--bg-card)" }}>
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
            {stats.map((stat, i) => (
              <ScrollReveal key={i}>
                <div className="space-y-2">
                  <CountUp target={stat.value} />
                  <p className="font-body text-xs uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
                    {stat.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-20 md:py-32">
        <div className="grid grid-cols-2 gap-4 md:gap-6">
          {values.map((val, i) => (
            <ScrollReveal key={i}>
              <div
                className="aspect-square relative flex items-end p-6 md:p-8"
                style={{
                  background: `linear-gradient(${180 + i * 45}deg, var(--bg-card), var(--bg-elevated))`,
                }}
              >
                <h3 className="font-heading text-base md:text-xl" style={{ color: "var(--text-primary)" }}>
                  {val}
                </h3>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link href="/koleksi">
            <span
              className="inline-block px-8 py-3.5 font-body text-sm uppercase tracking-wider font-medium transition-all duration-300 hover:brightness-110"
              style={{ backgroundColor: "var(--accent-gold)", color: "#0A0A0A" }}
              data-testid="button-lihat-koleksi-tentang"
            >
              Lihat Koleksi Resnara →
            </span>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
