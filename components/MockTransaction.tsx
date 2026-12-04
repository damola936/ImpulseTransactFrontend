import { Bag, Lightning } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import Image from "next/image"

function MockTransaction() {
    return (
        /* glassmorphism container design */
        <div className="w-full max-w-3xl md:max-w-4xl mx-auto border rounded-xl shadow-2xl p-4 backdrop-blur-md flex items-center justify-center gap-4 mt-20 relative border-border/80 bg-card/60 overflow-hidden">
            {/* Inline keyframes for the moving light beam */}
            <style>{`
                @keyframes pulseBeam {
                    0% { transform: translateX(-100%); opacity: 0; }
                    30% { opacity: 1; }
                    70% { opacity: 1; }
                    100% { transform: translateX(200%); opacity: 0; }
                }
                .animate-beam {
                    animation: pulseBeam 2.4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
                }
            `}</style>
            <div className="flex flex-col gap-2 min-w-0 flex-1">
                {/* Avatar and full name */}
                <div className="flex flex-col items-center gap-2">
                    <Image
                        src="/man.jpg"
                        alt="Profile Avatar"
                        width={50}
                        height={50}
                        className="rounded-full"
                    />
                    <p className="text-lg font-medium">John Doe</p>
                    <p className="text-xs text-muted-foreground">Personal Account</p>
                </div>
                {/* Transaction type */}
                <div className="flex items-center justify-center gap-2">
                    <HugeiconsIcon icon={Bag} width={24} height={24} className="text-primary" />
                    <p className="text-md font-medium">Food and groceries</p>
                </div>
                {/* Amount */}
                <div className="flex items-center justify-center">
                    <p className="text-sm font-medium text-muted-foreground">-$100</p>
                </div>
            </div>
            <div className="flex items-center justify-center flex-2 min-w-[100px] relative px-2">
                <div className="relative flex-1 h-[2px] bg-border overflow-hidden rounded-full">
                    <div className="absolute inset-y-0 w-20 bg-linear-to-r from-transparent via-primary to-transparent animate-beam" />
                </div>
                <div className="relative z-10 flex items-center justify-center w-11 h-11 rounded-full bg-background border border-primary/40 shadow-lg shadow-primary/20 shrink-0 mx-1">
                    <HugeiconsIcon icon={Lightning} size={22} className="text-primary animate-pulse" />
                    <div className="absolute inset-0 rounded-full bg-primary/20 blur-sm z-10"></div>
                </div>
                <div className="relative flex-1 h-[2px] bg-border overflow-hidden rounded-full">
                    <div className="absolute inset-y-0 w-20 bg-linear-to-r from-transparent via-primary to-transparent animate-beam" style={{ animationDelay: "1s" }} />
                </div>
            </div>
            <div className="flex flex-col gap-2 min-w-0 flex-1">
                {/* Avatar and full name */}
                <div className="flex flex-col items-center gap-2">
                    <Image
                        src="/woman.jpg"
                        alt="Profile Avatar"
                        width={50}
                        height={50}
                        className="rounded-full"
                    />
                    <p className="text-lg font-medium">Jane Doe</p>
                    <p className="text-xs text-muted-foreground">Merchant Account</p>
                </div>
                {/* Transaction type */}
                <div className="flex items-center justify-center gap-2">
                    <HugeiconsIcon icon={Bag} width={24} height={24} className="text-primary" />
                    <p className="text-md font-medium">Food and groceries</p>
                </div>
                {/* Amount */}
                <div className="flex items-center justify-center">
                    <p className="text-sm font-medium text-primary">+$100</p>
                </div>
            </div>
        </div>
    )
}
export default MockTransaction