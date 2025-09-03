
import React from 'react';
import { DataSecureIcon } from './Icons';

export const DataSecure: React.FC = () => {
  return (
    <div className="bg-blue-50 rounded-xl p-6 border border-blue-200/50">
      <h3 className="text-lg font-semibold text-slate-800 flex items-center mb-2">
        <DataSecureIcon className="w-6 h-6 text-blue-600 mr-2" />
        Your Data is Secure
      </h3>
      <p className="text-sm text-slate-600">
        We use industry-standard encryption and never share your personal information with third parties without your consent.
      </p>
    </div>
  );
};
