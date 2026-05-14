import { Skeleton } from "@/components/ui/skeleton";

export function AccountSkeleton() {
  return (
    <main className="pt-28 pb-20 px-4 md:px-6 bg-[#0A0A0B] min-h-screen">
      <div className="max-w-[1400px] mx-auto">
        <Skeleton className="h-10 w-40 rounded-lg mb-8" />

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 rounded-lg border border-border">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-24 rounded-lg" />
                  <Skeleton className="h-3 w-32 rounded-lg" />
                </div>
              </div>

              <div className="space-y-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-10 w-full rounded-lg" />
                ))}
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Profile section */}
            <div className="p-6 rounded-lg border border-border space-y-4">
              <Skeleton className="h-6 w-32 rounded-lg" />
              <div className="grid grid-cols-2 gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="space-y-2">
                    <Skeleton className="h-3 w-20 rounded-lg" />
                    <Skeleton className="h-8 w-full rounded-lg" />
                  </div>
                ))}
              </div>
              <Skeleton className="h-10 w-24 rounded-lg mt-4" />
            </div>

            {/* Recent orders section */}
            <div className="p-6 rounded-lg border border-border">
              <Skeleton className="h-6 w-32 rounded-lg mb-4" />
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-lg bg-secondary">
                    <Skeleton className="h-16 w-16 rounded-lg" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-40 rounded-lg" />
                      <Skeleton className="h-3 w-32 rounded-lg" />
                      <Skeleton className="h-3 w-24 rounded-lg" />
                    </div>
                    <Skeleton className="h-6 w-20 rounded-lg" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
