import React, { useRef, useMemo } from "react";
import { motion, useSpring, useMotionValue, useTransform, useAnimationFrame } from "framer-motion";

const images = [
  { src: "/images/prod_dialogoven.jpg", name: "Dialog Oven" },
  { src: "/images/prod_jetbot.jpg", name: "JetBot AI+" },
  { src: "/images/prod_omni.jpg", name: "Omni System" },
  { src: "/images/prod_p1purifier.jpg", name: "P1 Purifier" },
  { src: "/images/prod_hub.jpg", name: "Smart Hub" },
  { src: "/images/prod_airwrap.jpg", name: "Airwrap Multi" },
  { src: "/images/prod_coffee.jpg", name: "Barista Pro" },
  { src: "/images/prod_fridge.jpg", name: "Bespoke Fridge" },
  { src: "/images/prod_monitor.jpg", name: "Odyssey Ark" },
  { src: "/images/prod_powervac.jpg", name: "PowerVac 360" },
  { src: "/images/prod_wash.jpg", name: "QuickWash AI" },
  { src: "/images/prod_ac.jpg", name: "WindFree AC" }
];

const ParticleField = () => {
  const particles = useMemo(() => {
    return [...Array(40)].map(() => ({
      x: (Math.random() - 0.5) * 1500,
      y: (Math.random() - 0.5) * 1500,
      z: (Math.random() - 0.5) * 1000,
      size: Math.random() * 3 + 1,
    }));
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none" style={{ transformStyle: "preserve-3d" }}>
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute bg-[#B87333]/20 rounded-full"
          style={{
            width: p.size,
            height: p.size,
            x: p.x,
            y: p.y,
            z: p.z,
          }}
          animate={{
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export const ImageGallery4D = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 60, stiffness: 30, restDelta: 0.001 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [20, -20]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-20, 20]), springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    window.requestAnimationFrame(() => {
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const items = useMemo(() => {
    return images.map((item, i) => {
      const phi = Math.acos(-1 + (2 * i) / images.length);
      const theta = Math.sqrt(images.length * Math.PI) * phi;
      
      return {
        ...item,
        phi,
        theta,
        speed: 0.12 + Math.random() * 0.18,
        wobble: Math.random() * 20
      };
    });
  }, []);

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full perspective-[2500px] overflow-visible flex items-center justify-center"
    >
      <motion.div 
        style={{ 
          rotateX, 
          rotateY,
          transformStyle: "preserve-3d"
        }}
        className="relative w-[600px] h-[600px] flex items-center justify-center"
      >
        <ParticleField />
        
        {items.map((item, i) => (
          <OrbitalItem key={i} item={item} />
        ))}

        <motion.div 
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.05, 0.15, 0.05],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-r from-[#B87333]/10 to-transparent blur-[140px] pointer-events-none" 
        />
      </motion.div>
    </div>
  );
};

const OrbitalItem = ({ item }: { item: any }) => {
  const time = useMotionValue(0);
  const radius = 440;

  useAnimationFrame((t) => {
    time.set(t / 1000);
  });

  const x = useTransform(time, (tVal) => {
    const angle = item.theta + tVal * item.speed;
    return Math.cos(angle) * Math.sin(item.phi) * radius;
  });

  const y = useTransform(time, (tVal) => {
    const angle = item.theta + tVal * item.speed;
    const wobble = Math.sin(tVal + item.wobble) * 20;
    return Math.sin(angle) * Math.sin(item.phi) * radius + wobble;
  });

  const z = useTransform(time, (tVal) => {
    const angle = item.theta + tVal * item.speed;
    return Math.cos(item.phi) * radius + Math.cos(angle) * 40;
  });

  const smoothOpacity = useSpring(useTransform(z, [-radius, radius], [0.5, 1]), { damping: 50, stiffness: 100 });
  const smoothScale = useSpring(useTransform(z, [-radius, radius], [0.75, 1.15]), { damping: 50, stiffness: 100 });
  
  const rotateXVal = useTransform(y, [-radius, radius], [15, -15]);
  const rotateYVal = useTransform(x, [-radius, radius], [-15, 15]);

  return (
    <motion.div
      className="absolute w-40 h-52 md:w-56 md:h-72 rounded-[2rem] overflow-hidden border border-white/80 bg-white/20 backdrop-blur-md will-change-transform"
      style={{
        x,
        y,
        z,
        opacity: smoothOpacity,
        scale: smoothScale,
        rotateX: rotateXVal,
        rotateY: rotateYVal,
        transformStyle: "preserve-3d",
        boxShadow: "0 20px 40px rgba(0,0,0,0.06), inset 0 0 20px rgba(255,255,255,0.4)"
      }}
      whileHover={{ 
        scale: 1.4, 
        z: 600,
        backgroundColor: "rgba(255,255,255,0.6)",
        borderColor: "rgba(184, 115, 51, 0.4)",
        boxShadow: "0 40px 100px rgba(184, 115, 51, 0.15)",
        transition: { type: "spring", damping: 25, stiffness: 120 } 
      }}
    >
      <div className="absolute inset-4 rounded-[1.5rem] flex items-center justify-center">
        <img 
          src={item.src} 
          className="w-full h-full object-contain transition-transform duration-1000 drop-shadow-xl" 
          style={{ filter: "contrast(1.05) brightness(1.02)" }}
          alt={item.name}
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/images/prod_hub.jpg";
          }}
        />
      </div>

      <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-[#B87333]/40 rounded-tl-lg" />
      <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-[#B87333]/40 rounded-br-lg" />

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        whileHover={{ opacity: 1, y: 0 }}
        className="absolute bottom-6 left-0 right-0 text-center pointer-events-none"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#B87333] bg-white/80 px-3 py-1 rounded-full border border-[#B87333]/20 shadow-sm">
          {item.name}
        </span>
      </motion.div>
      
      <motion.div
        animate={{
          x: [-300, 500],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: Math.random() * 5
        }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12 pointer-events-none"
      />
    </motion.div>
  );
};
