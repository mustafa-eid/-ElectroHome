import { Link } from 'react-router';
import { Heart, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Product } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import StarRating from './StarRating';

interface ProductCardProps {
  product: Product;
  showAddToCart?: boolean;
  compact?: boolean;
}

export default function ProductCard({ product, showAddToCart = true, compact = false }: ProductCardProps) {
  const { toggleWishlist, isInWishlist, addToCart } = useStore();
  
  if (!product) return null;

  const inWishlist = isInWishlist(product.id);
  const currentPrice = product.salePrice ?? product.price;
  const savings = product.salePrice ? product.price - product.salePrice : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-[#151516] rounded-2xl overflow-hidden border border-white/5 hover:border-[#B87333]/30 transition-all duration-300"
    >
      <Link 
        to={`/product/${product.id}`} 
        className="block relative aspect-square bg-black/20 overflow-hidden"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain p-6 transition-transform duration-700 group-hover:scale-110"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 px-2 py-0.5 bg-[#B87333] text-white text-[10px] font-bold uppercase rounded">
            {product.badge}
          </span>
        )}
      </Link>

      <div className="p-4">
        <p className="text-[10px] text-[#8E8E93] uppercase font-bold mb-1">{product.brand}</p>
        <Link to={`/product/${product.id}`}>
          <h3 className="text-[#F5F5F7] font-medium text-sm mb-2 line-clamp-1 hover:text-[#B87333]">
            {product.name}
          </h3>
        </Link>
        
        <div className="mb-3">
          <StarRating rating={product.rating} size={12} showValue reviewCount={product.reviewCount} />
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-[#B87333] font-bold">${currentPrice.toLocaleString()}</span>
            {product.salePrice && (
              <span className="text-[10px] text-[#8E8E93] line-through">${product.price.toLocaleString()}</span>
            )}
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={(e) => {
                e.preventDefault();
                toggleWishlist(product.id);
              }}
              className={`p-2 rounded-lg border border-white/5 hover:bg-white/5 ${inWishlist ? 'text-[#FF453A]' : 'text-[#8E8E93]'}`}
            >
              <Heart size={16} fill={inWishlist ? 'currentColor' : 'none'} />
            </button>
            {showAddToCart && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  addToCart(product, 1);
                }}
                className="p-2 rounded-lg bg-[#B87333] text-white hover:bg-[#A6672E]"
              >
                <ShoppingCart size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
