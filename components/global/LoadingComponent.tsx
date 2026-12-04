import { HugeiconsIcon } from "@hugeicons/react";
import { Lightning } from "@hugeicons/core-free-icons";

export default function LoadingComponent() {
    return (
        <div className="flex h-full min-h-[60vh] w-full flex-col items-center justify-center gap-8">
            <div className="relative flex items-center justify-center">
                {/* Outer spinning ring */}
                <div className="absolute h-16 w-16 rounded-full border-4 border-primary/20 border-t-primary animate-spin"></div>
                {/* Inner pulsing lightning icon */}
                <HugeiconsIcon icon={Lightning} className="text-primary animate-pulse" size={28} />
            </div>
            <p className="text-sm font-medium text-muted-foreground animate-pulse">Loading...</p>
        </div>
    );
}