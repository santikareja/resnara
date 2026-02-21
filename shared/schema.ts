import { z } from "zod";

export const productSchema = z.object({
  id: z.number(),
  slug: z.string(),
  name: z.string(),
  price: z.number(),
  category: z.string(),
  badge: z.string().optional(),
  material: z.string(),
  color: z.string(),
  description: z.string(),
  specs: z.array(z.object({ icon: z.string(), text: z.string() })),
  sizes: z.array(z.string()),
  stock: z.number(),
  rating: z.number(),
  reviewCount: z.number(),
  soldCount: z.number(),
  images: z.array(z.string()),
});

export type Product = z.infer<typeof productSchema>;

export const cartItemSchema = z.object({
  productId: z.number(),
  size: z.string(),
  quantity: z.number(),
});

export type CartItem = z.infer<typeof cartItemSchema>;

export const contactFormSchema = z.object({
  nama: z.string().min(1, "Nama wajib diisi"),
  email: z.string().email("Email tidak valid"),
  whatsapp: z.string().min(10, "Nomor WhatsApp tidak valid"),
  topik: z.string().min(1, "Pilih topik"),
  pesan: z.string().min(1, "Pesan wajib diisi"),
});

export type ContactForm = z.infer<typeof contactFormSchema>;

export const testimonialSchema = z.object({
  id: z.number(),
  name: z.string(),
  rating: z.number(),
  quote: z.string(),
});

export type Testimonial = z.infer<typeof testimonialSchema>;
