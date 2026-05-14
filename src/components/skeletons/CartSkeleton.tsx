import { Skeleton } from "@/components/ui/skeleton";

export function CartSkeleton() {
  return (
    <main className="pt-28 pb-20 px-4 md:px-6 bg-[#0A0A0B] min-h-screen">
      <div className="max-w-[1400px] mx-auto">
        <Skeleton className="h-10 w-32 rounded-lg mb-8" />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex gap-4 p-4 rounded-lg border border-border">
                <Skeleton className="h-24 w-24 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-5 w-48 rounded-lg" />
                  <Skeleton className="h-4 w-32 rounded-lg" />
                  <Skeleton className="h-4 w-24 rounded-lg" />
                </div>
                <div className="text-right space-y-2">
                  <Skeleton className="h-5 w-20 rounded-lg" />
                  <Skeleton className="h-6 w-16 rounded-lg" />
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="space-y-4 p-6 rounded-lg border border-border h-fit">
            <Skeleton className="h-8 w-32 rounded-lg" />
            <div className="space-y-3 border-t border-border pt-4">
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
