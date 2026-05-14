import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-32 pb-20 px-6 lg:px-10 max-w-[1400px] mx-auto min-h-screen">
      <div className="grid lg:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-8 tracking-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Get in <span className="text-[#B87333]">Touch</span>
          </h1>
          <p className="text-xl text-[#8E8E93] leading-relaxed mb-12 max-w-md">
            Have questions about our products or need technical support? Our team of experts is here to help.
          </p>

          <div className="space-y-8">
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-[#151516] rounded-2xl flex items-center justify-center text-[#B87333] border border-white/5 group-hover:bg-[#B87333] group-hover:text-white transition-all duration-300">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-[#8E8E93] uppercase tracking-wider mb-1">Email Us</p>
                <p className="text-xl font-bold">hello@electrohome.com</p>
              </div>
            </div>

            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-[#151516] rounded-2xl flex items-center justify-center text-[#B87333] border border-white/5 group-hover:bg-[#B87333] group-hover:text-white transition-all duration-300">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-[#8E8E93] uppercase tracking-wider mb-1">Call Us</p>
                <p className="text-xl font-bold">+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-[#151516] rounded-2xl flex items-center justify-center text-[#B87333] border border-white/5 group-hover:bg-[#B87333] group-hover:text-white transition-all duration-300">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-[#8E8E93] uppercase tracking-wider mb-1">Visit Us</p>
                <p className="text-xl font-bold">123 Tech Avenue, Silicon Valley, CA</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-[#151516] p-8 md:p-12 rounded-[40px] border border-white/5"
        >
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#8E8E93]">Full Name</label>
                <input 
                  type="text" 
                  className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#B87333] transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#8E8E93]">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#B87333] transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#8E8E93]">Subject</label>
              <select className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#B87333] transition-colors appearance-none">
                <option>General Inquiry</option>
                <option>Technical Support</option>
                <option>Order Status</option>
                <option>Partnership</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#8E8E93]">Message</label>
              <textarea 
                rows={5}
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#B87333] transition-colors resize-none"
                placeholder="How can we help you?"
              />
            </div>
            <button className="w-full bg-[#B87333] hover:bg-[#A6672E] text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-3 transition-all">
              Send Message <Send size={18} />
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
