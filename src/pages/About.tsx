import { motion } from 'framer-motion';
import { ShieldCheck, Target, Users } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Years of Excellence', value: '15+' },
    { label: 'Happy Customers', value: '50k+' },
    { label: 'Products curated', value: '500+' },
    { label: 'Support 24/7', value: 'Yes' },
  ];

  return (
    <div className="pt-32 pb-20 px-6 lg:px-10 max-w-[1400px] mx-auto min-h-screen">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mb-16"
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-8 tracking-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          Redefining <span className="text-[#B87333]">Modern Living</span>
        </h1>
        <p className="text-xl text-[#8E8E93] leading-relaxed">
          At ElectroHome, we believe that technology should seamlessly integrate into your home, enhancing your lifestyle without complicating it. Since 2011, we've been at the forefront of the premium appliance revolution.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
        {stats.map((stat, idx) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-8 bg-[#151516] rounded-3xl border border-white/5"
          >
            <p className="text-4xl font-bold mb-2 text-[#F5F5F7]">{stat.value}</p>
            <p className="text-sm text-[#8E8E93] font-medium uppercase tracking-wider">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        <div className="space-y-4">
          <div className="w-12 h-12 bg-[#B87333]/10 rounded-2xl flex items-center justify-center text-[#B87333] mb-6">
            <Target size={24} />
          </div>
          <h3 className="text-2xl font-bold">Our Mission</h3>
          <p className="text-[#8E8E93] leading-relaxed">
            To provide the world's most innovative home technologies with an uncompromising commitment to design and sustainability.
          </p>
        </div>
        <div className="space-y-4">
          <div className="w-12 h-12 bg-[#B87333]/10 rounded-2xl flex items-center justify-center text-[#B87333] mb-6">
            <ShieldCheck size={24} />
          </div>
          <h3 className="text-2xl font-bold">Quality First</h3>
          <p className="text-[#8E8E93] leading-relaxed">
            Every product in our catalog undergoes rigorous testing to ensure it meets our high standards of durability and performance.
          </p>
        </div>
        <div className="space-y-4">
          <div className="w-12 h-12 bg-[#B87333]/10 rounded-2xl flex items-center justify-center text-[#B87333] mb-6">
            <Users size={24} />
          </div>
          <h3 className="text-2xl font-bold">Community</h3>
          <p className="text-[#8E8E93] leading-relaxed">
            We foster a global community of tech enthusiasts who value efficiency, aesthetics, and the future of home automation.
          </p>
        </div>
      </div>
    </div>
  );
}
