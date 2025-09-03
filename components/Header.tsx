
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center max-w-4xl mx-auto">
      <div className="inline-block bg-brand-navy-blue text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
        Trusted by 500K+ customers
      </div>
      <h1 className="text-4xl md:text-6xl font-bold text-slate-800">
        Take Charge of Your <span className="text-brand-blue">Financial Journey</span>
      </h1>
      <p className="mt-4 text-base md:text-lg text-slate-600">
        Join thousands of satisfied customers who have found their perfect loan solution. Get
        pre-approved in minutes with competitive rates and transparent terms.
      </p>
    </header>
  );
};
