import { Link } from 'react-router';
import { X, Minus, Plus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { useState } from 'react';
import { usePageLoading } from '@/hooks/usePageLoading';
import { CartSkeleton } from '@/components/skeletons/CartSkeleton';

export default function Cart() {
  const isLoading = usePageLoading();
  const { cart, cartCount, cartTotal, updateQuantity, removeFromCart } = useStore();
  const [promoCode, setPromoCode] = useState('');
  const shipping = cartTotal >= 1500 ? 0 : 49;
  const tax = Math.round(cartTotal * 0.08);
  const total = cartTotal + shipping + tax;

  if (isLoading && cartCount > 0) return <CartSkeleton />;

  if (cartCount === 0) {
    return (
      <main className="pt-28 pb-20 bg-[#0A0A0B] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-[#1C1C1F] flex items-center justify-center mx-auto mb-6">
            <ShoppingBag size={36} className="text-[#48484A]" />
          </div>
          <h1 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Your cart is empty
          </h1>
          <p className="text-[#8E8E93] mb-8">Looks like you haven&apos;t added anything yet.</p>
          <Link to="/products" className="btn-primary">Continue Shopping</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-28 pb-20 bg-[#0A0A0B] min-h-screen">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <h1 className="text-[clamp(32px,4vw,64px)] font-bold mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          Shopping Cart
        </h1>
        <p className="text-[#8E8E93] text-sm mb-10">{cartCount} item{cartCount !== 1 ? 's' : ''}</p>

        <div className="grid lg:grid-cols-[65%_35%] gap-10">
          {/* Cart Items */}
          <div className="space-y-4">
            {cart.map(item => {
              const price = item.product.salePrice ?? item.product.price;
              return (
                <div key={item.product.id} className="bg-[#141416] rounded-2xl p-4 flex gap-4">
                  <Link to={`/product/${item.product.id}`} className="shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-24 h-24 rounded-xl object-contain bg-[#1C1C1F] p-2"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <Link to={`/product/${item.product.id}`}>
                        <h3 className="text-sm font-medium text-[#F5F5F7] hover:text-[#B87333] transition-colors line-clamp-1">
                          {item.product.name}
                        </h3>
                      </Link>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-[#48484A] hover:text-[#FF453A] transition-colors p-1"
                      >
                        <X size={18} />
                      </button>
                    </div>
                    <p className="text-xs text-[#8E8E93] uppercase mb-3">{item.product.brand}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-lg bg-[#1C1C1F] flex items-center justify-center text-[#F5F5F7] hover:bg-[#B87333] transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-lg bg-[#1C1C1F] flex items-center justify-center text-[#F5F5F7] hover:bg-[#B87333] transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="text-[#B87333] font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        ${(price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:sticky lg:top-28 h-fit">
            <div className="bg-[#141416] rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Order Summary
              </h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-[#8E8E93]">Subtotal</span>
                  <span className="text-[#F5F5F7]">${cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#8E8E93]">Shipping</span>
                  {shipping === 0 ? (
                    <span className="text-[#30D158]">Free</span>
                  ) : (
                    <span className="text-[#F5F5F7]">${shipping}</span>
                  )}
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#8E8E93]">Tax</span>
                  <span className="text-[#F5F5F7]">${tax.toLocaleString()}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-[#8E8E93]">
                    Free shipping on orders over $1,500
                  </p>
                )}
              </div>

              {/* Promo */}
              <div className="flex gap-2 mb-6">
                <input
                  type="text"
                  value={promoCode}
                  onChange={e => setPromoCode(e.target.value)}
                  placeholder="Promo code"
                  className="flex-1 bg-[#1C1C1F] border border-[#48484A] rounded-[10px] px-4 py-2.5 text-sm text-[#F5F5F7] placeholder-[#48484A] focus:border-[#B87333] focus:outline-none"
                />
                <button className="bg-[#1C1C1F] hover:bg-[#B87333] text-[#F5F5F7] px-4 py-2.5 rounded-[10px] text-sm font-medium transition-colors">
                  Apply
                </button>
              </div>

              <div className="border-t border-[#48484A]/30 pt-4 mb-6">
                <div className="flex justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="text-xl font-bold text-[#B87333]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    ${total.toLocaleString()}
                  </span>
                </div>
              </div>

              <Link to="/checkout" className="btn-primary w-full flex items-center justify-center gap-2 py-4">
                Proceed to Checkout
                <ArrowRight size={18} />
              </Link>
              <p className="text-center mt-3 text-xs text-[#48484A]">or</p>
              <Link to="/products" className="btn-ghost w-full text-center mt-3 block">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
