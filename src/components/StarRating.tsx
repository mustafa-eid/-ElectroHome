import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  size?: number;
  showValue?: boolean;
  reviewCount?: number;
}

export default function StarRating({ rating, size = 16, showValue = false, reviewCount }: StarRatingProps) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {[1, 2, 3, 4, 5].map(star => {
          const filled = star <= Math.floor(rating);
          const half = !filled && star <= Math.ceil(rating) && rating % 1 >= 0.3;
          return (
            <Star
              key={star}
              size={size}
              className={filled ? 'text-[#FF9F0A] fill-[#FF9F0A]' : half ? 'text-[#FF9F0A] fill-[#FF9F0A]/50' : 'text-[#48484A]'}
            />
          );
        })}
      </div>
      {showValue && (
        <span className="text-xs text-[#8E8E93] ml-1">
          {rating}{reviewCount !== undefined && ` (${reviewCount})`}
        </span>
      )}
    </div>
  );
}
