import { MessageCircle, Calendar, Users, Code } from 'lucide-react';

const Community = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold mb-6">Join the Community</h1>
          <p className="text-xl text-text-muted">Connect with thousands of learners and experts around the globe. Learn together, grow together.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="glass-panel p-8 text-center rounded-2xl border border-glass-border hover:border-accent-purple/50 transition-colors">
            <div className="w-16 h-16 bg-[#5865F2]/20 text-[#5865F2] rounded-full flex items-center justify-center mx-auto mb-6">
              <MessageCircle className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Discord Server</h3>
            <p className="text-text-muted text-sm mb-6">Join our active Discord to chat, ask questions, and share projects.</p>
            <button className="btn w-full bg-[#5865F2] hover:bg-[#4752C4] text-white border-none">Join Discord</button>
          </div>

          <div className="glass-panel p-8 text-center rounded-2xl border border-glass-border hover:border-white/50 transition-colors">
            <div className="w-16 h-16 bg-white/10 text-white rounded-full flex items-center justify-center mx-auto mb-6">
              <Code className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Open Source</h3>
            <p className="text-text-muted text-sm mb-6">Contribute to our open source projects and tools on GitHub.</p>
            <button className="btn w-full bg-white/10 hover:bg-white/20 text-white border-none">View GitHub</button>
          </div>

          <div className="glass-panel p-8 text-center rounded-2xl border border-glass-border hover:border-accent-blue/50 transition-colors">
            <div className="w-16 h-16 bg-accent-blue/20 text-accent-blue rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">User Groups</h3>
            <p className="text-text-muted text-sm mb-6">Find local or virtual study groups to collaborate on courses.</p>
            <button className="btn w-full bg-accent-blue/20 hover:bg-accent-blue/30 text-accent-blue border-none">Find Groups</button>
          </div>

          <div className="glass-panel p-8 text-center rounded-2xl border border-glass-border hover:border-green-400/50 transition-colors">
            <div className="w-16 h-16 bg-green-400/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <Calendar className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Events</h3>
            <p className="text-text-muted text-sm mb-6">Attend webinars, hackathons, and virtual meetups.</p>
            <button className="btn w-full bg-green-400/20 hover:bg-green-400/30 text-green-400 border-none">View Events</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;
