import { Skeleton } from "@/components/ui/skeleton";

export function ProductDetailSkeleton() {
  return (
    <main className="pt-28 pb-20 px-4 md:px-6 bg-[#0A0A0B] min-h-screen">
      <div className="max-w-[1400px] mx-auto">
        {/* Back button */}
        <Skeleton className="h-10 w-24 rounded-lg mb-8" />

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Image gallery */}
          <div>
            <Skeleton className="h-96 w-full rounded-lg mb-4" />
            <div className="flex gap-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-20 w-20 rounded-lg" />
              ))}
            </div>
          </div>

          {/* Product info */}
          <div className="space-y-6">
            <div>
              <Skeleton className="h-8 w-3/4 rounded-lg mb-2" />
              <Skeleton className="h-4 w-1/2 rounded-lg mb-4" />
            </div>

            {/* Rating */}
            <Skeleton className="h-6 w-40 rounded-lg" />

            {/* Price */}
            <div className="space-y-2">
              <Skeleton className="h-8 w-32 rounded-lg" />
              <Skeleton className="h-4 w-24 rounded-lg" />
            </div>

            {/* Add to cart section */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Skeleton className="h-10 w-32 rounded-lg" />
                <Skeleton className="h-10 w-10 rounded-lg" />
              </div>
              <Skeleton className="h-12 w-full rounded-lg" />
              <Skeleton className="h-12 w-full rounded-lg" />
            </div>

            {/* Delivery info */}
            <div className="space-y-3 pt-4 border-t border-border">
              <Skeleton className="h-5 w-64 rounded-lg" />
              <Skeleton className="h-5 w-56 rounded-lg" />
              <Skeleton className="h-5 w-72 rounded-lg" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-border mb-6">
          <div className="flex gap-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-5 w-24 rounded-lg" />
            ))}
          </div>
        </div>

        {/* Tab content */}
        <div className="space-y-4 mb-12">
          <Skeleton className="h-4 w-full rounded-lg" />
          <Skeleton className="h-4 w-5/6 rounded-lg" />
          <Skeleton className="h-4 w-11/12 rounded-lg" />
          <Skeleton className="h-4 w-4/5 rounded-lg" />
        </div>

        {/* Related products */}
        <div>
          <Skeleton className="h-8 w-48 rounded-lg mb-6" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-40 w-full rounded-lg" />
                <Skeleton className="h-4 w-3/4 rounded-lg" />
                <Skeleton className="h-5 w-20 rounded-lg" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
