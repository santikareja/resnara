"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Heart, MessageCircle, X } from "lucide-react";
import Link from "next/link";;

export function WhatsAppFAB() {
  const [isOpen, setIsOpen] = useState(false);

  const childButtons: Array<{ icon: typeof ShoppingBag; label: string; href: string; color: string; border?: string; external?: boolean }> = [
    { icon: ShoppingBag, label: "Keranjang", href: "/keranjang", color: "var(--accent-gold)" },
    { icon: Heart, label: "Wishlist", href: "/koleksi", color: "var(--bg-elevated)", border: "var(--accent-gold)" },
    { icon: MessageCircle, label: "Chat CS", href: "https://wa.me/6281200000000", color: "#25D366", external: true },
  ];

  return (
    <div className="fixed bottom-20 md:bottom-6 right-6 z-[9997] flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[-1]"
              style={{ backgroundColor: "rgba(10,10,10,0.4)" }}
              onClick={() => setIsOpen(false)}
            />
            {childButtons.map((btn, i) => (
              <motion.div
                key={btn.label}
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 400, damping: 25, delay: i * 0.05 }}
                className="flex items-center gap-3"
              >
                <span className="font-body text-xs px-3 py-1.5 rounded-sm" style={{ backgroundColor: "var(--bg-elevated)", color: "var(--text-primary)" }}>
                  {btn.label}
                </span>
                {btn.external ? (
                  <a
                    href={btn.href}
                    target="_blank"
                    rel="noopener"
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{
                      backgroundColor: btn.color,
                      border: btn.border ? `1px solid ${btn.border}` : "none",
                    }}
                    onClick={() => setIsOpen(false)}
                  >
                    <btn.icon size={20} color="white" />
                  </a>
                ) : (
                  <Link
                    href={btn.href}
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{
                      backgroundColor: btn.color,
                      border: btn.border ? `1px solid ${btn.border}` : "none",
                    }}
                    onClick={() => setIsOpen(false)}
                  >
                    <btn.icon size={20} style={{ color: btn.border ? "var(--accent-gold)" : "#0A0A0A" }} />
                  </Link>
                )}
              </motion.div>
            ))}
          </>
        )}
      </AnimatePresence>

      <div className="relative">
        <div
          className="absolute inset-0 rounded-full"
          style={{
            backgroundColor: "#25D366",
            animation: "pulse-ring 2s ease-out infinite",
          }}
        />
        <div
          className="absolute inset-0 rounded-full"
          style={{
            backgroundColor: "#25D366",
            animation: "pulse-ring 2s ease-out infinite 1s",
          }}
        />
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          animate={{
            rotate: isOpen ? 45 : 0,
            y: isOpen ? 0 : [0, -8, 0],
          }}
          transition={
            isOpen
              ? { duration: 0.3 }
              : { y: { duration: 3, repeat: Infinity, ease: "easeInOut" }, rotate: { duration: 0.3 } }
          }
          className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
          style={{ backgroundColor: "#25D366" }}
          data-testid="button-fab"
        >
          {isOpen ? <X size={22} color="white" /> : <MessageCircle size={22} color="white" />}
        </motion.button>
      </div>
    </div>
  );
}
