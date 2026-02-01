import { Skeleton } from "@/components/ui/skeleton"

export default function ProductCardSkeleton() {
  return (
    <div className="rounded-xl border bg-card p-4 shadow-sm">
      <Skeleton className="mb-4 h-40 w-full rounded-lg" />

      <Skeleton className="mb-2 h-5 w-3/4" />
      <Skeleton className="mb-4 h-5 w-1/3" />

      <Skeleton className="h-9 w-full rounded-md" />
    </div>
  )
}
