
import React from 'react';

export const FloatingNav: React.FC<{ onNavigate: () => void }> = ({ onNavigate }) => {
  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-50">
      <button onClick={onNavigate} className="w-10 h-10 bg-slate-800 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500">
        <span className="font-bold text-lg">N</span>
      </button>
    </div>
  );
};
