import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { Search, Heart, ShoppingCart, User, Menu, X, Zap, ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { categories } from '@/data/products';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  
  const location = useLocation();
  const navigate = useNavigate();
  const { cartCount, wishlistCount } = useStore();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProductsMenuOpen(false);
  }, [location.pathname]);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
    { label: 'Policies', path: '/policies' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path;
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-6 border-b ${
          scrolled 
            ? 'bg-[#0A0A0B]/90 backdrop-blur-2xl border-white/10' 
            : 'bg-transparent border-transparent'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 flex items-center justify-between gap-8">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="relative">
              <div className="w-10 h-10 bg-[#B87333] rounded-xl flex items-center justify-center group-hover:rotate-[15deg] transition-transform duration-500 shadow-[0_0_20px_rgba(184,115,51,0.4)]">
                <Zap size={22} className="text-white fill-current" />
              </div>
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0, 0.5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-[#B87333] rounded-xl blur-lg"
              />
            </div>
            <span className="text-2xl font-bold tracking-tighter text-[#F5F5F7] hidden sm:block" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Electro<span className="text-[#B87333]">Home</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            <LayoutGroup>
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  onMouseEnter={() => setHoveredLink(link.path)}
                  onMouseLeave={() => setHoveredLink(null)}
                  className={`relative px-5 py-2.5 text-sm font-bold transition-colors duration-300 ${
                    isActive(link.path) ? 'text-white' : 'text-[#8E8E93] hover:text-[#F5F5F7]'
                  }`}
                >
                  {isActive(link.path) && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute inset-0 bg-[#B87333] rounded-full shadow-[0_0_15px_rgba(184,115,51,0.3)]"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  {hoveredLink === link.path && !isActive(link.path) && (
                    <motion.div
                      layoutId="nav-hover"
                      className="absolute inset-0 bg-white/5 rounded-full"
                      transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              ))}
              
              {/* Mega Menu Trigger */}
              <div 
                className="relative ml-2"
                onMouseEnter={() => {
                  setProductsMenuOpen(true);
                  setHoveredLink('products');
                }}
                onMouseLeave={() => {
                  setProductsMenuOpen(false);
                  setHoveredLink(null);
                }}
              >
                <button
                  className={`relative px-6 py-2.5 text-sm font-bold rounded-full flex items-center gap-2 transition-all duration-300 ${
                    productsMenuOpen || location.pathname.startsWith('/products')
                      ? 'text-white'
                      : 'text-[#8E8E93] hover:text-[#F5F5F7]'
                  }`}
                >
                  {location.pathname.startsWith('/products') && !isActive('/') && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute inset-0 bg-[#B87333] rounded-full shadow-[0_0_15px_rgba(184,115,51,0.3)]"
                    />
                  )}
                  {hoveredLink === 'products' && !location.pathname.startsWith('/products') && (
                    <motion.div
                      layoutId="nav-hover"
                      className="absolute inset-0 bg-white/5 rounded-full"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    Shop
                    <ChevronDown size={14} className={`transition-transform duration-300 ${productsMenuOpen ? 'rotate-180' : ''}`} />
                  </span>
                </button>

                {/* Mega Menu */}
                <AnimatePresence>
                  {productsMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 15, scale: 0.95 }}
                      className="absolute top-full right-0 mt-4 w-[640px] bg-[#151516]/95 backdrop-blur-3xl border border-white/10 rounded-[32px] shadow-[0_40px_100px_rgba(0,0,0,0.6)] overflow-hidden p-8"
                    >
                      <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                        <div className="col-span-2 mb-6">
                          <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#B87333]">Our Collection</p>
                          <h4 className="text-xl font-bold text-white mt-1">Smart Appliances</h4>
                        </div>
                        {categories.map((cat) => (
                          <Link
                            key={cat.slug}
                            to={`/products/${cat.slug}`}
                            className="group flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all"
                          >
                            <div className="w-12 h-12 rounded-xl overflow-hidden bg-black/40 border border-white/5">
                              <img src={cat.image} alt="" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                            </div>
                            <div>
                              <p className="font-bold text-sm text-[#F5F5F7] group-hover:text-[#B87333] transition-colors">{cat.name}</p>
                              <p className="text-[10px] text-[#6E6E73]">{cat.productCount} Products</p>
                            </div>
                          </Link>
                        ))}
                        <Link 
                          to="/products"
                          className="col-span-2 mt-4 flex items-center justify-center gap-2 py-4 bg-[#B87333] text-white rounded-2xl font-bold hover:bg-[#A6672E] transition-all shadow-lg shadow-[#B87333]/20"
                        >
                          Explore All Products <ArrowRight size={18} />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </LayoutGroup>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Inline Search */}
            <div className="hidden md:flex relative group mr-2">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#48484A] group-focus-within:text-[#B87333] transition-colors" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSearch()}
                placeholder="Search..."
                className="w-[160px] lg:w-[220px] bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm text-[#F5F5F7] placeholder-[#48484A] focus:border-[#B87333] focus:bg-white/10 focus:w-[200px] lg:focus:w-[280px] transition-all outline-none"
              />
            </div>

            <div className="flex items-center gap-2 bg-white/5 p-1 rounded-full border border-white/5">
              <Link to="/wishlist" className="relative p-2.5 text-[#8E8E93] hover:text-white transition-all rounded-full hover:bg-white/5 group">
                <Heart size={20} className="group-hover:fill-[#B87333] group-hover:text-[#B87333] transition-all" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-[#B87333] rounded-full text-[9px] font-black flex items-center justify-center text-white ring-2 ring-[#151516]">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <Link to="/cart" className="relative p-2.5 text-[#8E8E93] hover:text-white transition-all rounded-full hover:bg-white/5 group">
                <ShoppingCart size={20} className="group-hover:scale-110 transition-transform" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-[#B87333] rounded-full text-[9px] font-black flex items-center justify-center text-white ring-2 ring-[#151516]">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>

            <Link to="/account" className="hidden sm:flex w-11 h-11 bg-white/5 rounded-full items-center justify-center text-[#8E8E93] hover:text-white hover:bg-[#B87333] transition-all border border-white/10 shadow-lg group">
              <User size={20} className="group-hover:scale-110 transition-transform" />
            </Link>

            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden w-11 h-11 flex items-center justify-center text-[#F5F5F7] hover:bg-white/5 rounded-full transition-colors border border-white/10"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-md lg:hidden"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-[400px] z-[70] bg-[#0A0A0B] flex flex-col lg:hidden border-l border-white/10"
            >
              <div className="p-8 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#B87333] rounded-xl flex items-center justify-center">
                    <Zap size={22} className="text-white fill-current" />
                  </div>
                  <span className="text-2xl font-bold tracking-tighter text-[#F5F5F7]">ElectroHome</span>
                </Link>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-3 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-[#F5F5F7]"
                >
                  <X size={22} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-8 py-4 space-y-10">
                <div className="space-y-4">
                  <p className="text-[10px] uppercase tracking-[0.4em] font-black text-[#48484A]">Navigation</p>
                  {navLinks.map(link => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`block text-3xl font-bold transition-all ${
                        isActive(link.path) ? 'text-[#B87333]' : 'text-[#F5F5F7]/40 hover:text-white'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>

                <div className="space-y-6">
                  <p className="text-[10px] uppercase tracking-[0.4em] font-black text-[#48484A]">Shop Categories</p>
                  <div className="grid grid-cols-2 gap-3">
                    {categories.map(cat => (
                      <Link 
                        key={cat.slug} 
                        to={`/products/${cat.slug}`}
                        className="p-5 bg-white/5 rounded-[24px] border border-white/5 hover:border-[#B87333]/40 transition-all group"
                      >
                        <p className="font-bold text-sm text-[#8E8E93] group-hover:text-white">{cat.name}</p>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="pt-10 grid grid-cols-3 gap-4 border-t border-white/5">
                  {[
                    { icon: User, label: 'Profile', path: '/account' },
                    { icon: Heart, label: 'Likes', path: '/wishlist' },
                    { icon: ShoppingCart, label: 'Cart', path: '/cart' },
                  ].map(item => (
                    <Link key={item.label} to={item.path} className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-[#8E8E93]">
                        <item.icon size={20} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#48484A]">{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="p-8">
                <button className="w-full p-5 rounded-[24px] bg-[#FF453A]/10 text-[#FF453A] font-bold hover:bg-[#FF453A] hover:text-white transition-all">
                  Sign Out
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
