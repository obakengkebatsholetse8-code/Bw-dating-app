import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white pt-16 pb-8 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-tr from-brand-500 to-orange-400 rounded-lg flex items-center justify-center shadow-lg shadow-brand-200 mr-2">
                <Heart className="h-6 w-6 text-white fill-currentColor" />
              </div>
              <span className="text-xl font-display font-bold text-slate-900 tracking-tight">
                BwDate
              </span>
            </div>
            <p className="text-slate-500 text-sm mb-6">
              The premier platform connecting genuine singles across Botswana for meaningful relationships.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><a href="#" className="hover:text-brand-600 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand-600 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-brand-600 transition-colors">Success Stories</a></li>
              <li><a href="#" className="hover:text-brand-600 transition-colors">Careers</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><a href="#" className="hover:text-brand-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-600 transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-brand-600 transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-brand-600 transition-colors">Safety Tips</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-4">Locations</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><a href="#" className="hover:text-brand-600 transition-colors">Dating in Gaborone</a></li>
              <li><a href="#" className="hover:text-brand-600 transition-colors">Dating in Francistown</a></li>
              <li><a href="#" className="hover:text-brand-600 transition-colors">Dating in Maun</a></li>
              <li><a href="#" className="hover:text-brand-600 transition-colors">Dating in Palapye</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} BwDate. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0 text-sm text-slate-400">
            Payment Partners: Orange Money • Mascom MyZaka • Visa/Mastercard
          </div>
        </div>
      </div>
    </footer>
  );
}
