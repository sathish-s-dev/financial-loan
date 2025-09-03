
import React from 'react';
import { LockShieldIcon, ClockIcon, LineChartIcon, CheckCircleIcon } from './Icons';
import type { Benefit } from '../types';

const benefits: Benefit[] = [
  {
    title: 'Bank-Level Security',
    description: 'Your data is protected with 256-bit encryption and multi-factor authentication',
    Icon: LockShieldIcon,
  },
  {
    title: 'Fast Approval',
    description: 'Get pre-approved in minutes with our streamlined application process',
    Icon: ClockIcon,
  },
  {
    title: 'Best Rates',
    description: 'Access competitive rates from top lenders nationwide',
    Icon: LineChartIcon,
  },
  {
    title: 'No Hidden Fees',
    description: 'Transparent pricing with no origination fees or prepayment penalties',
    Icon: CheckCircleIcon,
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-brand-navy-blue flex items-center mb-4">
        <LockShieldIcon className="w-6 h-6  mr-2" />
        Why Choose Us?
      </h3>
      <div className="space-y-4">
        {benefits.map((benefit, index) => (
          <div key={index} className="flex items-start">
            <div className="flex-shrink-0 size-10 rounded-lg bg-brand-navy-blue text-white flex items-center justify-center mr-3 mt-1">
                <benefit.Icon className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-brand-gray">{benefit.title}</h4>
              <p className="text-sm text-brand-gray/50">{benefit.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
