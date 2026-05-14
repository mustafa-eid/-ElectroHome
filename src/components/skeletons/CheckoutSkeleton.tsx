import { Skeleton } from "@/components/ui/skeleton";

export function CheckoutSkeleton() {
  return (
    <main className="pt-28 pb-20 px-4 md:px-6 bg-[#0A0A0B] min-h-screen">
      <div className="max-w-[1400px] mx-auto">
        <Skeleton className="h-10 w-32 rounded-lg mb-8" />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Shipping address */}
            <div>
              <Skeleton className="h-7 w-40 rounded-lg mb-6" />
              <div className="grid grid-cols-2 gap-4 mb-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-10 rounded-lg col-span-2 sm:col-span-1" />
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-border" />

            {/* Shipping method */}
            <div>
              <Skeleton className="h-7 w-40 rounded-lg mb-6" />
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Skeleton key={i} className="h-12 w-full rounded-lg" />
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-border" />

            {/* Payment */}
            <div>
              <Skeleton className="h-7 w-40 rounded-lg mb-6" />
              <div className="grid grid-cols-2 gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-10 rounded-lg col-span-2 sm:col-span-1" />
                ))}
              </div>
            </div>
          </div>

          {/* Order summary */}
          <div className="space-y-6 p-6 rounded-lg border border-border h-fit">
            <Skeleton className="h-8 w-40 rounded-lg" />
            <div className="space-y-4">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="flex gap-3 pb-4 border-b border-border">
                  <Skeleton className="h-16 w-16 rounded-lg" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-24 rounded-lg" />
                    <Skeleton className="h-4 w-16 rounded-lg" />
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-2 border-t border-border pt-4">
              <div className="flex justify-between">
                <Skeleton className="h-4 w-20 rounded-lg" />
                <Skeleton className="h-4 w-16 rounded-lg" />
              </div>
              <div className="flex justify-between">
                <Skeleton className="h-4 w-20 rounded-lg" />
                <Skeleton className="h-4 w-16 rounded-lg" />
              </div>
              <div className="flex justify-between pt-2 border-t border-border">
                <Skeleton className="h-5 w-20 rounded-lg" />
                <Skeleton className="h-5 w-20 rounded-lg" />
              </div>
            </div>
            <Skeleton className="h-12 w-full rounded-lg" />
          </div>
        </div>
      </div>
    </main>
  );
}
