
import React from 'react';
import { StarOutlineIcon, StarSolidIcon } from './Icons';
import type { Testimonial } from '../types';

const testimonials: Testimonial[] = [
    {
        name: 'Sarah Johnson',
        role: 'Small Business Owner',
        rating: 5,
        text: '“Got approved for my business loan in just 2 hours. The process was incredibly smooth!”'
    },
    {
        name: 'Michael Chen',
        role: 'Teacher',
        rating: 5,
        text: '“Found the perfect personal loan rate. Saved over $2,000 compared to my bank’s offer.”'
    },
    {
        name: 'Emily Rodriguez',
        role: 'Recent Graduate',
        rating: 5,
        text: '“The student loan refinancing options helped me reduce my monthly payments significantly.”'
    }
];

const StarRating: React.FC<{ rating: number }> = ({ rating }) => (
    <div className="flex items-center">
        {[...Array(5)].map((_, i) =>
            i < rating ? <StarSolidIcon key={i} className="w-4 h-4 text-yellow-400" /> : <StarOutlineIcon key={i} className="w-4 h-4 text-yellow-400" />
        )}
    </div>
);

export const CustomerStories: React.FC = () => {
    return (
        <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-brand-navy-blue flex items-center mb-4">
                <StarOutlineIcon className="w-6 h-6  mr-2" />
                Customer Stories
            </h3>
            <div className="space-y-6">
                {testimonials.map((testimonial, index) => (
                    <div key={index} className="border-l-4 border-blue-300 pl-4">
                        <StarRating rating={testimonial.rating} />
                        <p className="text-sm text-slate-600 mt-1">{testimonial.text}</p>
                        <p className="text-sm font-semibold text-slate-800 mt-2">{testimonial.name}</p>
                        <p className="text-xs text-slate-500">{testimonial.role}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};
