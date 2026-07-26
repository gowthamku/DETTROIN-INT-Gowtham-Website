import React, { useState } from 'react';
import { X, Lock, UserCheck, ShieldCheck, ArrowRight, User } from 'lucide-react';
import { schoolInfo } from '../data/schoolData';

export default function PortalModal({ isOpen, onClose }) {
  const [role, setRole] = useState('Parent');
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isOpen) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserId('');
    setPassword('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="glass-card max-w-md w-full max-h-[92vh] flex flex-col rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-gold-500/30 bg-white dark:bg-slate-900">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-maroon-900 to-maroon-950 text-white p-4 sm:p-6 relative flex items-center justify-between shrink-0">
          <div>
            <div className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-gold-400 bg-white/10 px-2 sm:px-2.5 py-0.5 rounded-full">
              <Lock size={11} /> Secure Single Sign-On
            </div>
            <h3 className="text-lg sm:text-xl font-serif font-bold text-white mt-0.5">
              Vasant Valley Portal
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-300 hover:text-white p-1.5 sm:p-2 rounded-full hover:bg-white/10 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-8 overflow-y-auto flex-1">
          {isLoggedIn ? (
            <div className="text-center py-4 sm:py-6 space-y-4 animate-fade-in">
              <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto rounded-full bg-gold-100 dark:bg-gold-900/50 text-gold-600 dark:text-gold-400 flex items-center justify-center">
                <UserCheck size={28} />
              </div>
              <h4 className="text-lg sm:text-xl font-serif font-bold text-slate-900 dark:text-white">
                Welcome back, {userId || 'User'}!
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Logged into the <strong>{role} Dashboard</strong>.
              </p>
              <button
                onClick={handleLogout}
                className="w-full py-2.5 text-xs font-bold text-white bg-maroon-800 hover:bg-maroon-700 rounded-xl shadow"
              >
                Log Out of Session
              </button>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              
              <div>
                <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  Select User Account Type
                </label>
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                  {['Parent', 'Student', 'Teacher'].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`py-2 text-[11px] sm:text-xs font-bold rounded-xl transition ${
                        role === r
                          ? 'bg-maroon-800 text-white shadow'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-maroon-50'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] sm:text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {role} User ID / Admission No. *
                </label>
                <input
                  type="text"
                  required
                  placeholder={role === 'Parent' ? 'PAR-9821' : role === 'Student' ? 'VVS-2024-88' : 'TCH-004'}
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  className="w-full p-2.5 sm:p-3 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-maroon-800 outline-none text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] sm:text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Password / PIN *
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-2.5 sm:p-3 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-maroon-800 outline-none text-slate-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 text-xs sm:text-sm font-bold text-maroon-950 bg-gradient-to-r from-gold-400 to-gold-600 hover:from-gold-300 hover:to-gold-500 rounded-xl shadow-md transition flex items-center justify-center gap-2"
              >
                Access {role} Dashboard <ArrowRight size={16} />
              </button>

            </form>
          )}
        </div>

      </div>
    </div>
  );
}
