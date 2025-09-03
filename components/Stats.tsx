
import React from 'react';
import { ChartIcon, UsersIcon, StarIcon, ShieldIcon } from './Icons';
import type { Stat } from '../types';

const statsData: Stat[] = [
  {
    value: '$2.5B+',
    label: 'Loans Funded',
    Icon: ChartIcon,
  },
  {
    value: '500K+',
    label: 'Happy Customers',
    Icon: UsersIcon,
  },
  {
    value: '4.9/5',
    label: 'Average Rating',
    Icon: StarIcon,
  },
  {
    value: '15+',
    label: 'Years of Trust',
    Icon: ShieldIcon,
  },
];

const StatItem: React.FC<{ stat: Stat }> = ({ stat }) => (
  <div className="flex flex-col items-center space-y-3">
    <div className="w-16 h-16 rounded-full bg-brand-navy-blue flex items-center justify-center text-white shadow-lg">
      <stat.Icon className="w-8 h-8" />
    </div>
    <div className="text-center">
      <p className="text-xl font-bold text-brand-blue">{stat.value}</p>
      <p className="text-sm text-slate-500">{stat.label}</p>
    </div>
  </div>
);

export const Stats: React.FC = () => {
  return (
    <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
      {statsData.map((stat) => (
        <StatItem key={stat.label} stat={stat} />
      ))}
    </div>
  );
};
