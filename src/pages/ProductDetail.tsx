import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { Heart, ShoppingCart, ArrowLeft, Truck, Shield, RotateCcw, Package } from 'lucide-react';
import { products } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import StarRating from '@/components/StarRating';
import ProductCard from '@/components/ProductCard';
import { motion, AnimatePresence } from 'framer-motion';
import { usePageLoading } from '@/hooks/usePageLoading';
import { ProductDetailSkeleton } from '@/components/skeletons/ProductDetailSkeleton';

type Tab = 'description' | 'specs' | 'reviews';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const productId = parseInt(id || '0');
  const product = products.find(p => p.id === productId);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<Tab>('description');
  const [activeImage, setActiveImage] = useState(0);
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const inWishlist = isInWishlist(productId);
  const isLoading = usePageLoading();
  if (isLoading) return <ProductDetailSkeleton />;

  if (!product) {
    return (
      <main className="pt-28 pb-20 bg-[#0A0A0B] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4 text-[#F5F5F7]">Product Not Found</h1>
          <Link to="/products" className="btn-primary">Back to Products</Link>
        </div>
      </main>
    );
  }

  const currentPrice = product.salePrice ?? product.price;
  const savings = product.salePrice ? product.price - product.salePrice : 0;
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const galleryImages = [product.image, product.image, product.image, product.image, product.image];

  const tabContent = {
    description: (
      <div className="text-[#8E8E93] leading-relaxed">
        <p className="mb-4">{product.description}</p>
        <p>Designed with premium materials and advanced technology, this {product.brand} appliance delivers exceptional performance and reliability. Perfect for modern homes that demand both style and functionality.</p>
      </div>
    ),
    specs: (
      <div className="grid sm:grid-cols-2 gap-4">
        {Object.entries(product.specs).map(([key, value], i) => (
          <div
            key={key}
            className={`flex justify-between py-3 px-4 rounded-lg ${i % 2 === 0 ? 'bg-[#1C1C1F]/50' : ''}`}
          >
            <span className="text-[#8E8E93] text-sm">{key}</span>
            <span className="text-[#F5F5F7] text-sm font-medium">{value}</span>
          </div>
        ))}
      </div>
    ),
    reviews: (
      <div className="space-y-6">
        <div className="flex items-center gap-6 mb-6">
          <div className="text-center">
            <div className="text-5xl font-bold text-[#B87333]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>{product.rating}</div>
            <StarRating rating={product.rating} size={18} />
            <p className="text-sm text-[#8E8E93] mt-1">{product.reviewCount} reviews</p>
          </div>
          <div className="flex-1 space-y-1.5">
            {[5, 4, 3, 2, 1].map(star => {
              const pct = star === 5 ? 68 : star === 4 ? 22 : star === 3 ? 7 : star === 2 ? 2 : 1;
              return (
                <div key={star} className="flex items-center gap-2">
                  <span className="text-xs text-[#8E8E93] w-4">{star}</span>
                  <div className="flex-1 h-2 bg-[#1C1C1F] rounded-full overflow-hidden">
                    <div className="h-full bg-[#FF9F0A] rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-xs text-[#8E8E93] w-8">{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>
        {/* Mock reviews */}
        {[
          { name: 'Michael S.', date: '2 weeks ago', rating: 5, text: 'Absolutely fantastic product. The build quality is top-notch and it looks amazing in our home. Highly recommend!' },
          { name: 'Lisa K.', date: '1 month ago', rating: 5, text: 'Worth every penny. Delivery was quick and the installation was straightforward. Very happy with this purchase.' },
          { name: 'David R.', date: '1 month ago', rating: 4, text: 'Great product overall. Works exactly as described. Only wish it came in more color options.' },
        ].map((review, i) => (
          <div key={i} className="border-t border-[#48484A]/30 pt-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-[#B87333]/20 flex items-center justify-center text-[#B87333] font-semibold text-sm">
                {review.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-medium text-[#F5F5F7]">{review.name}</p>
                <p className="text-xs text-[#48484A]">{review.date}</p>
              </div>
            </div>
            <StarRating rating={review.rating} size={14} />
            <p className="text-[#8E8E93] text-sm mt-2">{review.text}</p>
          </div>
        ))}
      </div>
    ),
  };

  return (
    <main className="pt-28 pb-20 bg-[#0A0A0B] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Breadcrumb */}
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-[#8E8E93] hover:text-[#B87333] transition-colors mb-6">
          <ArrowLeft size={16} />
          Back
        </button>

        {/* Main Product Area */}
        <div className="grid lg:grid-cols-[55%_45%] gap-10 lg:gap-16">
          {/* Image Gallery */}
          <div>
            <div className="bg-[#151516] border border-white/5 rounded-3xl overflow-hidden mb-4 relative shadow-2xl" style={{ aspectRatio: '1/1' }}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  src={galleryImages[activeImage]}
                  alt={product.name}
                  className="w-full h-full object-contain p-[5%] opacity-90"
                />
              </AnimatePresence>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
              {galleryImages.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-colors ${
                    activeImage === i ? 'border-[#B87333]' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-contain bg-[#151516] p-2 opacity-80" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <p className="text-xs uppercase tracking-wider text-[#B87333] font-semibold mb-2">{product.brand}</p>
            <h1 className="text-3xl lg:text-4xl font-bold mb-4 text-[#F5F5F7]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {product.name}
            </h1>
            <div className="flex items-center gap-3 mb-4">
              <StarRating rating={product.rating} showValue reviewCount={product.reviewCount} />
            </div>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold text-[#B87333]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                ${currentPrice.toLocaleString()}
              </span>
              {product.salePrice && (
                <>
                  <span className="text-lg text-[#8E8E93] line-through">${product.price.toLocaleString()}</span>
                  <span className="bg-[#30D158]/10 text-[#30D158] px-2.5 py-1 rounded-md text-xs font-semibold">
                    Save ${savings.toLocaleString()}
                  </span>
                </>
              )}
            </div>
            <p className="text-[#8E8E93] leading-relaxed mb-6">{product.description}</p>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {[
                { icon: Truck, label: 'Free Delivery' },
                { icon: Shield, label: '2 Year Warranty' },
                { icon: RotateCcw, label: '30-Day Returns' },
                { icon: Package, label: product.inStock ? 'In Stock' : 'Out of Stock' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-[#8E8E93]">
                  <Icon size={18} className="text-[#B87333] shrink-0" />
                  <span>{label}</span>
                </div>
              ))}
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <label className="text-sm font-medium text-[#F5F5F7] mb-2 block">Quantity</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-xl bg-[#151516] border border-white/5 flex items-center justify-center text-[#F5F5F7] hover:border-[#B87333] hover:text-[#B87333] transition-colors text-lg"
                >
                  -
                </button>
                <span className="w-12 text-center font-semibold text-[#F5F5F7]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-xl bg-[#151516] border border-white/5 flex items-center justify-center text-[#F5F5F7] hover:border-[#B87333] hover:text-[#B87333] transition-colors text-lg"
                >
                  +
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3">
              <button
                onClick={() => addToCart(product, quantity)}
                className="btn-primary w-full flex items-center justify-center gap-2 py-4 shadow-lg"
              >
                <ShoppingCart size={20} />
                Add to Cart
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`btn-secondary w-full flex items-center justify-center gap-2 py-4 border-white/10 text-[#F5F5F7] hover:border-[#B87333] ${
                  inWishlist ? 'border-[#FF453A] text-[#FF453A] hover:border-[#FF453A]' : ''
                }`}
              >
                <Heart size={20} fill={inWishlist ? 'currentColor' : 'none'} />
                {inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="flex gap-6 border-b border-white/5 mb-8">
            {([
              { key: 'description', label: 'Description' },
              { key: 'specs', label: 'Specifications' },
              { key: 'reviews', label: 'Reviews' },
            ] as const).map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`pb-4 text-sm font-medium transition-colors relative ${
                  activeTab === tab.key ? 'text-[#B87333]' : 'text-[#8E8E93] hover:text-[#F5F5F7]'
                }`}
              >
                {tab.label}
                {activeTab === tab.key && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#B87333]" 
                  />
                )}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="bg-[#151516] p-8 rounded-3xl border border-white/5 shadow-2xl">
                {tabContent[activeTab]}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h3 className="text-2xl font-bold mb-8 text-[#F5F5F7]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              You May Also Like
            </h3>
            <div className="relative">
              <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar">
                {relatedProducts.map(p => (
                  <div key={p.id} className="min-w-[280px] w-[280px] snap-start">
                    <ProductCard product={p} showAddToCart={false} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
