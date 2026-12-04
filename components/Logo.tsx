import React from 'react';
import Image from 'next/image';

interface LogoProps {
    variant?: 'full' | 'icon';
    width?: number;
    height?: number;
    className?: string;
    showText?: boolean;
}

export default function Logo({
    variant = 'full',
    width,
    height,
    className = '',
}: LogoProps) {
    const defaultWidth = variant === 'full' ? 50 : 48;
    const defaultHeight = variant === 'full' ? 50 : 48;

    const finalWidth = width || defaultWidth;
    const finalHeight = height || defaultHeight;

    const logoSrc = variant === 'full' ? '/impulse-logo-icon.svg' : '/impulse-logo-icon.svg';

    return (
        <div className={`inline-flex items-center group cursor-pointer transition-all duration-300 ${className}`}>
            <Image
                src={logoSrc}
                alt="Impulse Transact Logo"
                width={finalWidth}
                height={finalHeight}
                priority
                className="w-auto h-auto transition-transform duration-300 group-hover:scale-105 drop-shadow-md"
            />
        </div>
    );
}
