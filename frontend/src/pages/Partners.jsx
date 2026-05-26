import { Handshake, ArrowRight } from 'lucide-react';

const Partners = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-blue/10 border border-accent-blue/30 text-accent-blue mb-6">
              <Handshake className="w-4 h-4" />
              <span className="text-sm font-bold tracking-wide uppercase">Partner Program</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-extrabold mb-6">Build with ILMS</h1>
            <p className="text-xl text-text-muted mb-8 leading-relaxed">
              Join our ecosystem of technology partners, content creators, and academic institutions. Together, we can deliver superior learning experiences.
            </p>
            <button className="btn btn-primary px-8 py-4 text-lg flex items-center gap-2 group">
              Become a Partner <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-panel p-8 rounded-3xl border border-glass-border flex items-center justify-center h-40">
              <span className="text-2xl font-bold text-white/50">TechCorp</span>
            </div>
            <div className="glass-panel p-8 rounded-3xl border border-glass-border flex items-center justify-center h-40 mt-8">
              <span className="text-2xl font-bold text-white/50">EduSystems</span>
            </div>
            <div className="glass-panel p-8 rounded-3xl border border-glass-border flex items-center justify-center h-40">
              <span className="text-2xl font-bold text-white/50">CloudNet</span>
            </div>
            <div className="glass-panel p-8 rounded-3xl border border-glass-border flex items-center justify-center h-40 mt-8">
              <span className="text-2xl font-bold text-white/50">DataFlow</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Partners;
