import { Link } from 'react-router';
import { Zap, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#141416] pt-20 pb-10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[3fr_2fr_2fr_3fr] gap-10 lg:gap-8 mb-16">
          {/* Brand + Newsletter */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Zap size={20} className="text-[#B87333]" />
              <span className="text-lg font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                ElectroHome
              </span>
            </Link>
            <p className="text-[#8E8E93] text-sm mb-6 leading-relaxed">
              Premium appliances for modern living.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-[#1C1C1F] border border-[#48484A] rounded-[10px] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#48484A] focus:border-[#B87333] focus:outline-none transition-colors"
              />
              <button className="bg-[#B87333] hover:bg-[#D4956A] text-white px-5 py-3 rounded-[12px] text-sm font-semibold transition-all hover:scale-[1.02]">
                Subscribe
              </button>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-[#F5F5F7] font-semibold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Shop
            </h4>
            <ul className="space-y-3">
              {['All Products', 'Kitchen', 'Laundry', 'Climate', 'Smart Home'].map(item => (
                <li key={item}>
                  <Link
                    to={item === 'All Products' ? '/products' : `/products/${item.toLowerCase()}`}
                    className="text-[#8E8E93] text-sm hover:text-[#B87333] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-[#F5F5F7] font-semibold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Support
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/contact" className="text-[#8E8E93] text-sm hover:text-[#B87333] transition-colors">
                  Contact
                </Link>
              </li>
              {['Shipping', 'Returns', 'FAQ', 'Warranty'].map(item => (
                <li key={item}>
                  <Link
                    to="/policies"
                    className="text-[#8E8E93] text-sm hover:text-[#B87333] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#F5F5F7] font-semibold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Contact
            </h4>
            <div className="text-[#8E8E93] text-sm space-y-2 mb-6">
              <p>123 Appliance Blvd, Suite 100</p>
              <p>Los Angeles, CA 90001</p>
              <p>+1 (800) 555-0199</p>
              <p>hello@electrohome.com</p>
            </div>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <button key={i} className="w-10 h-10 rounded-full bg-[#1C1C1F] flex items-center justify-center text-[#8E8E93] hover:text-[#B87333] hover:bg-[#1C1C1F]/80 transition-all">
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#48484A]/30 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[#48484A] text-xs">
            2026 ElectroHome. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/policies" className="text-[#48484A] text-xs hover:text-[#8E8E93] transition-colors">Privacy</Link>
            <Link to="/policies" className="text-[#48484A] text-xs hover:text-[#8E8E93] transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
