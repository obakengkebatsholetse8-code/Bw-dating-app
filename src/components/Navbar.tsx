import { useState } from 'react';
import { Heart, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenAuth: (type: 'login' | 'signup') => void;
}

export function Navbar({ onOpenAuth }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-tr from-brand-500 to-orange-400 rounded-lg flex items-center justify-center shadow-lg shadow-brand-200">
              <Heart className="w-6 h-6 text-white" fill="currentColor" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900">
              BwDate
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-6 text-sm font-semibold text-slate-500">
            <a href="#how-it-works" className="hover:text-brand-500 transition-colors">How it works</a>
            <a href="#members" className="hover:text-brand-500 transition-colors">Singles</a>
            <a href="#premium" className="hover:text-brand-500 transition-colors">Premium</a>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <button 
              onClick={() => onOpenAuth('login')}
              className="text-sm font-bold text-slate-600 hover:text-brand-500 transition-colors"
            >
              Log in
            </button>
            <button 
              onClick={() => onOpenAuth('signup')}
              className="px-6 py-2.5 bg-slate-900 text-white rounded-full text-sm font-bold shadow-md hover:bg-slate-800 transition-all"
            >
              Join Free Now
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 pt-2 pb-6 space-y-4 shadow-lg shadow-slate-200/20">
          <a href="#how-it-works" className="block text-sm font-semibold text-slate-500 hover:text-brand-500" onClick={() => setIsOpen(false)}>How it works</a>
          <a href="#members" className="block text-sm font-semibold text-slate-500 hover:text-brand-500" onClick={() => setIsOpen(false)}>Singles</a>
          <a href="#premium" className="block text-sm font-semibold text-slate-500 hover:text-brand-500" onClick={() => setIsOpen(false)}>Premium</a>
          <div className="pt-4 border-t border-slate-100 flex flex-col space-y-3">
            <button 
              onClick={() => { onOpenAuth('login'); setIsOpen(false); }}
              className="w-full text-center py-2.5 text-sm font-bold text-slate-600 border border-slate-200 rounded-full"
            >
              Log in
            </button>
            <button 
              onClick={() => { onOpenAuth('signup'); setIsOpen(false); }}
              className="w-full text-center py-2.5 bg-slate-900 text-white text-sm font-bold rounded-full"
            >
              Join Free Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
