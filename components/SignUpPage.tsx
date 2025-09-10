
import React from 'react';
import { CustomerStories } from './CustomerStories';
import { DataSecure } from './DataSecure';
import { Header } from './Header';
import { MultiStepForm } from './MultiStepForm';
import { Stats } from './Stats';
import { WhyChooseUs } from './WhyChooseUs';
import { ArrowLeft } from 'lucide-react';

export const SignUpPage: React.FC = () => {
  return (
    <>
     <div className="flex h-64 bg-black relative p-4 md:p-8">
      <img src="/banner.png" className="w-full h-full object-cover absolute inset-0 z-[1] pointer-events-none" />
      <img src="/aplyka.png" className="h-48 relative z-[2]" />
     </div>
    <div className="container bg-white mx-auto px-4 py-8 md:py-16">
      <Header />
      <Stats />
      
      <div className="mt-8 text-center flex justify-center">
        <button className="text-sm text-brand-navy-blue flex items-center gap-2 bg-brand-green border border-gray-200 rounded-lg px-4 py-2 shadow-sm transition-colors">
          <ArrowLeft className="size-4" /> Back to Loan Comparison
        </button>
      </div>

      <main className="mt-12 grid grid-cols-1 lg:grid-cols-3 lg:gap-12">
        <div className="lg:col-span-2">
          <MultiStepForm />
        </div>
        <aside className="space-y-8 mt-12 lg:mt-0">
          <WhyChooseUs />
          <CustomerStories />
          <DataSecure />
        </aside>
      </main>
    </div>
    </>
  );
};
