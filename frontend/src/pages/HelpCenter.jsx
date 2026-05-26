import { Search, ChevronDown } from 'lucide-react';

const HelpCenter = () => {
  const faqs = [
    { q: "How do I reset my password?", a: "You can reset your password by clicking 'Forgot Password' on the login screen." },
    { q: "How does the AI Mock Interview work?", a: "Our AI listens to your audio response, transcribes it, and compares it against a grading rubric to provide instant feedback." },
    { q: "Can I download courses offline?", a: "Offline mode is currently available for Enterprise and Pro users via our mobile app." },
    { q: "How do I upgrade my plan?", a: "Navigate to your Account Settings and select 'Billing' to view and manage your subscription." },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-8 relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold mb-6">Help Center</h1>
          <p className="text-xl text-text-muted mb-8">How can we help you today?</p>
          
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-muted w-6 h-6" />
            <input 
              type="text" 
              placeholder="Search for answers..." 
              className="w-full bg-glass-bg border border-glass-border rounded-full py-4 pl-14 pr-6 text-lg text-white focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all"
            />
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-6 font-heading">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-2xl border border-glass-border group cursor-pointer hover:bg-white/5 transition-colors">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-white">{faq.q}</h3>
                <ChevronDown className="w-5 h-5 text-text-muted group-hover:text-white transition-colors" />
              </div>
              <p className="text-text-muted mt-4 text-sm leading-relaxed hidden group-hover:block">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center p-8 glass-panel rounded-3xl border border-glass-border">
          <h3 className="text-xl font-bold mb-2">Still need help?</h3>
          <p className="text-text-muted mb-6">Our support team is available 24/7.</p>
          <button className="btn btn-primary px-8 py-3">Contact Support</button>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
