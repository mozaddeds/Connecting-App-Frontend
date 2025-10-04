'use client';

import { useState, useEffect } from 'react';
import SignInForm from '../SignIn/SignIn';
import SignUpForm from '../SignUp/SignUp';

export type AuthMode = 'signin' | 'signup';

export default function MainAuth() {
  const [mode, setMode] = useState<AuthMode>('signin');

  useEffect(() => {
    console.log(`🔄 MainAuth - Mode changed to: ${mode}`);
  }, [mode]);

  const toggleMode = () => {
    console.log(`🔄 MainAuth - Toggling mode from ${mode} to ${mode === 'signin' ? 'signup' : 'signin'}`);
    setMode(mode === 'signin' ? 'signup' : 'signin');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {mode === 'signin' ? 'Welcome Back' : 'Create Account'}
              </h1>
              <p className="text-gray-600">
                {mode === 'signin' 
                  ? 'Sign in to your account to continue' 
                  : 'Sign up for a new account'
                }
              </p>
            </div>

            {mode === 'signin' ? <SignInForm /> : <SignUpForm />}

            <div className="text-center mt-6">
              <p className="text-gray-600">
                {mode === 'signin' ? "Don't have an account? " : "Already have an account? "}
                <button
                  onClick={toggleMode}
                  className="text-indigo-600 hover:text-indigo-500 font-medium transition-colors duration-200"
                >
                  {mode === 'signin' ? 'Sign up' : 'Sign in'}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}