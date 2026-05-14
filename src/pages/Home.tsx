import { Link } from 'react-router';
import { ArrowRight, ChevronDown, Truck, Shield, RotateCcw, Package } from 'lucide-react';
import { products, categories, testimonials } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import StarRating from '@/components/StarRating';
import { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Spotlight } from '@/components/ui/spotlight';
import { FloatingShapes } from '@/components/ui/floating-shapes';
import { HeroShowcase } from '@/components/ui/hero-showcase';
import { usePageLoading } from '@/hooks/usePageLoading';
import { HomeSkeleton } from '@/components/skeletons/HomeSkeleton';

const brands = ['Samsung', 'LG', 'Bosch', 'Miele', 'Dyson', 'Whirlpool', 'Electrolux', 'iRobot'];

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8 }
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1
    }
  },
  viewport: { once: true }
};

export default function Home() {
  const featuredProducts = products.slice(0, 8);
  const [email, setEmail] = useState('');
  const { scrollYProgress } = useScroll();
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.3], [0, 100]);
  const isLoading = usePageLoading();
  if (isLoading) return <HomeSkeleton />;

  return (
    <main className="pt-0 overflow-x-hidden bg-[#0A0A0B]">
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-start lg:items-center overflow-hidden bg-transparent w-full">
        <Spotlight fill="rgba(184, 115, 51, 0.12)" className="-top-40 left-0 md:left-60 md:-top-20" />
        <FloatingShapes />
        
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 w-full grid lg:grid-cols-[40%_60%] gap-12 lg:gap-8 items-center pt-32 lg:pt-20 pb-24 lg:pb-0 overflow-hidden relative">
          {/* Text Content */}
          <motion.div 
            style={{ y: textY, opacity: heroOpacity }}
            className="order-2 lg:order-1 relative z-10 text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-sm border border-[#B87333]/20 mb-6 shadow-sm"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#B87333] animate-pulse" />
              <span className="text-[#B87333] text-[10px] uppercase tracking-[0.2em] font-bold">
                COLLECTION 2026
              </span>
            </motion.div>

            {/* Heading with Reveal */}
            <div className="overflow-hidden mb-6">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                className="text-[clamp(40px,6vw,84px)] font-bold leading-[1.1] lg:leading-[1.05] text-[#F5F5F7] tracking-tight"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Elevate Your<br className="hidden lg:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5F5F7] via-[#B87333] to-[#F5F5F7] bg-[length:200%_auto] animate-gradient-shift">
                  Living Space
                </span>
              </motion.h1>
            </div>

            {/* Description */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
              className="text-base lg:text-lg text-[#8E8E93] max-w-[460px] mx-auto lg:mx-0 mb-10 leading-relaxed font-medium"
            >
              Experience the fusion of <span className="text-[#F5F5F7]">intelligent technology</span> and <span className="text-[#F5F5F7]">minimalist aesthetics</span>. Crafted for the modern home.
            </motion.p>

            {/* CTA */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
              className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 w-full px-4 sm:px-0"
            >
              <Link to="/products" className="btn-primary group inline-flex items-center justify-center gap-3 relative overflow-hidden w-full sm:w-auto px-10">
                <span className="relative z-10">Explore Collection</span>
                <motion.div
                  className="relative z-10 transition-transform duration-500 group-hover:translate-x-1"
                >
                  <ArrowRight size={20} />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </Link>
              
              <Link to="/products?category=smart-home" className="btn-secondary inline-flex items-center justify-center gap-2 bg-white/5 backdrop-blur-sm w-full sm:w-auto px-10 text-[#F5F5F7] border-white/10 hover:border-[#B87333]">
                Learn More
              </Link>
            </motion.div>
          </motion.div>

          {/* Image Gallery Area */}
          <motion.div 
            style={{ scale: heroScale, opacity: heroOpacity }}
            className="order-1 lg:order-2 relative h-[450px] sm:h-[550px] lg:h-[800px] flex items-center justify-center w-full"
          >
            <HeroShowcase />
          </motion.div>
        </div>
      </section>

      {/* ===== CATEGORY EXPLORER ===== */}
      <section className="py-24 lg:py-32 bg-[#0A0A0B]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <motion.h2
            {...fadeInUp}
            className="text-[clamp(32px,4vw,64px)] font-bold text-center mb-16 text-[#F5F5F7]"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Shop by Category
          </motion.h2>
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {categories.slice(0, 4).map((cat) => (
              <motion.div key={cat.slug} variants={fadeInUp}>
                <Link
                  to={`/products/${cat.slug}`}
                  className="group block relative"
                >
                  <motion.div
                    whileHover={{ 
                      y: -10,
                      rotateX: 5,
                      rotateY: -5,
                      transition: { duration: 0.4, ease: "easeOut" }
                    }}
                    style={{ transformStyle: "preserve-3d" }}
                    className="relative"
                  >
                    <div className="overflow-hidden rounded-3xl mb-4 relative aspect-[4/5] bg-[#151516] border border-white/5 shadow-2xl">
                      <motion.img
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        src={cat.image}
                        alt={cat.name}
                        className="w-full h-full object-cover group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100"
                      />
                      
                      {/* Gradient Overlays */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
                      
                      {/* Content inside the card */}
                      <div className="absolute inset-0 p-8 flex flex-col justify-end transform-gpu translate-z-10">
                        <motion.div
                          initial={{ y: 20, opacity: 0 }}
                          whileInView={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.2 }}
                        >
                          <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-[#B87333] transition-colors duration-300" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                            {cat.name}
                          </h3>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-white/80 group-hover:text-white transition-colors">
                              {cat.productCount} Products
                            </span>
                            <motion.div 
                              className="w-0 h-[1px] bg-[#B87333] group-hover:w-8 transition-all duration-500"
                            />
                          </div>
                        </motion.div>
                      </div>

                      {/* Glass Shine Effect on Hover */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100"
                        initial={false}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="py-24 lg:py-32 bg-[#151516] border-y border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <motion.div 
            {...fadeInUp}
            className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-12"
          >
            <div>
              <h2 className="text-[clamp(32px,4vw,64px)] font-bold text-[#F5F5F7]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Featured Products
              </h2>
              <p className="text-[#8E8E93] mt-2">Handpicked for exceptional quality</p>
            </div>
            <Link to="/products" className="text-[#B87333] text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
              View All <ArrowRight size={16} />
            </Link>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== BRAND MARQUEE ===== */}
      <section className="py-20 bg-[#0A0A0B] relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 mb-10">
          <div className="flex items-center gap-4">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-white/10" />
            <p className="text-[10px] text-[#6E6E73] uppercase tracking-[0.3em] font-bold whitespace-nowrap">
              Collaborating with Industry Leaders
            </p>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-white/10" />
          </div>
        </div>

        <div className="relative flex overflow-hidden py-4">
          {/* Masking gradients for smooth fade out at edges */}
          <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-[#0A0A0B] to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-[#0A0A0B] to-transparent z-10" />
          
          <motion.div 
            animate={{ x: [0, -1400] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="flex gap-24 items-center whitespace-nowrap px-12"
          >
            {[...brands, ...brands, ...brands].map((brand, i) => (
              <div
                key={i}
                className="group relative flex items-center justify-center"
              >
                <span
                  className="text-3xl font-bold text-[#F5F5F7]/40 transition-all duration-500 group-hover:text-[#B87333] group-hover:scale-110 grayscale group-hover:grayscale-0 cursor-default select-none"
                  style={{ fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '-0.02em' }}
                >
                  {brand}
                </span>
                {/* Subtle underline decoration on hover */}
                <div className="absolute -bottom-2 left-0 w-0 h-[2px] bg-[#B87333]/30 transition-all duration-500 group-hover:w-full" />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Decorative background element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(184,115,51,0.02)_0%,transparent_70%)] pointer-events-none" />
      </section>

      {/* ===== PROMO BANNER ===== */}
      <section className="py-24 lg:py-32 bg-[#0A0A0B] relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 70% 50%, rgba(184,115,51,0.08) 0%, transparent 60%)' }}
        />
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative group overflow-hidden rounded-3xl shadow-2xl border border-white/5"
            >
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                src="/images/promo_image.jpg"
                alt="Promo"
                className="w-full h-full object-cover opacity-80"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[#B87333] text-xs uppercase tracking-[0.2em] font-medium">Limited Time Offer</span>
              <h2 className="text-[clamp(32px,4vw,64px)] font-bold mt-4 mb-6 text-[#F5F5F7]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Up to 30% Off<br />Kitchen Appliances
              </h2>
              <p className="text-[#8E8E93] text-lg mb-8 leading-relaxed">
                Upgrade your kitchen with our premium selection. Free installation included on all orders over $1,500.
              </p>
              <Link to="/products?deals=true" className="btn-primary inline-flex items-center gap-2">
                Shop the Sale
                <ArrowRight size={18} />
              </Link>
              {/* Countdown */}
              <div className="flex gap-3 mt-10">
                {[
                  { val: '03', label: 'Days' },
                  { val: '14', label: 'Hours' },
                  { val: '36', label: 'Mins' },
                  { val: '42', label: 'Secs' },
                ].map(unit => (
                  <div key={unit.label} className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-center min-w-[70px] shadow-sm backdrop-blur-md">
                    <div className="text-[#B87333] text-xl font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {unit.val}
                    </div>
                    <div className="text-[10px] text-[#8E8E93] uppercase mt-1">{unit.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== TRUST BADGES ===== */}
      <section className="py-16 bg-[#151516] border-y border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { icon: Truck, title: 'Free Delivery', desc: 'On orders over $1500' },
              { icon: Shield, title: '2 Year Warranty', desc: 'On all products' },
              { icon: RotateCcw, title: '30-Day Returns', desc: 'Hassle-free returns' },
              { icon: Package, title: 'In Stock', desc: 'Ready to ship' },
            ].map(({ icon: Icon, title, desc }) => (
              <motion.div key={title} variants={fadeInUp} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 shadow-sm">
                  <Icon size={22} className="text-[#B87333]" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#F5F5F7]">{title}</h4>
                  <p className="text-xs text-[#8E8E93]">{desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-24 lg:py-32 bg-[#0A0A0B]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <motion.h2 {...fadeInUp} className="text-[clamp(32px,4vw,64px)] font-bold text-center mb-16 text-[#F5F5F7]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            What Our Customers Say
          </motion.h2>
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.id}
                variants={fadeInUp}
                className="bg-[#151516] border border-white/5 rounded-3xl p-8 shadow-2xl"
              >
                <StarRating rating={t.rating} size={16} />
                <p className="text-[#F5F5F7] italic mt-4 mb-6 leading-relaxed opacity-80">&ldquo;{t.text}&rdquo;</p>
                <div>
                  <p className="text-sm font-semibold text-[#F5F5F7]">{t.name}</p>
                  <p className="text-xs text-[#B87333]">Verified Buyer</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== NEWSLETTER ===== */}
      <section className="py-24 bg-[#151516] border-t border-white/5">
        <motion.div 
          {...fadeInUp}
          className="max-w-[600px] mx-auto px-6 lg:px-10 text-center"
        >
          <h3 className="text-3xl font-bold mb-4 text-[#F5F5F7]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Stay in the Loop
          </h3>
          <p className="text-[#8E8E93] mb-8">
            Get exclusive deals, new arrival alerts, and expert tips delivered to your inbox.
          </p>
          <div className="flex gap-2 mb-4">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 bg-black/40 border border-white/10 rounded-[15px] px-4 py-3.5 text-sm text-[#F5F5F7] placeholder-[#48484A] focus:border-[#B87333] focus:outline-none transition-colors"
            />
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#B87333] hover:bg-[#D4956A] text-white px-6 py-3.5 rounded-[15px] text-sm font-semibold transition-all"
            >
              Subscribe
            </motion.button>
          </div>
          <p className="text-xs text-[#6E6E73]">Join 25,000+ subscribers</p>
        </motion.div>
      </section>
    </main>
  );
}
