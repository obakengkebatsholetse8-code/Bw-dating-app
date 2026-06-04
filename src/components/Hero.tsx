import { motion } from 'motion/react';
import { Users, Eye, Heart } from 'lucide-react';

interface HeroProps {
  onOpenSignup: () => void;
}

export function Hero({ onOpenSignup }: HeroProps) {
  return (
    <section className="relative pt-24 pb-12 lg:pt-32 lg:pb-16 overflow-hidden bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-r from-brand-500 via-brand-600 to-orange-400 rounded-[32px] p-8 md:p-12 lg:p-16 grid lg:grid-cols-2 gap-12 items-center overflow-hidden relative shadow-2xl shadow-brand-900/20">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[120%] h-[140%] bg-gradient-to-l from-black/20 to-transparent rounded-full blur-3xl pointer-events-none"></div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left relative z-10"
          >
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6 border border-white/30 text-white">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
              </span>
              <span>1,200+ Botswana singles online</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Meet Genuine Singles<br/><span className="text-brand-100 italic font-display">Across Botswana</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-brand-50 opacity-90 font-sans mb-8 max-w-2xl mx-auto lg:mx-0">
              Join thousands of Botswana singles looking for friendship, dating, and long-term relationships. Your perfect match could be just a click away.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={onOpenSignup}
                className="w-full sm:w-auto bg-white text-brand-600 px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-brand-900/20 hover:bg-slate-50"
              >
                Join Free Now
              </button>
              <a 
                href="#members"
                className="w-full sm:w-auto bg-transparent border-2 border-white/50 hover:bg-white/10 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-colors flex items-center justify-center space-x-2"
              >
                <Users className="w-5 h-5" />
                <span>Browse Singles</span>
              </a>
            </div>

            <div className="mt-8 flex items-center justify-center lg:justify-start space-x-4 text-sm text-white/80 bg-white/10 backdrop-blur-md inline-flex px-4 py-2 rounded-2xl border border-white/20">
              <Eye className="w-4 h-4 text-white" />
              <span><strong className="text-white font-semibold">25 people</strong> viewed your profile area</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block z-10"
          >
            <div className="relative rounded-[24px] overflow-hidden border-8 border-white shadow-2xl bg-white aspect-[4/5] max-w-sm mx-auto transform rotate-3 hover:translate-y-[-8px] hover:rotate-0 transition-transform duration-500">
               <img 
                 src="https://images.unsplash.com/photo-1549473448-5d710831cb67?q=80&w=800&auto=format&fit=crop" 
                 alt="Attractive smiling person"
                 className="w-full h-full object-cover"
               />
               <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-transparent p-8 pt-20">
                 <div className="flex justify-between items-end">
                   <div>
                     <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                       Thabo, 35
                       <div className="w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                     </h3>
                     <p className="text-slate-200 flex items-center gap-1 mt-1 text-sm">
                       📍 Mahalapye
                     </p>
                   </div>
                   <div className="bg-white/20 backdrop-blur-md rounded-full p-3">
                     <Heart className="w-6 h-6 text-white fill-white" />
                   </div>
                 </div>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
