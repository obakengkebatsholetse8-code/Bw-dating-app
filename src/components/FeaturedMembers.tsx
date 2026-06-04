import { FEATURED_MEMBERS } from '../data';
import { Heart, MapPin } from 'lucide-react';

interface FeaturedMembersProps {
  onOpenSignup: () => void;
}

export function FeaturedMembers({ onOpenSignup }: FeaturedMembersProps) {
  return (
    <section id="members" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-800 mb-4">
              Featured Botswana Singles
            </h2>
            <p className="text-lg text-slate-500">
              Meet some of our highly active members who are looking for a genuine connection today.
            </p>
          </div>
          <button 
            onClick={onOpenSignup}
            className="mt-6 md:mt-0 text-brand-600 font-medium hover:text-brand-700 hover:underline flex items-center"
          >
            View More Singles
            <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_MEMBERS.map((member) => (
            <div key={member.id} className="group rounded-[24px] overflow-hidden bg-white border border-slate-200 hover:shadow-xl hover:shadow-slate-200/50 hover:border-slate-300 transition-all duration-300 p-3 flex flex-col">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[16px]">
                <img 
                  src={member.imageUrl} 
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  {member.online && (
                    <span className="bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-md shadow-sm uppercase tracking-wider">
                      Online Mode
                    </span>
                  )}
                </div>
                <div className="absolute bottom-3 right-3 bg-white/20 backdrop-blur-md p-2 rounded-xl cursor-pointer hover:bg-brand-500 group-hover:block transition-colors">
                  <Heart className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="p-4 pt-5">
                <h3 className="text-lg font-bold text-slate-900">{member.name}, {member.age}</h3>
                <div className="flex items-center text-slate-500 text-sm mt-1 mb-3">
                  <MapPin className="w-4 h-4 mr-1 text-slate-400" />
                  {member.location}
                </div>
                <div className="flex flex-wrap gap-2">
                  {member.interests.slice(0, 3).map((interest, idx) => (
                    <span key={idx} className="bg-slate-50 border border-slate-100 text-slate-600 text-[11px] font-bold px-2 py-1 rounded-md">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
