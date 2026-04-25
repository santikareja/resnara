"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface Toast {
  id: number;
  message: string;
  type: "cart" | "wishlist" | "remove" | "error" | "warning";
  action?: { label: string; onClick: () => void };
}

interface ToastContextType {
  showToast: (toast: Omit<Toast, "id">) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

const dotColors: Record<Toast["type"], string> = {
  cart: "#A8882A",
  wishlist: "#D4A0A0",
  remove: "#8A7D72",
  error: "#8B4444",
  warning: "#B8860B",
};

let toastId = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((toast: Omit<Toast, "id">) => {
    const id = ++toastId;
    setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-6 md:bottom-6 z-[10000] flex flex-col-reverse gap-2 items-center md:items-end pointer-events-none">
        <AnimatePresence mode="popLayout">
          {toasts.map((toast, i) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1 - (toasts.length - 1 - i) * 0.03,
              }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="pointer-events-auto flex items-center gap-3 px-5 py-3 rounded-full border border-[var(--border-color)] backdrop-blur-xl"
              style={{
                background: "var(--toast-bg)",
                borderColor: "var(--border-color)",
              }}
            >
              <div
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: dotColors[toast.type] }}
              />
              <span className="text-sm font-sans whitespace-nowrap" style={{ color: "var(--text-primary)" }}>
                {toast.message}
              </span>
              {toast.action && (
                <button
                  onClick={toast.action.onClick}
                  className="text-xs font-semibold uppercase tracking-wider ml-2 flex-shrink-0"
                  style={{ color: "var(--accent-gold)" }}
                >
                  {toast.action.label}
                </button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToastCustom() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToastCustom must be used within ToastProvider");
  return context;
}
