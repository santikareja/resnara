"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
  showOverlay?: boolean;
  overlayText?: string;
  onClick?: () => void;
  reducedIntensity?: boolean;
}

export function ProductImage({
  src,
  alt,
  className = "",
  aspectRatio = "3/4",
  showOverlay = true,
  overlayText = "Lihat Detail →",
  onClick,
  reducedIntensity = false,
}: ProductImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const stiffness = reducedIntensity ? 200 : 300;
  const damping = reducedIntensity ? 40 : 30;

  const xSpring = useSpring(x, { stiffness, damping });
  const ySpring = useSpring(y, { stiffness, damping });
  const rotateX = useTransform(ySpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(xSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

  const isTouchDevice = typeof window !== "undefined" && "ontouchstart" in window;

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isTouchDevice) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / rect.width - 0.5);
    y.set(mouseY / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`group relative cursor-pointer ${className}`}
      style={{
        rotateX: isTouchDevice ? 0 : rotateX,
        rotateY: isTouchDevice ? 0 : rotateY,
        transformStyle: "preserve-3d",
        perspective: "1000px",
        aspectRatio,
      }}
    >
      <div
        className="w-full h-full overflow-hidden"
        style={{ borderRadius: "2px" }}
      >
        <motion.img
          src={src}
          alt={alt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
        {showOverlay && (
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500 flex items-center justify-center backdrop-blur-0 group-hover:backdrop-blur-[4px]">
            <span className="font-heading text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-sm tracking-wider">
              {overlayText}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
