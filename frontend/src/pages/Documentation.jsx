import { Book, Code, Terminal, FileText } from 'lucide-react';

const Documentation = () => {
  const sections = [
    { icon: <Book />, title: "Getting Started", desc: "Installation and quick start guides" },
    { icon: <Code />, title: "API Reference", desc: "Detailed API documentation" },
    { icon: <Terminal />, title: "CLI Tool", desc: "Command line interface usage" },
    { icon: <FileText />, title: "Tutorials", desc: "Step-by-step learning paths" },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-96 bg-accent-purple/10 mix-blend-screen filter blur-3xl opacity-50 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-8 relative z-10 flex flex-col md:flex-row gap-12">
        
        {/* Sidebar Nav (Mock) */}
        <div className="w-full md:w-64 shrink-0 space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-glass-border sticky top-32">
            <h3 className="text-sm font-bold uppercase tracking-wider text-text-muted mb-4">Documentation</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-accent-blue font-medium">Introduction</a></li>
              <li><a href="#" className="text-text-muted hover:text-white transition-colors">Quick Start</a></li>
              <li><a href="#" className="text-text-muted hover:text-white transition-colors">Authentication</a></li>
              <li><a href="#" className="text-text-muted hover:text-white transition-colors">Routing</a></li>
              <li><a href="#" className="text-text-muted hover:text-white transition-colors">Deployment</a></li>
            </ul>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-heading font-extrabold mb-6">Documentation Hub</h1>
          <p className="text-xl text-text-muted mb-12">Everything you need to build and scale with ILMS.</p>
          
          <div className="grid sm:grid-cols-2 gap-6 mb-16">
            {sections.map((sec, idx) => (
              <div key={idx} className="glass-panel p-6 rounded-2xl border border-glass-border hover:bg-white/5 transition-colors cursor-pointer group">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white group-hover:text-accent-blue transition-colors">
                    {sec.icon}
                  </div>
                  <h3 className="text-lg font-bold">{sec.title}</h3>
                </div>
                <p className="text-text-muted text-sm">{sec.desc}</p>
              </div>
            ))}
          </div>

          <div className="glass-panel p-8 md:p-12 rounded-3xl border border-glass-border prose prose-invert max-w-none">
            <h2 className="text-2xl font-bold mb-4 text-white">Introduction</h2>
            <p className="text-text-muted mb-6 leading-relaxed">
              Welcome to the ILMS developer documentation. Here you will find comprehensive guides and documentation to help you start working with ILMS as quickly as possible, as well as support if you get stuck.
            </p>
            <div className="bg-black/40 p-4 rounded-xl border border-white/10 font-mono text-sm text-accent-blue mb-6">
              npm install @ilms/sdk
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Documentation;
