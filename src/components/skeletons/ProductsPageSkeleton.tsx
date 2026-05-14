import { Skeleton } from "@/components/ui/skeleton";

export function ProductsPageSkeleton() {
  return (
    <main className="pt-28 pb-20 px-4 md:px-6 bg-[#0A0A0B] min-h-screen">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Skeleton className="h-10 w-48 mb-4 rounded-lg" />
          <Skeleton className="h-4 w-96 rounded-lg" />
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col md:flex-row gap-6 mb-8">
          <div className="md:w-64">
            {/* Filter section skeleton */}
            <div className="space-y-4">
              <Skeleton className="h-8 w-32 rounded-lg" />
              <div className="space-y-2">
                <Skeleton className="h-6 w-full rounded-lg" />
                <Skeleton className="h-6 w-full rounded-lg" />
                <Skeleton className="h-6 w-full rounded-lg" />
                <Skeleton className="h-6 w-full rounded-lg" />
              </div>
            </div>
          </div>

          <div className="flex-1">
            {/* Search bar */}
            <div className="flex gap-2 mb-6">
              <Skeleton className="flex-1 h-10 rounded-lg" />
              <Skeleton className="w-10 h-10 rounded-lg" />
            </div>

            {/* Sort dropdown */}
            <div className="mb-6">
              <Skeleton className="h-10 w-40 rounded-lg" />
            </div>

            {/* Products grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="h-48 w-full rounded-lg" />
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
        </div>
      </div>
    </main>
  );
}
