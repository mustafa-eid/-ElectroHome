import { Link } from 'react-router';
import { Heart, ArrowRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import ProductCard from '@/components/ProductCard';
import { usePageLoading } from '@/hooks/usePageLoading';
import { WishlistSkeleton } from '@/components/skeletons/WishlistSkeleton';

export default function Wishlist() {
  const isLoading = usePageLoading();
  const { wishlistProducts, wishlistCount } = useStore();

  if (isLoading && wishlistCount > 0) return <WishlistSkeleton />;

  if (wishlistCount === 0) {
    return (
      <main className="pt-28 pb-20 bg-[#0A0A0B] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-[#1C1C1F] flex items-center justify-center mx-auto mb-6">
            <Heart size={36} className="text-[#48484A]" />
          </div>
          <h1 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Your wishlist is empty
          </h1>
          <p className="text-[#8E8E93] mb-8">Save your favorite items to view them here.</p>
          <Link to="/products" className="btn-primary inline-flex items-center gap-2">
            Browse Products
            <ArrowRight size={18} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-28 pb-20 bg-[#0A0A0B] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <h1 className="text-[clamp(32px,4vw,64px)] font-bold mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          My Wishlist
        </h1>
        <p className="text-[#8E8E93] text-sm mb-10">{wishlistCount} item{wishlistCount !== 1 ? 's' : ''} saved</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </main>
  );
}
