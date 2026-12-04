"use client"
import { HugeiconsIcon } from "@hugeicons/react";
import { Lightning } from "@hugeicons/core-free-icons";
import { Login } from "@/components/authentication/Login";
import { SignUp } from "@/components/authentication/SignUp";
import { useState } from "react";
import Link from "next/link";

function AuthenticationPage() {
    const [authPage, setAuthPage] = useState<string>("login")
    return (
        <div className="flex min-h-screen w-full">
            {/* Left Side - Marketing Banner */}
            <div className="relative hidden w-1/2 flex-col bg-primary dark:bg-primary-foreground p-10 text-primary-foreground dark:text-primary lg:flex items-center justify-center overflow-hidden transition-colors duration-300">
                {/* Subtle Background Pattern (Optional Grid) */}
                <div className="absolute inset-0 opacity-10"
                    style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '24px 24px' }}>
                </div>

                {/* Ambient Glows */}
                <div className="absolute -top-20 -left-20 w-96 h-96 bg-white/10 dark:bg-primary/5 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-black/10 dark:bg-primary/5 rounded-full blur-3xl"></div>

                <div className="relative z-10 flex items-center gap-2 font-bold text-2xl">
                    <div className="bg-primary-foreground dark:bg-primary rounded-lg p-1.5 shadow-sm transition-colors duration-300">
                        <HugeiconsIcon icon={Lightning} className="text-primary dark:text-primary-foreground" size={24} />
                    </div>
                    <Link href="/">
                        Impulse Transact
                    </Link>
                </div>

                <div className="relative z-10 flex flex-1 flex-col justify-center gap-6 mt-12 max-w-xl">
                    <div className="inline-flex items-center w-fit px-3 py-1 rounded-full bg-black/10 dark:bg-primary/10 backdrop-blur-sm border border-black/10 dark:border-primary/20 text-xs font-semibold uppercase tracking-widest text-primary-foreground/90 dark:text-primary/90 transition-colors duration-300">
                        Top Rated Fintech Platform
                    </div>

                    <h1 className="text-5xl font-black leading-tight tracking-tight">
                        Move money at the <br /> speed of light.
                    </h1>

                    <p className="text-lg text-primary-foreground/80 dark:text-primary/80 leading-relaxed max-w-md transition-colors duration-300">
                        Join over 10,000+ fast-growing businesses & people that trust Impulse to settle their transactions globally with bank-grade security.
                    </p>

                    {/* Glassmorphic Testimonial Card */}
                    <div className="mt-12 p-6 rounded-2xl border border-black/10 dark:border-primary/20 bg-black/5 dark:bg-primary/5 backdrop-blur-md shadow-xl w-full max-w-md transition-colors duration-300">
                        <p className="text-primary-foreground/90 dark:text-primary/90 italic leading-relaxed">
                            &#34;Switching to Impulse Transact reduced our cross-border payment latency from days to literally milliseconds. The day-to-day experience is unmatched.&#34;
                        </p>
                        <div className="mt-4 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-black/10 dark:bg-primary/20 flex items-center justify-center font-bold">
                                JD
                            </div>
                            <div>
                                <p className="font-semibold text-sm">Jane Doe</p>
                                <p className="text-xs text-primary-foreground/70 dark:text-primary/70">VP of Finance, GlobalCorp</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative z-10 mt-auto text-sm text-primary-foreground/60 dark:text-primary/60 flex gap-4 transition-colors duration-300">
                    <span>© {new Date().getFullYear()} Impulse Transact</span>
                    <a href="#" className="hover:text-primary-foreground dark:hover:text-primary transition-colors">Privacy</a>
                    <a href="#" className="hover:text-primary-foreground dark:hover:text-primary transition-colors">Terms</a>
                </div>
            </div>

            {/* Right Side - Forms */}
            <div className="flex w-full flex-col justify-center items-center lg:w-1/2 p-8">
                {
                    authPage === 'login' ? (
                        <Login toggleAuth={() => { setAuthPage('register') }} />
                    ) : (
                        <SignUp toggleAuth={() => { setAuthPage('login') }} />
                    )
                }
            </div>
        </div>
    )
}
export default AuthenticationPage