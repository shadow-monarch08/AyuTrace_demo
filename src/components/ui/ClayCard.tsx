'use client';

import React from 'react';

interface ClayCardProps {
    children: React.ReactNode;
    hoverEffect?: boolean;
    className?: string;
    onClick?: () => void;
}

export function ClayCard({ children, hoverEffect = false, className = "", onClick }: ClayCardProps) {
    return (
        <div
            onClick={onClick}
            className={`
        relative rounded-3xl bg-clay-200 p-8 
        transition-all duration-500 ease-in-out
        ${hoverEffect
                    ? 'shadow-clay hover:shadow-turmeric hover:-translate-y-2'
                    : 'shadow-clay'
                }
        ${className}
      `}
        >
            {/* Optional internal glass overlay for the "Tech" feel over the "Clay" base */}
            <div className="absolute inset-0 bg-linear-to-br from-white/40 to-transparent rounded-3xl pointer-events-none mix-blend-overlay"></div>

            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
}
