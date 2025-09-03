
import React, { useState } from 'react';
import { AplykaLogo, AwardIcon, EnvelopeIcon, EyeIcon, EyeSlashIcon, LineChartIcon, LockShieldIcon, ShieldIcon, StarIcon, SupportIcon, UserIcon, UsersIcon, UserCircleIcon } from './Icons';

interface LoginPageProps {
    onNavigateTo2FA: () => void;
    onNavigateToSignup: () => void;
}

const loginStats = [
    { value: '500K+', label: 'Active Users', Icon: UsersIcon },
    { value: '$2.5B+', label: 'Loans Funded', Icon: LineChartIcon },
    { value: '4.9/5', label: 'Avg Rating', Icon: StarIcon },
    { value: '98%', label: 'Success Rate', Icon: ShieldIcon },
];

export const LoginPage: React.FC<LoginPageProps> = ({ onNavigateTo2FA, onNavigateToSignup }) => {
    const [showPassword, setShowPassword] = useState(false);
    return (
        <div className="container mx-auto px-4 py-8">
            <header className="text-center max-w-4xl mx-auto">
                <div className="flex justify-center items-center gap-2 mb-4">
                    <AplykaLogo />
                    <span className="text-2xl font-bold text-slate-800">aplyka</span>
                </div>
                <div className="inline-block bg-sky-100 text-sky-600 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                    Welcome Back
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-slate-800">
                    Access Your Account
                </h1>
                <p className="mt-4 text-base text-slate-600">
                    Sign in to manage your loans, track applications, and access personalized financial recommendations.
                </p>
            </header>

            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
                {loginStats.map(stat => (
                    <div key={stat.label} className="text-center">
                        <p className="text-3xl font-bold text-blue-600">{stat.value}</p>
                        <p className="text-sm text-slate-500">{stat.label}</p>
                    </div>
                ))}
            </div>

            <div className="mt-8 text-center">
                <button className="text-sm text-gray-500 hover:text-gray-700 bg-white border border-gray-200 rounded-lg px-4 py-2 shadow-sm transition-colors">
                    &larr; Browse Loans Without Account
                </button>
            </div>

            <main className="mt-12 grid grid-cols-1 lg:grid-cols-5 lg:gap-12">
                <div className="lg:col-span-3">
                    <div className="bg-white rounded-xl shadow-lg p-6 md:p-10">
                        <div className="bg-emerald-50/50 p-4 rounded-lg flex items-center mb-6">
                            <UserIcon className="w-6 h-6 text-blue-600 mr-3" />
                            <h2 className="text-lg font-semibold text-slate-800">Sign In</h2>
                        </div>
                        <form className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">Email Address</label>
                                <div className="relative">
                                    <EnvelopeIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                                    <input type="email" id="email" placeholder="Enter your email" className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="password">Password</label>
                                <div className="relative">
                                    <LockShieldIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                                    <input type={showPassword ? 'text' : 'password'} id="password" placeholder="Enter your password" className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600">
                                        {showPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                                    </button>
                                </div>
                                <a href="#" className="text-xs text-blue-600 hover:underline text-right block mt-1">Forgot password?</a>
                            </div>
                             <button type="submit" className="w-full py-3 text-sm font-medium text-white bg-gradient-to-r from-sky-500 to-cyan-500 rounded-md shadow-sm hover:opacity-90 transition-opacity">
                                Sign In &rarr;
                            </button>
                             <div className="space-y-3">
                                <button type="button" className="w-full py-3 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 transition-colors">
                                    Try Demo Account (No 2FA)
                                </button>
                                <button type="button" onClick={onNavigateTo2FA} className="w-full py-3 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 transition-colors">
                                    Try Demo with 2FA
                                </button>
                            </div>
                            <p className="text-center text-sm text-gray-600">
                                Don't have an account? <button type="button" onClick={onNavigateToSignup} className="font-medium text-blue-600 hover:underline">Sign up here</button>
                            </p>
                        </form>
                    </div>
                </div>
                <aside className="lg:col-span-2 space-y-8 mt-12 lg:mt-0">
                    <div className="bg-white rounded-xl shadow-lg p-6">
                        <h3 className="text-lg font-semibold text-slate-800 flex items-center mb-4">Why Sign In?</h3>
                        <div className="space-y-4">
                           <div className="flex items-start"><div className="flex-shrink-0 w-8 h-8 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center mr-3 mt-1"><ShieldIcon className="w-5 h-5"/></div><div><h4 className="font-semibold text-slate-700">Secure & Trusted</h4><p className="text-sm text-slate-500">Bank-level security with 256-bit encryption</p></div></div>
                           <div className="flex items-start"><div className="flex-shrink-0 w-8 h-8 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center mr-3 mt-1"><LineChartIcon className="w-5 h-5"/></div><div><h4 className="font-semibold text-slate-700">Best Rates</h4><p className="text-sm text-slate-500">Access to competitive rates from top lenders</p></div></div>
                           <div className="flex items-start"><div className="flex-shrink-0 w-8 h-8 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center mr-3 mt-1"><SupportIcon className="w-5 h-5"/></div><div><h4 className="font-semibold text-slate-700">Expert Support</h4><p className="text-sm text-slate-500">24/7 customer support from financial experts</p></div></div>
                           <div className="flex items-start"><div className="flex-shrink-0 w-8 h-8 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center mr-3 mt-1"><AwardIcon className="w-5 h-5"/></div><div><h4 className="font-semibold text-slate-700">Award Winning</h4><p className="text-sm text-slate-500">Recognized for excellence in financial services</p></div></div>
                        </div>
                    </div>
                     <div className="bg-lime-50 rounded-xl p-6 border border-lime-200/50">
                        <h3 className="text-lg font-semibold text-slate-800 flex items-center mb-2"><LockShieldIcon className="w-6 h-6 text-lime-600 mr-2"/>Secure Login</h3>
                        <p className="text-sm text-slate-600">Your login is protected with multi-factor authentication and industry-standard encryption.</p>
                        <ul className="text-xs text-slate-500 mt-2 list-disc list-inside space-y-1">
                            <li>Multi-factor authentication</li>
                            <li>256-bit SSL encryption</li>
                            <li>Session monitoring</li>
                        </ul>
                    </div>
                     <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200/50">
                        <h3 className="text-lg font-semibold text-slate-800 flex items-center mb-2"><UserCircleIcon className="w-6 h-6 text-yellow-600 mr-2"/>Demo Accounts</h3>
                        <p className="text-sm text-slate-600">Regular Demo: <br/>user@example.com / demo123</p>
                        <p className="text-sm text-slate-600 mt-2">2FA Demo: <br/>user2fa@example.com / password123 <br/>Use code "123456" for 2FA.</p>
                    </div>
                </aside>
            </main>
        </div>
    );
};