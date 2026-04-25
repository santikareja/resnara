"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Instagram, Music, MessageCircle } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-10%" }
};

export function Footer() {
  const quickLinks = [
    { href: "/koleksi", label: "Koleksi" },
    { href: "/tentang", label: "Tentang" },
    { href: "/kontak", label: "Kontak" },
    { href: "/kontak", label: "Panduan Ukuran" },
  ];

  const helpLinks = [
    { href: "/kontak", label: "FAQ" },
    { href: "/kontak", label: "Pengiriman" },
    { href: "/kontak", label: "Pengembalian" },
  ];

  const socialLinks = [
    { href: "https://instagram.com/resnara.official", label: "Instagram", icon: Instagram },
    { href: "https://tiktok.com/@resnara", label: "TikTok", icon: Music },
    { href: "https://wa.me/6281200000000", label: "WhatsApp", icon: MessageCircle },
  ];

  return (
    <footer style={{ backgroundColor: "var(--bg-card)" }}>
      <div className="h-[2px] gold-gradient" />

      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          <motion.div 
            {...fadeUp} transition={{ duration: 0.6 }} 
            className="space-y-6"
          >
            <Link href="/">
              <span
                className="font-heading text-4xl tracking-wider cursor-pointer"
                style={{ color: "var(--text-primary)" }}
                data-testid="link-footer-brand"
              >
                RESNARA
              </span>
            </Link>
            <p className="font-body text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Gamis Syar'i Premium untuk muslimah yang mengutamakan ketaatan dan keanggunan sejati.
            </p>
          </motion.div>

          <motion.div 
            {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <h4 className="font-heading text-xl tracking-wide" style={{ color: "var(--text-primary)" }}>
              Menu
            </h4>
            <div className="space-y-4">
              {quickLinks.map((link) => (
                <Link key={link.label} href={link.href}>
                  <span
                    className="block font-body text-sm cursor-pointer transition-all duration-300 hover:translate-x-1"
                    style={{ color: "var(--text-secondary)" }}
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div 
            {...fadeUp} transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h4 className="font-heading text-xl tracking-wide" style={{ color: "var(--text-primary)" }}>
              Bantuan
            </h4>
            <div className="space-y-4">
              {helpLinks.map((link) => (
                <Link key={link.label} href={link.href}>
                  <span
                    className="block font-body text-sm cursor-pointer transition-all duration-300 hover:translate-x-1"
                    style={{ color: "var(--text-secondary)" }}
                    data-testid={`link-footer-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div 
            {...fadeUp} transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <h4 className="font-heading text-xl tracking-wide" style={{ color: "var(--text-primary)" }}>
              Ikuti Kami
            </h4>
            <div className="space-y-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 font-body text-sm cursor-pointer transition-all duration-300 hover:translate-x-1 hover:text-[var(--accent-gold)]"
                  style={{ color: "var(--text-secondary)" }}
                  data-testid={`link-footer-${link.label.toLowerCase()}`}
                >
                  <link.icon size={18} style={{ color: "var(--accent-gold)" }} />
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="border-t py-8 px-4 md:px-8"
        style={{ borderColor: "var(--border-color)" }}
      >
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-body text-xs tracking-wide" style={{ color: "var(--text-secondary)" }}>
            © 2026 RESNARA. All rights reserved.
          </span>
          <span className="font-body text-xs tracking-[0.2em] uppercase" style={{ color: "var(--text-secondary)" }}>
            BCA / Mandiri / GoPay / OVO
          </span>
        </div>
      </motion.div>
    </footer>
  );
}
