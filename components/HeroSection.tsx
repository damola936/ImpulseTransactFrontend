import React from 'react';
import { Button } from "@/components/ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import { Lightning } from "@hugeicons/core-free-icons";

function HeroSection() {
    return (
        <div className={'relative w-full max-w-6xl mx-auto px-6 md:px-12 text-center flex flex-col items-center gap-6 pt-20 overflow-hidden'}>

            {/* Heading */}
            <h1 className={'relative z-10 text-6xl font-bold leading-tight'}>
                Blazing Fast <br />
                <span style={{
                    backgroundImage: 'linear-gradient(135deg, oklch(0.841 0.238 128.85), oklch(0.532 0.157 131.589))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                }}>
                    Instant Transactions
                </span>
            </h1>

            <p className={'relative z-10 text-lg text-muted-foreground max-w-xl'}>
                Seamlessly send, receive, and manage your transactions with our lightning-fast and reliable platform.
            </p>

            <div className={'relative z-10 flex gap-4 justify-center'}>
                <Button className={'cursor-pointer'}>Get Started</Button>
                <Button className={'cursor-pointer'} variant={'outline'}>Learn More</Button>
            </div>
        </div>
    );
}

export default HeroSection;
