import { X, Mail, Phone, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface AuthModalProps {
  isOpen: boolean;
  type: 'login' | 'signup';
  onClose: () => void;
  onSwitchType: (type: 'login' | 'signup') => void;
}

export function AuthModal({ isOpen, type, onClose, onSwitchType }: AuthModalProps) {
  const [step, setStep] = useState(1);
  const [method, setMethod] = useState<'email' | 'phone'>('email');

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm z-[100]"
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white rounded-[32px] shadow-2xl w-full max-w-md overflow-hidden z-[101]"
        >
          <div className="absolute top-4 right-4 z-10">
            <button 
              onClick={onClose}
              className="bg-slate-100 text-slate-500 hover:text-slate-900 rounded-full p-2 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-display font-bold text-slate-900 mb-2">
                {type === 'login' ? 'Welcome Back' : 'Join BwDate Free'}
              </h2>
              <p className="text-slate-500 text-sm">
                {type === 'login' 
                  ? 'Enter your details to access your account' 
                  : 'Start your journey to finding real connections'}
              </p>
            </div>

            <div className="flex bg-slate-100 rounded-full p-1 mb-6">
              <button 
                className={`flex-1 py-2 text-sm font-bold rounded-full transition-colors ${method === 'email' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                onClick={() => setMethod('email')}
              >
                Email
              </button>
              <button 
                className={`flex-1 py-2 text-sm font-bold rounded-full transition-colors ${method === 'phone' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                onClick={() => setMethod('phone')}
              >
                Phone
              </button>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              {type === 'signup' && method === 'email' && (
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all text-slate-900"
                    placeholder="Enter your name"
                  />
                </div>
              )}

              {method === 'email' ? (
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Email Address</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-slate-400" />
                    </div>
                    <input 
                      type="email" 
                      className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all text-slate-900"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Phone Number</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Phone className="h-5 w-5 text-slate-400" />
                    </div>
                    <input 
                      type="tel" 
                      className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all text-slate-900"
                      placeholder="+267 7X XXX XXX"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400" />
                  </div>
                  <input 
                    type="password" 
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all text-slate-900"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {type === 'signup' && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Age</label>
                    <input 
                      type="number" 
                      min="18"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all text-slate-900"
                      placeholder="18+"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Location</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all bg-white text-slate-900">
                      <option>Gaborone</option>
                      <option>Francistown</option>
                      <option>Maun</option>
                      <option>Palapye</option>
                      <option>Mahalapye</option>
                    </select>
                  </div>
                </div>
              )}

              <button 
                type="submit"
                className="w-full py-4 mt-6 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-full transition-all shadow-md hover:shadow-lg"
                onClick={() => {
                  alert(type === 'login' ? 'Login successful! Setting up session...' : 'Registration successful! Proceeding to profile setup...');
                  onClose();
                }}
              >
                {type === 'login' ? 'Log In' : 'Create Profile'}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-slate-500">
              <span className="bg-white px-2 text-slate-400">or continue with</span>
            </div>
            
            <button className="w-full mt-4 py-3 border border-slate-200 rounded-full font-bold text-slate-700 hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google
            </button>

             <p className="mt-8 text-center text-sm text-slate-600">
              {type === 'login' ? "Don't have an account? " : "Already have an account? "}
              <button 
                onClick={() => onSwitchType(type === 'login' ? 'signup' : 'login')}
                className="font-bold text-slate-900 hover:text-brand-500 transition-colors"
              >
                {type === 'login' ? 'Sign up' : 'Log in'}
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
