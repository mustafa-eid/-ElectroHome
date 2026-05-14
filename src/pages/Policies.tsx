import { motion } from 'framer-motion';
import { Shield, Truck, RefreshCcw, Lock } from 'lucide-react';

export default function Policies() {
  const sections = [
    {
      title: 'Shipping Policy',
      icon: <Truck size={24} />,
      content: 'We offer worldwide shipping with premium courier services. Orders are typically processed within 24 hours. Standard delivery takes 3-5 business days, while express shipping arrives within 1-2 business days.'
    },
    {
      title: 'Return & Refund',
      icon: <RefreshCcw size={24} />,
      content: 'If you are not entirely satisfied with your purchase, we are here to help. You have 30 calendar days to return an item from the date you received it. To be eligible for a return, your item must be unused and in the same condition that you received it.'
    },
    {
      title: 'Privacy Policy',
      icon: <Lock size={24} />,
      content: 'Your privacy is important to us. It is ElectroHome\'s policy to respect your privacy regarding any information we may collect from you across our website. We only ask for personal information when we truly need it to provide a service to you.'
    },
    {
      title: 'Warranty Info',
      icon: <Shield size={24} />,
      content: 'All our products come with a minimum 2-year manufacturer warranty. This covers any defects in materials or workmanship under normal use during the warranty period. Extended warranty options are available at checkout.'
    }
  ];

  return (
    <div className="pt-32 pb-20 px-6 lg:px-10 max-w-[1400px] mx-auto min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16"
      >
        <h1 className="text-5xl font-bold mb-6 tracking-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          Terms & <span className="text-[#B87333]">Policies</span>
        </h1>
        <p className="text-xl text-[#8E8E93] max-w-2xl">
          We believe in transparency and trust. Here's everything you need to know about how we operate and protect our customers.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {sections.map((section, idx) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-10 bg-[#151516] rounded-[32px] border border-white/5 hover:border-[#B87333]/30 transition-all duration-300"
          >
            <div className="w-12 h-12 bg-[#B87333]/10 rounded-2xl flex items-center justify-center text-[#B87333] mb-8">
              {section.icon}
            </div>
            <h3 className="text-2xl font-bold mb-4">{section.title}</h3>
            <p className="text-[#8E8E93] leading-relaxed text-lg">
              {section.content}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 p-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[#6E6E73]">Last updated: May 14, 2026</p>
        <div className="flex gap-8">
          <button className="text-sm font-medium hover:text-[#B87333] transition-colors">Download PDF</button>
          <button className="text-sm font-medium hover:text-[#B87333] transition-colors">Legal FAQ</button>
        </div>
      </div>
    </div>
  );
}
