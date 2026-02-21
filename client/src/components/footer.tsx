import { Link } from "wouter";
import { SiInstagram, SiTiktok, SiWhatsapp } from "react-icons/si";

export function Footer() {
  return (
    <footer
      className="border-t"
      style={{
        backgroundColor: "var(--bg-card)",
        borderColor: "var(--border-color)",
      }}
    >
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          <div className="space-y-6">
            <h2 className="font-heading text-3xl tracking-wider" style={{ color: "var(--text-primary)" }}>
              RESNARA
            </h2>
            <p className="font-body text-sm" style={{ color: "var(--text-secondary)" }}>
              Gamis Syar'i Premium · Jakarta
            </p>
            <div className="flex items-center gap-5">
              <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram" data-testid="link-instagram">
                <SiInstagram size={18} style={{ color: "var(--text-secondary)" }} className="hover:opacity-70 transition-opacity" />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener" aria-label="TikTok" data-testid="link-tiktok">
                <SiTiktok size={18} style={{ color: "var(--text-secondary)" }} className="hover:opacity-70 transition-opacity" />
              </a>
              <a href="https://wa.me/6281200000000" target="_blank" rel="noopener" aria-label="WhatsApp" data-testid="link-whatsapp">
                <SiWhatsapp size={18} style={{ color: "var(--text-secondary)" }} className="hover:opacity-70 transition-opacity" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              {[
                { href: "/koleksi", label: "Koleksi" },
                { href: "/tentang", label: "Tentang" },
                { href: "/kontak", label: "Kontak" },
              ].map((link) => (
                <Link key={link.href} href={link.href}>
                  <span className="block font-body text-sm transition-colors duration-300 hover:opacity-70" style={{ color: "var(--text-secondary)" }}>
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
            <div className="space-y-4">
              {["Panduan Ukuran", "FAQ", "Kontak"].map((label) => (
                <Link key={label} href="/kontak">
                  <span className="block font-body text-sm transition-colors duration-300 hover:opacity-70" style={{ color: "var(--text-secondary)" }}>
                    {label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="border-t py-6 px-4 md:px-8"
        style={{ borderColor: "var(--border-color)" }}
      >
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          <span className="font-body text-xs" style={{ color: "var(--text-secondary)" }}>
            © 2026 Resnara
          </span>
          <div className="flex items-center gap-3">
            <span className="font-body text-[10px] uppercase tracking-widest" style={{ color: "var(--text-secondary)" }}>
              BCA · Mandiri · GoPay · OVO
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
