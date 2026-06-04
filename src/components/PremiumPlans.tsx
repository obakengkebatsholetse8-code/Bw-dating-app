import { PREMIUM_PLANS } from '../data';
import { Check } from 'lucide-react';

export function PremiumPlans() {
  return (
    <section id="premium" className="py-24 bg-slate-900 text-white relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] bg-brand-600/20 rounded-full blur-[100px]"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            Upgrade Your Experience
          </h2>
          <p className="text-lg text-slate-400">
            Get more benefits, stand out, and find your perfect match faster with our premium membership plans.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {PREMIUM_PLANS.map((plan) => (
            <div 
              key={plan.id} 
              className={`rounded-[24px] p-8 ${
                plan.recommended 
                  ? 'bg-slate-800 border-2 border-brand-500 transform md:-translate-y-4 shadow-xl shadow-brand-900/20' 
                  : 'bg-white/5 border border-white/10 hover:bg-white/10 shadow-lg shadow-slate-900/50'
              } transition-all`}
            >
              {plan.recommended && (
                <div className="inline-block bg-brand-500 text-white text-[10px] font-bold px-2 py-1 rounded mb-4 tracking-wider">
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2 text-slate-50">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-mono font-bold text-white">{plan.price}</span>
                <span className={`text-sm ml-1 ${plan.recommended ? 'text-brand-200' : 'text-slate-400'}`}>
                  {plan.period}
                </span>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className={`w-5 h-5 mr-3 shrink-0 ${plan.recommended ? 'text-brand-400' : 'text-brand-500'}`} />
                    <span className={plan.recommended ? 'text-slate-200' : 'text-slate-300'}>{feature}</span>
                  </li>
                ))}
              </ul>
              <button 
                className={`w-full py-3 rounded-xl font-bold transition-all ${
                  plan.recommended 
                    ? 'bg-brand-500 text-white hover:bg-brand-600 shadow-md' 
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                Upgrade to Premium
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
