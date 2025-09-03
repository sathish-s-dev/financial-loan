
import React, { useState } from 'react';
import { FloatingNav } from './components/FloatingNav';
import { LoginPage } from './components/LoginPage';
import { SignUpPage } from './components/SignUpPage';
import { TwoFactorAuthPage } from './components/TwoFactorAuthPage';

const App: React.FC = () => {
  const [view, setView] = useState<'signup' | 'login' | '2fa'>('signup');

  const handleNavigate = () => {
    setView(current => {
        if (current === 'signup') return 'login';
        if (current === 'login') return '2fa';
        return 'signup';
    });
  };

  const renderView = () => {
    switch (view) {
      case 'login':
        return <LoginPage onNavigateTo2FA={() => setView('2fa')} onNavigateToSignup={() => setView('signup')} />;
      case '2fa':
        return <TwoFactorAuthPage onNavigateToLogin={() => setView('login')} />;
      case 'signup':
      default:
        return <SignUpPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 font-sans text-slate-800">
      <FloatingNav onNavigate={handleNavigate} />
      {renderView()}
    </div>
  );
};

export default App;
