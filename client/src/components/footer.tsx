import { Link } from "wouter";
import { Instagram, Music, MessageCircle } from "lucide-react";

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

      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div className="space-y-4">
            <Link href="/">
              <span
                className="font-heading text-3xl tracking-wider cursor-pointer"
                style={{ color: "var(--text-primary)" }}
                data-testid="link-footer-brand"
              >
                RESNARA
              </span>
            </Link>
            <p className="font-body text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Gamis Syar'i Premium untuk muslimah yang mengutamakan ketaatan dan keanggunan sejati.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-heading text-lg" style={{ color: "var(--text-primary)" }}>
              Menu
            </h4>
            <div className="space-y-3">
              {quickLinks.map((link) => (
                <Link key={link.label} href={link.href}>
                  <span
                    className="block font-body text-sm cursor-pointer transition-opacity duration-300 hover:opacity-70"
                    style={{ color: "var(--text-secondary)" }}
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-heading text-lg" style={{ color: "var(--text-primary)" }}>
              Bantuan
            </h4>
            <div className="space-y-3">
              {helpLinks.map((link) => (
                <Link key={link.label} href={link.href}>
                  <span
                    className="block font-body text-sm cursor-pointer transition-opacity duration-300 hover:opacity-70"
                    style={{ color: "var(--text-secondary)" }}
                    data-testid={`link-footer-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-heading text-lg" style={{ color: "var(--text-primary)" }}>
              Ikuti Kami
            </h4>
            <div className="space-y-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 font-body text-sm cursor-pointer transition-opacity duration-300 hover:opacity-70"
                  style={{ color: "var(--text-secondary)" }}
                  data-testid={`link-footer-${link.label.toLowerCase()}`}
                >
                  <link.icon size={16} style={{ color: "var(--accent-gold)" }} />
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="border-t py-6 px-4 md:px-8"
        style={{ borderColor: "var(--border-color)" }}
      >
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="font-body text-xs" style={{ color: "var(--text-secondary)" }}>
            2026 RESNARA. All rights reserved.
          </span>
          <span className="font-body text-xs tracking-wider" style={{ color: "var(--text-secondary)" }}>
            BCA / Mandiri / GoPay / OVO
          </span>
        </div>
      </div>
    </footer>
  );
}
