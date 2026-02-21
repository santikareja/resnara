import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, Camera, Clock, ChevronDown } from "lucide-react";
import { useToastCustom } from "@/lib/toast-context";
import { Footer } from "@/components/footer";
import { usePageMeta } from "@/lib/use-page-meta";

const faqs = [
  {
    q: "Berapa lama pengiriman?",
    a: "2-4 hari kerja untuk Jabodetabek, 3-7 hari untuk luar Jawa.",
  },
  {
    q: "Bisa tukar ukuran?",
    a: "Bisa, dalam waktu 3 hari setelah diterima. Hubungi CS kami.",
  },
  {
    q: "Ada garansi produk?",
    a: "Garansi jahitan selama 30 hari sejak pembelian.",
  },
  {
    q: "Tersedia program reseller?",
    a: "Ya, hubungi kami via WhatsApp untuk info lengkap program reseller.",
  },
  {
    q: "Menerima custom order?",
    a: "Tersedia untuk pemesanan minimal 50 pcs. Konsultasi via WhatsApp.",
  },
];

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

export default function Kontak() {
  usePageMeta("Kontak | RESNARA", "Hubungi RESNARA untuk pertanyaan, pemesanan, atau kolaborasi.");
  const { showToast } = useToastCustom();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    whatsapp: "",
    topik: "",
    pesan: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nama || !formData.email || !formData.pesan) {
      showToast({ message: "Mohon lengkapi semua field", type: "error" });
      return;
    }
    showToast({ message: "Pesan berhasil dikirim!", type: "cart" });
    setFormData({ nama: "", email: "", whatsapp: "", topik: "", pesan: "" });
  };

  const inputStyle = {
    backgroundColor: "var(--bg-elevated)",
    borderColor: "var(--border-color)",
    color: "var(--text-primary)",
  };

  return (
    <div className="pt-14 md:pt-16 pb-14 md:pb-0">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="font-body text-xs mb-8" style={{ color: "var(--text-secondary)" }}>
          <Link href="/"><span className="hover:opacity-70 transition-opacity">Beranda</span></Link>
          <span className="mx-2">›</span>
          <span style={{ color: "var(--text-primary)" }}>Kontak</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 py-8">
          {/* Form */}
          <ScrollReveal>
            <div>
              <h1 className="font-heading text-3xl md:text-4xl mb-3" style={{ color: "var(--text-primary)" }}>
                Ada yang Bisa Kami Bantu?
              </h1>
              <p className="font-quote text-base mb-10" style={{ color: "var(--text-secondary)" }}>
                Kami siap membantu dengan sepenuh hati.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="font-body text-xs uppercase tracking-wider block mb-2" style={{ color: "var(--text-secondary)" }}>
                    Nama
                  </label>
                  <input
                    type="text"
                    value={formData.nama}
                    onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                    className="w-full px-4 py-3 font-body text-sm border outline-none transition-colors duration-300 focus:border-[var(--accent-gold)]"
                    style={inputStyle}
                    data-testid="input-nama"
                  />
                </div>
                <div>
                  <label className="font-body text-xs uppercase tracking-wider block mb-2" style={{ color: "var(--text-secondary)" }}>
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 font-body text-sm border outline-none transition-colors duration-300 focus:border-[var(--accent-gold)]"
                    style={inputStyle}
                    data-testid="input-email"
                  />
                </div>
                <div>
                  <label className="font-body text-xs uppercase tracking-wider block mb-2" style={{ color: "var(--text-secondary)" }}>
                    No. WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    className="w-full px-4 py-3 font-body text-sm border outline-none transition-colors duration-300 focus:border-[var(--accent-gold)]"
                    style={inputStyle}
                    data-testid="input-whatsapp"
                  />
                </div>
                <div>
                  <label className="font-body text-xs uppercase tracking-wider block mb-2" style={{ color: "var(--text-secondary)" }}>
                    Topik
                  </label>
                  <select
                    value={formData.topik}
                    onChange={(e) => setFormData({ ...formData, topik: e.target.value })}
                    className="w-full px-4 py-3 font-body text-sm border outline-none cursor-pointer transition-colors duration-300 focus:border-[var(--accent-gold)]"
                    style={inputStyle}
                    data-testid="select-topik"
                  >
                    <option value="">Pilih topik</option>
                    <option value="produk">Pertanyaan Produk</option>
                    <option value="pesanan">Status Pesanan</option>
                    <option value="retur">Pengembalian</option>
                    <option value="kerjasama">Kerjasama</option>
                    <option value="lainnya">Lainnya</option>
                  </select>
                </div>
                <div>
                  <label className="font-body text-xs uppercase tracking-wider block mb-2" style={{ color: "var(--text-secondary)" }}>
                    Pesan
                  </label>
                  <textarea
                    rows={4}
                    value={formData.pesan}
                    onChange={(e) => setFormData({ ...formData, pesan: e.target.value })}
                    className="w-full px-4 py-3 font-body text-sm border outline-none resize-none transition-colors duration-300 focus:border-[var(--accent-gold)]"
                    style={inputStyle}
                    data-testid="textarea-pesan"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full h-12 font-body text-sm uppercase tracking-wider font-medium transition-all duration-300 hover:brightness-110"
                  style={{ backgroundColor: "var(--accent-gold)", color: "#0A0A0A" }}
                  data-testid="button-kirim"
                >
                  Kirim Pesan →
                </button>
              </form>
            </div>
          </ScrollReveal>

          {/* Info + FAQ */}
          <ScrollReveal>
            <div className="space-y-10">
              <div className="space-y-6">
                {[
                  { icon: Phone, text: "+62 812-XXXX-XXXX (WhatsApp)" },
                  { icon: Mail, text: "hello@resnara.id" },
                  { icon: Camera, text: "@resnara.official" },
                  { icon: Clock, text: "Senin–Jumat 08.00–17.00 WIB" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <item.icon size={18} style={{ color: "var(--accent-gold)" }} />
                    <span className="font-body text-sm" style={{ color: "var(--text-primary)" }}>{item.text}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-0">
                <h3 className="font-heading text-lg mb-4" style={{ color: "var(--text-primary)" }}>
                  Pertanyaan Umum
                </h3>
                {faqs.map((faq, i) => (
                  <div key={i} className="border-b" style={{ borderColor: "var(--border-color)" }}>
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between py-4 text-left"
                      data-testid={`faq-${i}`}
                    >
                      <span className="font-body text-sm" style={{ color: "var(--text-primary)" }}>{faq.q}</span>
                      <motion.div
                        animate={{ rotate: openFaq === i ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown size={16} style={{ color: "var(--text-secondary)" }} />
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {openFaq === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="font-body text-sm pb-4" style={{ color: "var(--text-secondary)" }}>
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <Footer />
    </div>
  );
}
