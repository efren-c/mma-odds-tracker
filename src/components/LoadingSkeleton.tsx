import { cn } from "@/lib/utils";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> { }

export function Skeleton({ className, ...props }: SkeletonProps) {
    return (
        <div
            className={cn("animate-pulse rounded-md bg-zinc-800/50", className)}
            {...props}
        />
    );
}

export function EventSkeleton() {
    return (
        <div className="w-full h-48 bg-zinc-900 border border-zinc-800 rounded-lg p-6 mb-4">
            <div className="flex justify-between mb-6">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-6 w-24" />
            </div>
            <div className="flex items-center gap-4">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="space-y-2">
                    <Skeleton className="h-8 w-64" />
                    <Skeleton className="h-4 w-40" />
                </div>
            </div>
        </div>
    );
}

export function OddsSkeleton() {
    return (
        <div className="max-w-5xl mx-auto p-6 md:p-12">
            <div className="mb-8 flex gap-4">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-6 w-24" />
            </div>

            <div className="mb-10 text-center space-y-4">
                <Skeleton className="h-8 w-64 mx-auto" />
                <Skeleton className="h-16 w-3/4 mx-auto" />
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden">
                <div className="h-12 border-b border-zinc-800 bg-zinc-950/50" />
                {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="h-24 border-b border-zinc-800 p-6 flex items-center justify-between">
                        <Skeleton className="h-12 w-32" />
                        <Skeleton className="h-10 w-24" />
                        <Skeleton className="h-10 w-24" />
                    </div>
                ))}
            </div>
        </div>
    );
}
