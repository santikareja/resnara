"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Loader() {
  const [show, setShow] = useState(() => {
    if (typeof window !== "undefined") {
      return !sessionStorage.getItem("resnara-loaded");
    }
    return false;
  });

  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(() => {
      sessionStorage.setItem("resnara-loaded", "1");
      setShow(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, [show]);

  const brandName = "RESNARA";

  return (
    <AnimatePresence>
      {show && (
        <>
          <motion.div
            className="fixed inset-0 z-[20000] flex items-center justify-center origin-top"
            style={{ backgroundColor: "var(--bg-primary)" }}
            initial={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0 }}
          >
            <div className="flex flex-col items-center gap-8">
              <svg
                width="120"
                height="160"
                viewBox="0 0 300 400"
                fill="none"
                className="overflow-visible"
              >
                <motion.g
                  transform="translate(150,200)"
                  stroke="var(--accent-gold)"
                  strokeWidth="1.5"
                  fill="none"
                >
                  <motion.path
                    d="M0,-120 C-15,-110 -25,-90 -30,-60 C-35,-30 -40,10 -45,50 C-50,90 -55,120 -60,150 C-55,155 -30,160 0,160 C30,160 55,155 60,150 C55,120 50,90 45,50 C40,10 35,-30 30,-60 C25,-90 15,-110 0,-120Z"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                  />
                  <motion.path
                    d="M-30,-60 C-45,-50 -60,-30 -70,0 C-75,20 -70,40 -55,50"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, ease: "easeInOut", delay: 0.3 }}
                  />
                  <motion.path
                    d="M30,-60 C45,-50 60,-30 70,0 C75,20 70,40 55,50"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, ease: "easeInOut", delay: 0.3 }}
                  />
                  <motion.ellipse
                    cx="0"
                    cy="-130"
                    rx="20"
                    ry="25"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, ease: "easeInOut", delay: 0.2 }}
                  />
                </motion.g>
              </svg>

              <div className="flex items-center gap-[2px]">
                {brandName.split("").map((letter, i) => (
                  <motion.span
                    key={i}
                    className="font-heading text-3xl md:text-4xl tracking-[0.3em]"
                    style={{ color: "var(--text-primary)" }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 + i * 0.08, duration: 0.4 }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>

              <motion.span
                className="text-sm font-heading"
                style={{ color: "var(--accent-gold)" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8, duration: 0.6 }}
              >
                بِسْمِ اللَّهِ
              </motion.span>
            </div>
          </motion.div>

          <motion.div
            className="fixed inset-0 z-[19999] origin-bottom"
            style={{ backgroundColor: "var(--bg-primary)" }}
            initial={{ y: "0%" }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0 }}
          />
        </>
      )}
    </AnimatePresence>
  );
}
