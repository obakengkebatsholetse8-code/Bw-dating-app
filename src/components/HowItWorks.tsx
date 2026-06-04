export function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Create Profile",
      description: "Sign up in seconds and tell us a bit about yourself and what you're looking for."
    },
    {
      number: "02",
      title: "Upload Photos",
      description: "Add your best photos to show off your personality and get highly verified."
    },
    {
      number: "03",
      title: "Find Matches",
      description: "Our smart matching system connects you based on age, location, and goals."
    },
    {
      number: "04",
      title: "Start Chatting",
      description: "Send a message, spark a connection, and plan your first date safely."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-800 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-slate-500">
            Finding your perfect match in Botswana has never been easier. Simple, fast, and secure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="bg-slate-50 p-8 rounded-[24px] border border-slate-100 relative overflow-hidden group hover:border-slate-200 hover:shadow-md hover:shadow-slate-200/50 transition-all">
              <div className="text-5xl font-display font-bold text-slate-200 mb-6 group-hover:text-brand-200 transition-colors">
                {step.number}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">{step.title}</h3>
              <p className="text-slate-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
