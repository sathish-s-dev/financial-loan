
import React from 'react';
import { ArrowLeftIcon, ShieldCheckIcon, UserCircleIcon } from './Icons';

interface TwoFactorAuthPageProps {
    onNavigateToLogin: () => void;
}

export const TwoFactorAuthPage: React.FC<TwoFactorAuthPageProps> = ({ onNavigateToLogin }) => {
    return (
        <div className="flex flex-col items-center justify-start min-h-screen p-4 pt-16">
            <div className="w-full max-w-md">
                <button onClick={onNavigateToLogin} className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mb-4">
                    <ArrowLeftIcon className="w-4 h-4" />
                    Back to Login
                </button>
            </div>
            <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg text-center">
                <div className="inline-block p-4 bg-gradient-to-br from-cyan-100 to-emerald-100 rounded-full mb-4">
                    <div className="p-3 bg-white rounded-full">
                        <ShieldCheckIcon className="w-8 h-8 text-teal-500" />
                    </div>
                </div>

                <h1 className="text-2xl font-bold text-slate-800">Two-Factor Authentication</h1>
                <p className="text-slate-600 mt-2">Enter the 6-digit code from your authenticator app.</p>

                <form className="mt-8 space-y-6">
                    <div className="relative">
                        <input
                            type="text"
                            defaultValue="user2fa@example.com"
                            disabled
                            className="w-full bg-gray-100 border-gray-300 rounded-md py-2 px-3 text-center text-sm text-gray-500"
                        />
                    </div>

                     <div>
                        <label htmlFor="otp-code" className="sr-only">Verification Code</label>
                        <input
                            type="text"
                            id="otp-code"
                            maxLength={6}
                            defaultValue="000000"
                            className="w-full text-center text-4xl font-mono tracking-[0.5em] bg-gray-50 border border-gray-300 rounded-md py-3 px-4 focus:ring-blue-500 focus:border-blue-500"
                        />
                         <p className="text-xs text-gray-500 mt-1">Enter the 6-digit code from your authenticator app</p>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 text-sm font-medium text-white bg-gradient-to-r from-teal-500 to-green-500 rounded-md shadow-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                    >
                        <ShieldCheckIcon className="w-5 h-5" />
                        Verify & Continue
                    </button>
                </form>

                 <div className="mt-6 border-t pt-6 space-y-4">
                    <div className="text-sm text-slate-600">
                        Didn't receive a code? 
                        <button className="font-medium text-blue-600 hover:underline ml-1">
                             Resend available in 21s
                        </button>
                    </div>

                    <div className="text-left bg-gray-50 p-4 rounded-lg border">
                        <h4 className="font-semibold text-sm text-slate-700">Having trouble?</h4>
                        <ul className="text-xs text-slate-500 mt-2 list-disc list-inside space-y-1">
                            <li>Make sure your device time is synchronized</li>
                            <li>Check your authenticator app (Google Authenticator, Authy, etc.)</li>
                            <li>Contact Support if you've lost access to your device</li>
                        </ul>
                    </div>
                    
                    <div className="bg-yellow-50 rounded-lg p-3 border border-yellow-200/50 text-sm text-yellow-800">
                        <span className="font-semibold">Demo:</span> Use code "123456" or any 6-digit number to continue.
                    </div>
                </div>
            </div>
        </div>
    );
};
