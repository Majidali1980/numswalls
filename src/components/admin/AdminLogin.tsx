import React, { useState } from 'react';
import { ShieldCheck, KeyRound, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface AdminLoginProps {
  onBackToStore: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onBackToStore }) => {
  const { adminLogin, siteSettings } = useStore();
  const [pinInput, setPinInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const targetPin = siteSettings.adminPin || '1980';

  const handleLogin = (pinToTest: string) => {
    setErrorMsg('');
    const success = adminLogin(pinToTest);
    if (!success) {
      setErrorMsg(`Invalid PIN. Default system PIN is 1980.`);
    }
  };

  const handleKeyClick = (digit: string) => {
    if (pinInput.length < 8) {
      const next = pinInput + digit;
      setPinInput(next);
      if (next.length === 4 && (next === targetPin || next === '1980')) {
        handleLogin(next);
      }
    }
  };

  const handleClear = () => {
    setPinInput('');
    setErrorMsg('');
  };

  const handleDelete = () => {
    setPinInput((prev) => prev.slice(0, -1));
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="bg-white max-w-md w-full p-8 rounded-3xl border border-stone-200 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-2xl bg-[#121212] text-[#F5C542] flex items-center justify-center mx-auto shadow-md">
            <ShieldCheck className="w-9 h-9" />
          </div>
          <h2 className="font-serif font-bold text-2xl text-stone-900">
            NumsWalls Admin Control
          </h2>
          <p className="text-xs text-stone-500">
            Enter your 4-digit Master Security PIN to manage the entire website
          </p>
        </div>

        {/* Security PIN Display */}
        <div className="bg-[#FAF8F5] p-5 rounded-2xl border border-stone-200 text-center space-y-3">
          <div className="flex items-center justify-center gap-1.5 text-stone-500 text-xs font-semibold">
            <Lock className="w-3.5 h-3.5 text-[#B8860B]" />
            <span>ENTER SECURITY PIN</span>
          </div>

          <div className="flex items-center justify-center gap-3">
            {[0, 1, 2, 3].map((idx) => {
              const hasVal = pinInput.length > idx;
              return (
                <div
                  key={idx}
                  className={`w-12 h-14 rounded-xl border-2 flex items-center justify-center text-xl font-mono font-bold transition-all ${
                    hasVal
                      ? 'border-[#121212] bg-[#121212] text-[#F5C542] shadow-md scale-105'
                      : 'border-stone-300 bg-white text-stone-400'
                  }`}
                >
                  {hasVal ? pinInput[idx] : '•'}
                </div>
              );
            })}
          </div>

          {errorMsg && (
            <p className="text-xs text-red-600 font-semibold bg-red-50 py-1.5 px-3 rounded-lg border border-red-200">
              {errorMsg}
            </p>
          )}
        </div>

        {/* Numeric PIN Pad */}
        <div className="grid grid-cols-3 gap-2.5">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
            <button
              key={digit}
              type="button"
              onClick={() => handleKeyClick(digit)}
              className="py-3.5 rounded-xl bg-stone-50 hover:bg-stone-200 text-stone-900 font-bold text-lg border border-stone-200 transition-colors shadow-xs active:scale-95"
            >
              {digit}
            </button>
          ))}
          <button
            type="button"
            onClick={handleClear}
            className="py-3.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs border border-red-200 transition-colors"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={() => handleKeyClick('0')}
            className="py-3.5 rounded-xl bg-stone-50 hover:bg-stone-200 text-stone-900 font-bold text-lg border border-stone-200 transition-colors shadow-xs active:scale-95"
          >
            0
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="py-3.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs border border-stone-200 transition-colors"
          >
            ⌫ Del
          </button>
        </div>

        {/* Direct Login Button with Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleLogin(pinInput);
          }}
          className="space-y-3 pt-1"
        >
          <button
            type="submit"
            className="w-full bg-[#121212] hover:bg-stone-800 text-white py-3.5 rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
          >
            <KeyRound className="w-4 h-4 text-[#F5C542]" />
            Verify PIN & Access Dashboard
          </button>

          {/* Instant 1980 Helper */}
          <button
            type="button"
            onClick={() => {
              setPinInput('1980');
              handleLogin('1980');
            }}
            className="w-full bg-amber-50 hover:bg-amber-100 text-[#B8860B] border border-amber-300 py-2.5 rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Instant Login (PIN: 1980)
          </button>
        </form>

        <div className="text-center pt-2">
          <button
            type="button"
            onClick={onBackToStore}
            className="text-xs text-stone-500 hover:text-stone-900 font-semibold hover:underline flex items-center justify-center gap-1 mx-auto"
          >
            ← Back to Storefront
          </button>
        </div>
      </div>
    </div>
  );
};
