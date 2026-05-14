import { Skeleton } from "@/components/ui/skeleton";

export function WishlistSkeleton() {
  return (
    <main className="pt-28 pb-20 px-4 md:px-6 bg-[#0A0A0B] min-h-screen">
      <div className="max-w-[1400px] mx-auto">
        <Skeleton className="h-10 w-32 rounded-lg mb-8" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-4">
              <div className="relative">
                <Skeleton className="h-48 w-full rounded-lg" />
                <Skeleton className="h-8 w-8 rounded-full absolute top-2 right-2" />
              </div>
              <Skeleton className="h-4 w-3/4 rounded-lg" />
              <Skeleton className="h-4 w-1/2 rounded-lg" />
              <div className="flex justify-between pt-2">
                <Skeleton className="h-5 w-20 rounded-lg" />
                <Skeleton className="h-8 w-20 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
