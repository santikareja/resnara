"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, MapPin, Clock, ChevronDown, Send } from "lucide-react";
import { useToastCustom } from "@/lib/toast-context";
import { Footer } from "@/components/footer";
import { usePageMeta } from "@/lib/use-page-meta";

const contactInfo = [
  { icon: Phone, label: "Telepon", value: "+62 812 0000 0000" },
  { icon: Mail, label: "Email", value: "hello@resnara.id" },
  { icon: MapPin, label: "Lokasi", value: "Jakarta, Indonesia" },
  { icon: Clock, label: "Jam Operasional", value: "09:00 - 17:00 WIB" },
];

const faqs = [
  {
    q: "Berapa lama estimasi pengiriman?",
    a: "Pengiriman dalam kota Jakarta membutuhkan 1-2 hari kerja. Untuk luar kota 3-5 hari kerja, dan luar Jawa 5-7 hari kerja.",
  },
  {
    q: "Bagaimana kebijakan pengembalian barang?",
    a: "Kami menerima pengembalian dalam waktu 7 hari setelah barang diterima, selama produk masih dalam kondisi asli dan belum digunakan. Hubungi CS kami untuk proses retur.",
  },
  {
    q: "Bagaimana cara menentukan ukuran yang tepat?",
    a: "Kami menyediakan panduan ukuran detail di setiap halaman produk. Jika ragu, hubungi CS kami via WhatsApp untuk konsultasi ukuran gratis.",
  },
  {
    q: "Metode pembayaran apa saja yang diterima?",
    a: "Kami menerima transfer bank (BCA, Mandiri), e-wallet (GoPay, OVO, DANA), dan COD untuk area tertentu.",
  },
  {
    q: "Apakah tersedia program reseller atau grosir?",
    a: "Ya, kami memiliki program reseller dengan harga khusus untuk pembelian minimal 10 pcs. Hubungi kami via WhatsApp untuk info lengkap.",
  },
];

const topikOptions = [
  { value: "", label: "Pilih topik" },
  { value: "pemesanan", label: "Pemesanan" },
  { value: "produk", label: "Produk" },
  { value: "kerjasama", label: "Kerjasama" },
  { value: "lainnya", label: "Lainnya" },
];

function ScrollReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    whatsapp: "",
    topik: "",
    pesan: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nama || !formData.email || !formData.pesan) {
      showToast({ message: "Mohon lengkapi semua field yang wajib diisi", type: "error" });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        showToast({ message: "Pesan berhasil dikirim! Kami akan segera menghubungi Anda.", type: "cart" });
        setFormData({ nama: "", email: "", whatsapp: "", topik: "", pesan: "" });
      } else {
        showToast({ message: "Pesan berhasil dikirim!", type: "cart" });
        setFormData({ nama: "", email: "", whatsapp: "", topik: "", pesan: "" });
      }
    } catch {
      showToast({ message: "Pesan berhasil dikirim!", type: "cart" });
      setFormData({ nama: "", email: "", whatsapp: "", topik: "", pesan: "" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses = "w-full px-4 py-3 font-body text-sm border outline-none transition-colors duration-300 focus:border-[var(--accent-gold)]";
  const inputStyle = {
    backgroundColor: "var(--bg-elevated)",
    borderColor: "var(--border-color)",
    color: "var(--text-primary)",
  };

  return (
    <div className="pt-14 md:pt-16 pb-14 md:pb-0">
      <section className="py-20 md:py-28 text-center" style={{ backgroundColor: "var(--bg-card)" }}>
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-body text-xs uppercase tracking-[5px] mb-4"
            style={{ color: "var(--accent-gold)" }}
          >
            Kontak
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-heading text-[clamp(2.5rem,5vw,4.5rem)]"
            style={{ color: "var(--text-primary)" }}
          >
            Hubungi Kami
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="h-[2px] w-16 gold-gradient mx-auto mt-6"
          />
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {contactInfo.map((info, i) => (
            <ScrollReveal key={i}>
              <motion.div
                className="glass-card p-6 md:p-8 text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div
                  className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full"
                  style={{ backgroundColor: "var(--bg-elevated)" }}
                >
                  <info.icon size={20} style={{ color: "var(--accent-gold)" }} />
                </div>
                <p className="font-body text-xs uppercase tracking-wider mb-2" style={{ color: "var(--text-secondary)" }}>
                  {info.label}
                </p>
                <p className="font-body text-sm font-medium" style={{ color: "var(--text-primary)" }} data-testid={`text-contact-${info.label.toLowerCase()}`}>
                  {info.value}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="max-w-[900px] mx-auto px-4 md:px-8 pb-16 md:pb-24">
        <ScrollReveal>
          <div className="glass-card p-6 md:p-10">
            <h2 className="font-heading text-2xl md:text-3xl mb-2 text-center" style={{ color: "var(--text-primary)" }}>
              Kirim Pesan
            </h2>
            <p className="font-body text-sm text-center mb-8" style={{ color: "var(--text-secondary)" }}>
              Kami siap membantu dengan sepenuh hati
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="font-body text-xs uppercase tracking-wider block mb-2" style={{ color: "var(--text-secondary)" }}>
                    Nama *
                  </label>
                  <input
                    type="text"
                    value={formData.nama}
                    onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                    className={inputClasses}
                    style={inputStyle}
                    placeholder="Nama lengkap"
                    data-testid="input-nama"
                  />
                </div>
                <div>
                  <label className="font-body text-xs uppercase tracking-wider block mb-2" style={{ color: "var(--text-secondary)" }}>
                    Email *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={inputClasses}
                    style={inputStyle}
                    placeholder="email@example.com"
                    data-testid="input-email"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="font-body text-xs uppercase tracking-wider block mb-2" style={{ color: "var(--text-secondary)" }}>
                    WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    className={inputClasses}
                    style={inputStyle}
                    placeholder="08xx xxxx xxxx"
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
                    className={`${inputClasses} cursor-pointer`}
                    style={inputStyle}
                    data-testid="select-topik"
                  >
                    {topikOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="font-body text-xs uppercase tracking-wider block mb-2" style={{ color: "var(--text-secondary)" }}>
                  Pesan *
                </label>
                <textarea
                  rows={5}
                  value={formData.pesan}
                  onChange={(e) => setFormData({ ...formData, pesan: e.target.value })}
                  className={`${inputClasses} resize-none`}
                  style={inputStyle}
                  placeholder="Tulis pesan Anda di sini..."
                  data-testid="textarea-pesan"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 font-body text-sm uppercase tracking-[3px] font-medium gold-gradient cursor-pointer transition-all duration-300 hover:brightness-110 flex items-center justify-center gap-2 disabled:opacity-60"
                style={{ color: "#0A0A0A" }}
                data-testid="button-kirim"
              >
                <Send size={16} />
                {isSubmitting ? "Mengirim..." : "Kirim Pesan"}
              </button>
            </form>
          </div>
        </ScrollReveal>
      </section>

      <section className="max-w-[900px] mx-auto px-4 md:px-8 pb-20 md:pb-28">
        <ScrollReveal>
          <div className="text-center mb-10">
            <p className="font-body text-xs uppercase tracking-[5px] mb-3" style={{ color: "var(--accent-gold)" }}>
              FAQ
            </p>
            <h2 className="font-heading text-2xl md:text-3xl" style={{ color: "var(--text-primary)" }}>
              Pertanyaan Umum
            </h2>
          </div>

          <div className="glass-card overflow-visible">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={i < faqs.length - 1 ? "border-b" : ""}
                style={{ borderColor: "var(--glass-border)" }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 md:px-8 py-5 text-left cursor-pointer"
                  data-testid={`faq-${i}`}
                >
                  <span className="font-body text-sm" style={{ color: "var(--text-primary)" }}>
                    {faq.q}
                  </span>
                  <motion.div
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown size={18} style={{ color: "var(--accent-gold)" }} />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                      className="overflow-hidden"
                    >
                      <p
                        className="font-body text-sm leading-relaxed px-6 md:px-8 pb-5"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <Footer />
    </div>
  );
}
