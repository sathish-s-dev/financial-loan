
import type React from 'react';

export interface Stat {
    value: string;
    label: string;
    Icon: React.FC<{ className?: string }>;
}

export interface Benefit {
    title: string;
    description: string;
    Icon: React.FC<{ className?: string }>;
}

export interface Testimonial {
    name: string;
    role: string;
    rating: number;
    text: string;
}
