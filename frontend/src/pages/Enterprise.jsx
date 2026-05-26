import { Shield, Users, BarChart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Enterprise = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-accent-blue/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h1 className="text-4xl md:text-6xl font-heading font-extrabold mb-6">Scale Learning Across Your Organization</h1>
            <p className="text-xl text-text-muted mb-8 leading-relaxed">
              Empower your workforce with ILMS Enterprise. Get custom learning paths, robust analytics, and enterprise-grade security.
            </p>
            <div className="flex gap-4">
              <Link to="/contact" className="btn btn-primary px-8 py-4 text-lg flex items-center gap-2 group">
                Contact Sales <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
          <div className="glass-panel p-4 rounded-3xl border border-glass-border">
            <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1000" alt="Enterprise Team" className="rounded-2xl object-cover w-full h-[400px]" />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="glass-panel p-8 rounded-2xl border border-glass-border">
            <div className="w-14 h-14 bg-accent-blue/10 rounded-xl flex items-center justify-center mb-6">
              <Shield className="w-7 h-7 text-accent-blue" />
            </div>
            <h3 className="text-xl font-bold mb-3">Enterprise Security</h3>
            <p className="text-text-muted">SSO integration, role-based access control, and compliance with industry standards.</p>
          </div>
          <div className="glass-panel p-8 rounded-2xl border border-glass-border">
            <div className="w-14 h-14 bg-accent-purple/10 rounded-xl flex items-center justify-center mb-6">
              <Users className="w-7 h-7 text-accent-purple" />
            </div>
            <h3 className="text-xl font-bold mb-3">Team Management</h3>
            <p className="text-text-muted">Easily onboard large teams, assign seats, and manage group permissions seamlessly.</p>
          </div>
          <div className="glass-panel p-8 rounded-2xl border border-glass-border">
            <div className="w-14 h-14 bg-green-400/10 rounded-xl flex items-center justify-center mb-6">
              <BarChart className="w-7 h-7 text-green-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">Advanced Analytics</h3>
            <p className="text-text-muted">Track ROI, monitor completion rates, and identify skill gaps with custom dashboards.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Enterprise;
