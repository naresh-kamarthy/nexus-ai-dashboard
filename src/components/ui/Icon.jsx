import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility for merging tailwind classes safely
 */
export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const Icon = ({ icon: LucideIcon, className, size = 20, ...props }) => {
    if (!LucideIcon) return null;
    return (
        <LucideIcon
            size={size}
            className={cn("shrink-0", className)}
            {...props}
        />
    );
};
