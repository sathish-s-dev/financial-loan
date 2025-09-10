
import React from 'react';

export const Header: React.FC = () => {
  return (
    <>
    <header className="text-center max-w-4xl mx-auto">

      <div className="inline-block bg-brand-navy-blue text-white text-xs font-semibold px-3 pt-1 pb-1.5 rounded-full mb-4">
        Trusted by 500K+ customers
      </div>
      <h1 className="text-4xl md:text-5xl font-bold text-brand-blue">
        Take Charge of Your Financial Journey
      </h1>
      <p className="mt-4 text-base md:text-lg text-slate-600">
        Find, compare, and choose the best financial products for you.
      </p>
    </header>
    </>
  );
};
