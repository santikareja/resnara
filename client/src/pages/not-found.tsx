import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <h1
          className="font-heading text-[clamp(6rem,15vw,12rem)] leading-none select-none"
          style={{ color: "var(--text-primary)", opacity: 0.12 }}
        >
          404
        </h1>
        <p className="font-body text-base mb-8 -mt-4" style={{ color: "var(--text-secondary)" }}>
          Halaman tidak ditemukan
        </p>
        <Link href="/">
          <span
            className="inline-block px-8 py-3.5 font-body text-sm uppercase tracking-wider font-medium transition-all duration-300 hover:brightness-110"
            style={{ backgroundColor: "var(--accent-gold)", color: "#0A0A0A" }}
            data-testid="button-kembali-beranda"
          >
            Kembali ke Beranda
          </span>
        </Link>
      </div>
    </div>
  );
}
