import type { Express } from "express";
import { createServer, type Server } from "http";

const products = [
  { id: 1, slug: "al-muluk-premium-abaya", name: "Al-Muluk Premium Abaya", price: 785000, category: "Premium" },
  { id: 2, slug: "an-nur-linen-abaya", name: "An-Nur Linen Abaya", price: 595000, category: "Earthy" },
  { id: 3, slug: "as-sunnah-formal-abaya", name: "As-Sunnah Formal Abaya", price: 895000, category: "Premium" },
  { id: 4, slug: "al-wafa-daily-abaya", name: "Al-Wafa Daily Abaya", price: 485000, category: "Daily" },
  { id: 5, slug: "set-al-wafa-complete", name: "Set Al-Wafa Complete", price: 799000, category: "Set Bundel" },
];

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/products", (_req, res) => {
    res.json(products);
  });

  app.get("/api/products/:slug", (req, res) => {
    const product = products.find((p) => p.slug === req.params.slug);
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  });

  app.post("/api/contact", (req, res) => {
    const { nama, email, pesan } = req.body;
    if (!nama || !email || !pesan) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    res.json({ success: true, message: "Pesan berhasil dikirim" });
  });

  return httpServer;
}
