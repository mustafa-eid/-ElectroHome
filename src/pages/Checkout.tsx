import { useState } from 'react';
import { Link } from 'react-router';
import { Check, CreditCard, Truck, Package } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { usePageLoading } from '@/hooks/usePageLoading';
import { CheckoutSkeleton } from '@/components/skeletons/CheckoutSkeleton';

export default function Checkout() {
  const isLoading = usePageLoading();
  const { cart, cartCount, cartTotal, clearCart } = useStore();
  const [step, setStep] = useState(2); // 1=cart, 2=checkout, 3=complete

  if (isLoading && cartCount > 0) return <CheckoutSkeleton />;
  const [deliveryMethod, setDeliveryMethod] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const shipping = cartTotal >= 1500 ? 0 : deliveryMethod === 'express' ? 29 : deliveryMethod === 'whiteglove' ? 149 : 0;
  const tax = Math.round(cartTotal * 0.08);
  const total = cartTotal + shipping + tax;

  if (cartCount === 0 && !orderPlaced) {
    return (
      <main className="pt-28 pb-20 bg-[#0A0A0B] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
          <Link to="/products" className="btn-primary">Continue Shopping</Link>
        </div>
      </main>
    );
  }

  if (orderPlaced) {
    return (
      <main className="pt-28 pb-20 bg-[#0A0A0B] min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-20 h-20 rounded-full bg-[#30D158]/20 flex items-center justify-center mx-auto mb-6">
            <Check size={36} className="text-[#30D158]" />
          </div>
          <h1 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Order Confirmed!
          </h1>
          <p className="text-[#8E8E93] mb-2">Thank you for your purchase.</p>
          <p className="text-[#8E8E93] mb-8">Order #EH-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
          <p className="text-sm text-[#48484A] mb-8">A confirmation email has been sent to your inbox.</p>
          <Link to="/" className="btn-primary">Back to Home</Link>
        </div>
      </main>
    );
  }

  const handlePlaceOrder = () => {
    clearCart();
    setOrderPlaced(true);
    setStep(3);
  };

  return (
    <main className="pt-28 pb-20 bg-[#0A0A0B] min-h-screen">
      <div className="max-w-[1000px] mx-auto px-6 lg:px-10">
        <h1 className="text-[clamp(32px,4vw,64px)] font-bold mb-8" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          Checkout
        </h1>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-12">
          {[
            { num: 1, label: 'Cart', path: '/cart' },
            { num: 2, label: 'Checkout', path: '' },
            { num: 3, label: 'Complete', path: '' },
          ].map((s, i) => (
            <div key={s.num} className="flex items-center gap-2 flex-1">
              <Link to={s.path} className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                step >= s.num ? 'bg-[#B87333] text-white' : 'bg-[#1C1C1F] text-[#48484A]'
              }`}>
                {step > s.num ? <Check size={16} /> : s.num}
              </Link>
              <span className={`text-sm hidden sm:block ${step >= s.num ? 'text-[#F5F5F7]' : 'text-[#48484A]'}`}>
                {s.label}
              </span>
              {i < 2 && <div className={`flex-1 h-0.5 ${step > s.num ? 'bg-[#B87333]' : 'bg-[#1C1C1F]'}`} />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-[55%_45%] gap-10">
          {/* Forms */}
          <div className="space-y-8">
            {/* Contact */}
            <div className="bg-[#141416] rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Contact Information
              </h3>
              <div className="space-y-4">
                <input type="email" placeholder="Email" className="w-full bg-[#1C1C1F] border border-[#48484A] rounded-[10px] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#48484A] focus:border-[#B87333] focus:outline-none" />
                <input type="tel" placeholder="Phone" className="w-full bg-[#1C1C1F] border border-[#48484A] rounded-[10px] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#48484A] focus:border-[#B87333] focus:outline-none" />
              </div>
            </div>

            {/* Shipping */}
            <div className="bg-[#141416] rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Shipping Address
              </h3>
              <div className="space-y-4">
                <input type="text" placeholder="Full Name" className="w-full bg-[#1C1C1F] border border-[#48484A] rounded-[10px] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#48484A] focus:border-[#B87333] focus:outline-none" />
                <input type="text" placeholder="Address Line 1" className="w-full bg-[#1C1C1F] border border-[#48484A] rounded-[10px] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#48484A] focus:border-[#B87333] focus:outline-none" />
                <input type="text" placeholder="Address Line 2 (Optional)" className="w-full bg-[#1C1C1F] border border-[#48484A] rounded-[10px] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#48484A] focus:border-[#B87333] focus:outline-none" />
                <div className="grid grid-cols-3 gap-3">
                  <input type="text" placeholder="City" className="w-full bg-[#1C1C1F] border border-[#48484A] rounded-[10px] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#48484A] focus:border-[#B87333] focus:outline-none" />
                  <input type="text" placeholder="State" className="w-full bg-[#1C1C1F] border border-[#48484A] rounded-[10px] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#48484A] focus:border-[#B87333] focus:outline-none" />
                  <input type="text" placeholder="ZIP" className="w-full bg-[#1C1C1F] border border-[#48484A] rounded-[10px] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#48484A] focus:border-[#B87333] focus:outline-none" />
                </div>
              </div>
            </div>

            {/* Delivery */}
            <div className="bg-[#141416] rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Delivery Method
              </h3>
              <div className="space-y-3">
                {[
                  { key: 'standard', label: 'Standard Delivery', desc: '5-7 business days', price: 'Free' },
                  { key: 'express', label: 'Express Delivery', desc: '2-3 business days', price: '$29' },
                  { key: 'whiteglove', label: 'White Glove', desc: 'Includes installation', price: '$149' },
                ].map(opt => (
                  <button
                    key={opt.key}
                    onClick={() => setDeliveryMethod(opt.key)}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all text-left ${
                      deliveryMethod === opt.key ? 'border-[#B87333] bg-[#B87333]/5' : 'border-[#48484A]/50 bg-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Truck size={20} className={deliveryMethod === opt.key ? 'text-[#B87333]' : 'text-[#48484A]'} />
                      <div>
                        <p className="text-sm font-medium text-[#F5F5F7]">{opt.label}</p>
                        <p className="text-xs text-[#8E8E93]">{opt.desc}</p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-[#F5F5F7]">{opt.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Payment */}
            <div className="bg-[#141416] rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Payment Method
              </h3>
              <div className="space-y-3 mb-4">
                {[
                  { key: 'card', label: 'Credit Card', icon: CreditCard },
                  { key: 'paypal', label: 'PayPal', icon: Package },
                ].map(pay => (
                  <button
                    key={pay.key}
                    onClick={() => setPaymentMethod(pay.key)}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all text-left ${
                      paymentMethod === pay.key ? 'border-[#B87333] bg-[#B87333]/5' : 'border-[#48484A]/50 bg-transparent'
                    }`}
                  >
                    <pay.icon size={20} className={paymentMethod === pay.key ? 'text-[#B87333]' : 'text-[#48484A]'} />
                    <span className="text-sm font-medium text-[#F5F5F7]">{pay.label}</span>
                  </button>
                ))}
              </div>
              {paymentMethod === 'card' && (
                <div className="space-y-4">
                  <input type="text" placeholder="Card Number" className="w-full bg-[#1C1C1F] border border-[#48484A] rounded-[10px] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#48484A] focus:border-[#B87333] focus:outline-none" />
                  <div className="grid grid-cols-2 gap-3">
                    <input type="text" placeholder="MM/YY" className="w-full bg-[#1C1C1F] border border-[#48484A] rounded-[10px] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#48484A] focus:border-[#B87333] focus:outline-none" />
                    <input type="text" placeholder="CVV" className="w-full bg-[#1C1C1F] border border-[#48484A] rounded-[10px] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#48484A] focus:border-[#B87333] focus:outline-none" />
                  </div>
                  <input type="text" placeholder="Name on Card" className="w-full bg-[#1C1C1F] border border-[#48484A] rounded-[10px] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#48484A] focus:border-[#B87333] focus:outline-none" />
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:sticky lg:top-28 h-fit">
            <div className="bg-[#141416] rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Order Summary
              </h3>
              <div className="space-y-3 mb-6">
                {cart.map(item => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <img src={item.product.image} alt="" className="w-12 h-12 rounded-lg object-contain bg-[#1C1C1F] p-1" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#F5F5F7] truncate">{item.product.name}</p>
                      <p className="text-xs text-[#8E8E93]">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-sm text-[#F5F5F7]">
                      ${((item.product.salePrice ?? item.product.price) * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-[#48484A]/30 pt-4 space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-[#8E8E93]">Subtotal</span>
                  <span className="text-[#F5F5F7]">${cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#8E8E93]">Shipping</span>
                  <span className={shipping === 0 ? 'text-[#30D158]' : 'text-[#F5F5F7]'}>
                    {shipping === 0 ? 'Free' : `$${shipping}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#8E8E93]">Tax</span>
                  <span className="text-[#F5F5F7]">${tax.toLocaleString()}</span>
                </div>
              </div>
              <div className="border-t border-[#48484A]/30 pt-4 mb-6">
                <div className="flex justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="text-xl font-bold text-[#B87333]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    ${total.toLocaleString()}
                  </span>
                </div>
              </div>
              <button onClick={handlePlaceOrder} className="btn-primary w-full py-4">
                Place Order
              </button>
              <p className="text-center text-xs text-[#48484A] mt-4">
                By placing this order, you agree to our Terms and Privacy Policy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
