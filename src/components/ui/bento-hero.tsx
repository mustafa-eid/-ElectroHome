import React from "react";
import { motion } from "framer-motion";

const bentoItems = [
  {
    id: 1,
    name: "Chef Pro",
    image: "/images/prod_fridge.jpg",
    className: "col-span-2 row-span-2 md:col-span-2 md:row-span-2",
    tag: "Premium",
    delay: 0.1
  },
  {
    id: 2,
    name: "Smart Hub",
    image: "/images/prod_hub.jpg",
    className: "col-span-1 row-span-1 md:col-span-1 md:row-span-1",
    tag: "New",
    delay: 0.2
  },
  {
    id: 3,
    name: "Pro Brew",
    image: "/images/prod_coffee.jpg",
    className: "col-span-1 row-span-2 md:col-span-1 md:row-span-2",
    tag: "Kitchen",
    delay: 0.3
  },
  {
    id: 4,
    name: "V15 Detect",
    image: "/images/prod_vacuum.jpg",
    className: "col-span-1 row-span-1 md:col-span-1 md:row-span-1",
    tag: "Smart",
    delay: 0.4
  }
];

export const BentoHero = () => {
  return (
    <div className="w-full h-full p-2 md:p-4 lg:p-8">
      <div className="grid grid-cols-2 md:grid-cols-3 grid-rows-4 md:grid-rows-3 gap-4 md:gap-6 lg:gap-8 h-full">
        {bentoItems.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ 
              duration: 1, 
              delay: item.delay,
              ease: [0.16, 1, 0.3, 1] 
            }}
            whileHover={{ y: -8, transition: { duration: 0.4 } }}
            className={`${item.className} group relative overflow-hidden rounded-[2rem] md:rounded-[3rem] bg-[#151516] border border-white/10 hover:border-[#B87333]/40 transition-all duration-700 shadow-2xl`}
          >
            {/* Background Gradient Layer */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(184,115,51,0.05)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            {/* Tag */}
            <div className="absolute top-6 left-6 z-20">
              <span className="text-[9px] uppercase tracking-[0.3em] font-black text-[#B87333] bg-black/40 backdrop-blur-xl px-4 py-1.5 rounded-full border border-white/5 shadow-lg">
                {item.tag}
              </span>
            </div>

            {/* Image Container with Dark Treatment */}
            <div className="absolute inset-0 flex items-center justify-center p-10 transition-all duration-700 group-hover:scale-105">
              <div className="relative w-full h-full flex items-center justify-center">
                {/* Image Shadow/Glow */}
                <div className="absolute inset-0 bg-[#B87333]/10 blur-[60px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-contain filter brightness-[0.85] contrast-[1.1] saturate-[0.9] group-hover:brightness-100 group-hover:saturate-100 transition-all duration-700 drop-shadow-[0_0_30px_rgba(0,0,0,0.5)]"
                />
              </div>
            </div>

            {/* Premium Overlay Elements */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-700" />
            
            {/* Text Content */}
            <div className="absolute bottom-8 left-8 right-8 z-20">
              <h3 className="text-white font-bold text-xl lg:text-2xl tracking-tight opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-700" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                {item.name}
              </h3>
              <div className="h-[2px] w-0 bg-[#B87333] mt-2 group-hover:w-12 transition-all duration-700 delay-100" />
            </div>

            {/* Premium Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1500 ease-in-out z-30 pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </div>
  );
};
