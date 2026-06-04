import { ShieldCheck, MessageCircleHeart, LockKeyhole, MapPin } from 'lucide-react';

export function TrustSection() {
  const features = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-brand-600" />,
      title: "Verified Profiles",
      description: "Real people, real connections. Every profile is manually reviewed."
    },
    {
      icon: <MessageCircleHeart className="w-8 h-8 text-brand-600" />,
      title: "Secure Messaging",
      description: "Chat safely within our platform without sharing your phone number."
    },
    {
      icon: <LockKeyhole className="w-8 h-8 text-brand-600" />,
      title: "Privacy Protection",
      description: "Your data is secured with industry-leading encryption protocols."
    },
    {
      icon: <MapPin className="w-8 h-8 text-brand-600" />,
      title: "Botswana-Based",
      description: "A local community tailored for singles living in Botswana."
    }
  ];

  return (
    <section className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center p-6 bg-slate-50 rounded-[24px] border border-slate-100 hover:border-slate-200 transition-colors">
              <div className="bg-white shadow-sm p-4 rounded-2xl mb-4 border border-slate-100 text-brand-600">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">{feature.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
