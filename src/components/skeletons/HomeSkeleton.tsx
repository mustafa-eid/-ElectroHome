import { Skeleton } from "@/components/ui/skeleton";

export function HomeSkeleton() {
  return (
    <main className="pt-0 overflow-x-hidden bg-[#0A0A0B] min-h-screen">
      {/* Hero section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-transparent">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 w-full grid lg:grid-cols-2 gap-8 items-center pt-20">
          {/* Text Content */}
          <div className="order-2 lg:order-1 relative z-10 space-y-6">
            <Skeleton className="h-6 w-40 rounded-full" />
            <Skeleton className="h-16 w-full rounded-lg" />
            <Skeleton className="h-12 w-3/4 rounded-lg" />
            <div className="flex gap-4 pt-2">
              <Skeleton className="h-12 w-40 rounded-lg" />
              <Skeleton className="h-12 w-40 rounded-lg" />
            </div>
          </div>

          {/* Image skeleton */}
          <div className="order-1 lg:order-2">
            <Skeleton className="h-96 w-full rounded-lg" />
          </div>
        </div>
      </section>

      {/* Categories section */}
      <section className="py-16 px-4 md:px-6">
        <div className="max-w-[1400px] mx-auto">
          <Skeleton className="h-8 w-48 rounded-lg mb-8" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-24 w-full rounded-lg" />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products section */}
      <section className="py-16 px-4 md:px-6">
        <div className="max-w-[1400px] mx-auto">
          <Skeleton className="h-8 w-48 rounded-lg mb-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-48 w-full rounded-lg" />
                <Skeleton className="h-4 w-3/4 rounded-lg" />
                <Skeleton className="h-4 w-1/2 rounded-lg" />
                <div className="flex justify-between">
                  <Skeleton className="h-5 w-20 rounded-lg" />
                  <Skeleton className="h-8 w-20 rounded-lg" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials section */}
      <section className="py-16 px-4 md:px-6">
        <div className="max-w-[1400px] mx-auto">
          <Skeleton className="h-8 w-48 rounded-lg mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="p-6 rounded-lg border border-border space-y-4">
                <Skeleton className="h-4 w-full rounded-lg" />
                <Skeleton className="h-4 w-5/6 rounded-lg" />
                <Skeleton className="h-6 w-32 rounded-lg" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter section */}
      <section className="py-16 px-4 md:px-6">
        <div className="max-w-[1400px] mx-auto text-center space-y-6">
          <Skeleton className="h-8 w-64 rounded-lg mx-auto" />
          <Skeleton className="h-4 w-96 rounded-lg mx-auto" />
          <div className="flex gap-2 max-w-md mx-auto">
            <Skeleton className="flex-1 h-12 rounded-lg" />
            <Skeleton className="h-12 w-24 rounded-lg" />
          </div>
        </div>
      </section>
    </main>
  );
}
