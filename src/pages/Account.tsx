import { useState } from 'react';
import { Link } from 'react-router';
import {
  LayoutDashboard, ShoppingBag, MapPin, Heart, Settings, LogOut,
  DollarSign, Bookmark
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { usePageLoading } from '@/hooks/usePageLoading';
import { AccountSkeleton } from '@/components/skeletons/AccountSkeleton';

type Tab = 'dashboard' | 'orders' | 'addresses' | 'wishlist' | 'settings';

export default function Account() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const { cartTotal, wishlistCount, wishlistProducts } = useStore();
  const isLoading = usePageLoading();
  if (isLoading) return <AccountSkeleton />;

  const navItems: { key: Tab; label: string; icon: typeof LayoutDashboard }[] = [
    { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { key: 'orders', label: 'My Orders', icon: ShoppingBag },
    { key: 'addresses', label: 'Saved Addresses', icon: MapPin },
    { key: 'wishlist', label: 'Wishlist', icon: Heart },
    { key: 'settings', label: 'Account Settings', icon: Settings },
  ];

  const mockOrders = [
    { id: 'EH-2847561', date: '2024-12-15', items: 3, total: 3297, status: 'delivered' as const },
    { id: 'EH-2847203', date: '2024-11-28', items: 1, total: 749, status: 'shipped' as const },
    { id: 'EH-2846891', date: '2024-11-10', items: 2, total: 2198, status: 'processing' as const },
  ];

  const statusColors = {
    delivered: { bg: 'bg-[#30D158]/20', text: 'text-[#30D158]', label: 'Delivered' },
    shipped: { bg: 'bg-[#8A9AAB]/20', text: 'text-[#8A9AAB]', label: 'Shipped' },
    processing: { bg: 'bg-[#FF9F0A]/20', text: 'text-[#FF9F0A]', label: 'Processing' },
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div>
            <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Welcome back, Alex
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              {[
                { icon: ShoppingBag, label: 'Orders Placed', value: '12' },
                { icon: DollarSign, label: 'Lifetime Purchases', value: `$${(cartTotal + 15420).toLocaleString()}` },
                { icon: Bookmark, label: 'Saved Items', value: String(wishlistCount) },
              ].map(stat => (
                <div key={stat.label} className="bg-[#1C1C1F] rounded-2xl p-6">
                  <stat.icon size={24} className="text-[#B87333] mb-3" />
                  <p className="text-2xl font-bold text-[#F5F5F7]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {stat.value}
                  </p>
                  <p className="text-sm text-[#8E8E93] mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
            <h3 className="text-lg font-semibold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Recent Orders
            </h3>
            <div className="bg-[#141416] rounded-2xl overflow-hidden">
              {mockOrders.map((order, i) => (
                <div key={order.id} className={`flex items-center justify-between p-4 ${i < mockOrders.length - 1 ? 'border-b border-[#48484A]/30' : ''}`}>
                  <div>
                    <p className="text-sm font-medium text-[#F5F5F7]">{order.id}</p>
                    <p className="text-xs text-[#8E8E93]">{order.date} &middot; {order.items} items</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-md ${statusColors[order.status].bg} ${statusColors[order.status].text}`}>
                      {statusColors[order.status].label}
                    </span>
                    <span className="text-sm font-semibold text-[#F5F5F7]">${order.total.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'orders':
        return (
          <div>
            <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              My Orders
            </h2>
            <div className="space-y-4">
              {mockOrders.map(order => (
                <div key={order.id} className="bg-[#141416] rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="font-semibold text-[#F5F5F7]">{order.id}</p>
                      <p className="text-sm text-[#8E8E93]">{order.date}</p>
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-md ${statusColors[order.status].bg} ${statusColors[order.status].text}`}>
                      {statusColors[order.status].label}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-[#48484A]/30">
                    <p className="text-sm text-[#8E8E93]">{order.items} item(s)</p>
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-[#B87333]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        ${order.total.toLocaleString()}
                      </span>
                      <button className="text-sm text-[#B87333] hover:underline">View Details</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'addresses':
        return (
          <div>
            <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Saved Addresses
            </h2>
            <div className="bg-[#141416] rounded-2xl p-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <p className="font-semibold text-[#F5F5F7]">Alex Johnson</p>
                    <span className="bg-[#B87333]/20 text-[#B87333] text-[10px] font-semibold px-2 py-0.5 rounded">Default</span>
                  </div>
                  <p className="text-sm text-[#8E8E93]">123 Appliance Blvd, Suite 100</p>
                  <p className="text-sm text-[#8E8E93]">Los Angeles, CA 90001</p>
                  <p className="text-sm text-[#8E8E93]">United States</p>
                  <p className="text-sm text-[#8E8E93] mt-1">+1 (800) 555-0199</p>
                </div>
                <button className="text-sm text-[#B87333] hover:underline">Edit</button>
              </div>
            </div>
            <button className="mt-4 btn-secondary w-full py-3">+ Add New Address</button>
          </div>
        );

      case 'wishlist':
        return (
          <div>
            <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Wishlist
            </h2>
            {wishlistProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {wishlistProducts.map(p => (
                  <div key={p.id} className="bg-[#141416] rounded-2xl p-4 flex gap-4">
                    <img src={p.image} alt="" className="w-20 h-20 rounded-xl object-contain bg-[#1C1C1F] p-2 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <Link to={`/product/${p.id}`} className="text-sm font-medium text-[#F5F5F7] hover:text-[#B87333] transition-colors line-clamp-1">
                        {p.name}
                      </Link>
                      <p className="text-xs text-[#8E8E93] mt-1">{p.brand}</p>
                      <p className="text-[#B87333] font-bold mt-2 text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        ${(p.salePrice ?? p.price).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Heart size={36} className="text-[#48484A] mx-auto mb-4" />
                <p className="text-[#8E8E93]">Your wishlist is empty</p>
              </div>
            )}
          </div>
        );

      case 'settings':
        return (
          <div>
            <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Account Settings
            </h2>
            <div className="space-y-6">
              <div className="bg-[#141416] rounded-2xl p-6">
                <h3 className="font-semibold mb-4">Profile Information</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input type="text" defaultValue="Alex Johnson" placeholder="Full Name" className="w-full bg-[#1C1C1F] border border-[#48484A] rounded-[10px] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#48484A] focus:border-[#B87333] focus:outline-none" />
                  <input type="email" defaultValue="alex@example.com" placeholder="Email" className="w-full bg-[#1C1C1F] border border-[#48484A] rounded-[10px] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#48484A] focus:border-[#B87333] focus:outline-none" />
                  <input type="tel" defaultValue="+1 (800) 555-0199" placeholder="Phone" className="w-full bg-[#1C1C1F] border border-[#48484A] rounded-[10px] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#48484A] focus:border-[#B87333] focus:outline-none sm:col-span-2" />
                </div>
              </div>
              <div className="bg-[#141416] rounded-2xl p-6">
                <h3 className="font-semibold mb-4">Change Password</h3>
                <div className="space-y-4">
                  <input type="password" placeholder="Current Password" className="w-full bg-[#1C1C1F] border border-[#48484A] rounded-[10px] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#48484A] focus:border-[#B87333] focus:outline-none" />
                  <input type="password" placeholder="New Password" className="w-full bg-[#1C1C1F] border border-[#48484A] rounded-[10px] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#48484A] focus:border-[#B87333] focus:outline-none" />
                  <input type="password" placeholder="Confirm New Password" className="w-full bg-[#1C1C1F] border border-[#48484A] rounded-[10px] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#48484A] focus:border-[#B87333] focus:outline-none" />
                </div>
              </div>
              <button className="btn-primary py-3 px-8">Save Changes</button>
            </div>
          </div>
        );
    }
  };

  return (
    <main className="pt-28 pb-20 bg-[#0A0A0B] min-h-screen">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-[240px] shrink-0">
            <div className="bg-[#141416] rounded-2xl p-4 lg:p-6 lg:sticky lg:top-28 shadow-xl">
              <div className="flex lg:flex-col items-center lg:items-start gap-3 mb-6 lg:mb-6">
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-[#B87333] flex items-center justify-center text-white font-semibold shrink-0">
                  AJ
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#F5F5F7] truncate">Alex Johnson</p>
                  <p className="text-xs text-[#8E8E93] truncate">alex@example.com</p>
                </div>
              </div>

              {/* Navigation - Horizontal on Mobile, Vertical on Desktop */}
              <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible no-scrollbar pb-2 lg:pb-0 -mx-2 lg:mx-0 px-2 lg:px-0 scroll-smooth">
                {navItems.map(item => (
                  <button
                    key={item.key}
                    onClick={() => {
                      setActiveTab(item.key);
                      // Scroll into view on mobile
                      if (window.innerWidth < 1024) {
                        const target = document.getElementById(`nav-${item.key}`);
                        target?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                      }
                    }}
                    id={`nav-${item.key}`}
                    className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs lg:text-sm font-medium transition-all whitespace-nowrap shrink-0 ${
                      activeTab === item.key
                        ? 'bg-[#B87333]/10 text-[#B87333] ring-1 ring-[#B87333]/30'
                        : 'text-[#8E8E93] hover:bg-[#1C1C1F] hover:text-[#F5F5F7]'
                    }`}
                  >
                    <item.icon size={16} className={activeTab === item.key ? 'animate-pulse' : ''} />
                    {item.label}
                  </button>
                ))}
                <div className="w-px h-6 bg-[#48484A]/30 mx-2 lg:hidden shrink-0 self-center" />
                <button className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs lg:text-sm font-medium text-[#FF453A] hover:bg-[#FF453A]/10 transition-all whitespace-nowrap shrink-0">
                  <LogOut size={16} />
                  Logout
                </button>
              </nav>
            </div>
          </aside>

          {/* Content */}
          <div className="flex-1">
            {renderContent()}
          </div>
        </div>
      </div>
    </main>
  );
}
