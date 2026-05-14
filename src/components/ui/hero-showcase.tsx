import React, { useRef } from "react";
import { motion, useSpring, useMotionValue, useTransform } from "framer-motion";

const products = [
  {
    src: "/images/prod_fridge.jpg",
    name: "Chef Pro",
    className: "w-[55%] h-[55%] top-[0%] left-[0%] z-20",
    parallaxSpeed: 0.04
  },
  {
    src: "/images/prod_hub.jpg",
    name: "Smart Hub",
    className: "w-[45%] h-[45%] top-[10%] right-[0%] z-10",
    parallaxSpeed: -0.06
  },
  {
    src: "/images/prod_coffee.jpg",
    name: "Pro Brew",
    className: "w-[48%] h-[48%] bottom-[5%] left-[5%] z-30",
    parallaxSpeed: 0.08
  },
  {
    src: "/images/prod_vacuum.jpg",
    name: "V15 Detect",
    className: "w-[42%] h-[42%] bottom-[15%] right-[5%] z-20",
    parallaxSpeed: -0.03
  }
];

export const HeroShowcase = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 60 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full perspective-[2000px] pointer-events-auto"
    >
      {products.map((product, i) => (
        <ShowcaseItem 
          key={i} 
          product={product} 
          mouseX={smoothMouseX} 
          mouseY={smoothMouseY} 
        />
      ))}

      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-[radial-gradient(circle_at_center,rgba(184,115,51,0.05)_0%,transparent_70%)] blur-[100px] -z-10" />
    </div>
  );
};

const ShowcaseItem = ({ product, mouseX, mouseY }: { product: any, mouseX: any, mouseY: any }) => {
  const moveX = useTransform(mouseX, [-0.5, 0.5], [product.parallaxSpeed * 150, product.parallaxSpeed * -150]);
  const moveY = useTransform(mouseY, [-0.5, 0.5], [product.parallaxSpeed * 150, product.parallaxSpeed * -150]);
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [12, -12]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-12, 12]);

  return (
    <motion.div
      style={{
        x: moveX,
        y: moveY,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d"
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className={`absolute ${product.className} group pointer-events-auto`}
    >
      <div className="relative w-full h-full rounded-[2.5rem] md:rounded-[4rem] bg-[#151516]/60 backdrop-blur-2xl border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.5)] overflow-hidden transition-all duration-700 group-hover:bg-[#151516]/80 group-hover:border-[#B87333]/30">
        
        {/* Subtle Shine */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-transparent pointer-events-none" />
        
        {/* Image Container */}
        <div className="absolute inset-6 md:inset-10 flex items-center justify-center transform-gpu group-hover:scale-110 transition-transform duration-1000 ease-[0.16,1,0.3,1]">
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Inner Glow */}
            <div className="absolute inset-0 bg-[#B87333]/5 blur-[40px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <img 
              src={product.src} 
              alt={product.name}
              className="w-full h-full object-contain filter brightness-[0.9] contrast-[1.1] group-hover:brightness-100 transition-all duration-700 drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
            />
          </div>
        </div>

        {/* Product Tag */}
        <div className="absolute bottom-6 md:bottom-10 left-0 right-0 px-4 md:px-8 flex justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-700">
          <span className="text-[9px] uppercase tracking-[0.3em] font-black text-[#B87333] bg-black/40 backdrop-blur-xl px-5 py-2 rounded-full border border-white/10 shadow-xl">
            {product.name}
          </span>
        </div>

        {/* Corner Decor */}
        <div className="absolute top-8 left-8 w-4 h-4 border-t-2 border-l-2 border-[#B87333]/20 rounded-tl-lg group-hover:border-[#B87333]/50 transition-colors duration-500" />
      </div>

      {/* Dynamic Floor Shadow */}
      <motion.div 
        style={{ opacity: useTransform(mouseX, [-0.5, 0.5], [0.1, 0.3]) }}
        className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[70%] h-6 bg-black blur-3xl rounded-full pointer-events-none" 
      />
    </motion.div>
  );
};
