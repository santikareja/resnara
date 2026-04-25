"use client";

import { useRef } from "react";
import Link from "next/link";;
import { motion, useScroll, useTransform } from "framer-motion";
import { Heart, Shield, Sparkles } from "lucide-react";
import { Footer } from "@/components/footer";
import { usePageMeta } from "@/lib/use-page-meta";

function ScrollReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Tentang() {
  usePageMeta(
    "Tentang | RESNARA",
    "Kisah di balik RESNARA. Brand gamis syar'i premium yang lahir dari cinta akan kesederhanaan dan keanggunan."
  );

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const stats = [
    { value: "2000+", label: "Items Terjual" },
    { value: "98%", label: "Kepuasan Pelanggan" },
    { value: "50+", label: "Kota Terlayani" },
  ];

  const values = [
    {
      icon: Heart,
      title: "Komitmen Syar'i",
      description: "Setiap desain kami lahir dari pemahaman mendalam tentang syariat. Kami memastikan setiap gamis benar-benar menutup aurat dengan sempurna.",
    },
    {
      icon: Shield,
      title: "Kualitas Premium",
      description: "Bahan pilihan terbaik, jahitan presisi, dan quality control ketat di setiap tahap produksi untuk hasil yang memuaskan.",
    },
    {
      icon: Sparkles,
      title: "Kepercayaan Pelanggan",
      description: "Ribuan muslimah telah mempercayakan kebutuhan busana mereka kepada kami. Kepuasan mereka adalah prioritas utama.",
    },
  ];

  return (
    <div className="pb-14 md:pb-0">
      <section
        ref={heroRef}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <img
            src="/images/about-hero.png"
            alt="Tentang RESNARA"
            className="w-full h-full object-cover scale-110"
          />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.45) 50%, rgba(0,0,0,0.7) 100%)",
            }}
          />
        </motion.div>

        <motion.div className="relative z-10 text-center px-4" style={{ opacity: heroOpacity }}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="font-body text-xs uppercase tracking-[6px] mb-6"
            style={{ color: "var(--accent-gold)" }}
          >
            Our Story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="font-heading text-[clamp(3rem,8vw,7rem)] leading-[0.9]"
            style={{ color: "#F5F0E8" }}
          >
            Tentang RESNARA
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="h-[2px] w-24 gold-gradient mx-auto mt-8"
          />
        </motion.div>
      </section>

      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-24 md:py-40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <ScrollReveal>
            <div>
              <p
                className="font-quote text-[clamp(1.5rem,3vw,2.5rem)] leading-relaxed"
                style={{ color: "var(--text-primary)" }}
              >
                "RESNARA lahir dari satu keyakinan sederhana — bahwa muslimah yang taat berhak tampil anggun tanpa mengorbankan prinsip syar'i mereka."
              </p>
              <div className="h-[2px] w-16 gold-gradient mt-8" />
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="grid grid-cols-1 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  className="glass-card p-6 md:p-8 text-center"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                >
                  <span
                    className="font-heading text-[clamp(2rem,4vw,3.5rem)] block gold-text"
                  >
                    {stat.value}
                  </span>
                  <span
                    className="font-body text-xs uppercase tracking-[3px] mt-2 block"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-24 md:py-32" style={{ backgroundColor: "var(--bg-card)" }}>
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p
                className="font-body text-xs uppercase tracking-[5px] mb-4"
                style={{ color: "var(--accent-gold)" }}
              >
                Nilai Kami
              </p>
              <h2
                className="font-heading text-[clamp(2rem,4vw,3.5rem)]"
                style={{ color: "var(--text-primary)" }}
              >
                Yang Kami Yakini
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {values.map((value, i) => (
              <ScrollReveal key={i}>
                <motion.div
                  className="glass-card p-8 md:p-10 text-center"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                >
                  <div
                    className="w-14 h-14 mx-auto mb-6 flex items-center justify-center rounded-full"
                    style={{ backgroundColor: "var(--bg-elevated)" }}
                  >
                    <value.icon size={24} style={{ color: "var(--accent-gold)" }} />
                  </div>
                  <h3
                    className="font-heading text-xl md:text-2xl mb-4"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {value.title}
                  </h3>
                  <p
                    className="font-body text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {value.description}
                  </p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32" style={{ backgroundColor: "var(--bg-primary)" }}>
        <div className="max-w-[900px] mx-auto px-4 md:px-8 text-center">
          <ScrollReveal>
            <div className="h-[2px] w-20 gold-gradient mx-auto mb-12" />
            <p
              className="font-quote text-[clamp(1.8rem,4vw,3rem)] leading-relaxed mb-6"
              style={{ color: "var(--text-primary)" }}
            >
              "Sesungguhnya Allah itu indah dan menyukai keindahan"
            </p>
            <p
              className="font-body text-xs uppercase tracking-[4px]"
              style={{ color: "var(--text-secondary)" }}
            >
              HR. Muslim
            </p>
            <div className="h-[2px] w-20 gold-gradient mx-auto mt-12" />
          </ScrollReveal>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 text-center">
          <ScrollReveal>
            <h2
              className="font-heading text-[clamp(2rem,4vw,3rem)] mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              Temukan Koleksi Kami
            </h2>
            <p
              className="font-body text-sm mb-10 max-w-md mx-auto"
              style={{ color: "var(--text-secondary)" }}
            >
              Jelajahi rangkaian gamis syar'i premium yang dirancang untuk menemani setiap langkah ibadah Anda.
            </p>
            <Link href="/koleksi">
              <span
                className="inline-block px-10 py-4 font-body text-sm uppercase tracking-[3px] font-medium gold-gradient cursor-pointer transition-all duration-300 hover:brightness-110"
                style={{ color: "#0A0A0A" }}
                data-testid="button-jelajahi-koleksi"
              >
                Jelajahi Koleksi
              </span>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
