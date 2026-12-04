import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Lightning } from "@hugeicons/core-free-icons";

function Footer() {
    return (
        <footer className="w-full bg-primary text-primary-foreground mt-20">
            <div className="w-full max-w-6xl mx-auto px-6 md:px-12 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-2">
                    <div className="bg-primary-foreground rounded-full p-1">
                        <HugeiconsIcon icon={Lightning} className="text-primary" size={24} />
                    </div>
                    <span className="text-2xl font-bold">Impulse Transact</span>
                </div>
                
                <div className="flex gap-6 text-sm font-medium">
                    <Link href="#" className="hover:underline">Privacy Policy</Link>
                    <Link href="#" className="hover:underline">Terms of Service</Link>
                    <Link href="#" className="hover:underline">Contact Us</Link>
                </div>
                
                <div className="text-sm opacity-80">
                    &copy; {new Date().getFullYear()} Impulse Transact. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
export default Footer;