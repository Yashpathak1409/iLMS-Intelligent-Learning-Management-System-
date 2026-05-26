import { BookOpen, Users, Brain, Shield, Rocket, Target } from 'lucide-react';

const AboutUs = () => {
  const values = [
    {
      icon: <Brain className="w-8 h-8 text-accent-purple" />,
      title: "AI-Driven Learning",
      description: "We leverage cutting-edge artificial intelligence to create personalized learning pathways that adapt to each student's pace and style."
    },
    {
      icon: <Target className="w-8 h-8 text-accent-blue" />,
      title: "Competency-Based",
      description: "Focus on mastering actual skills rather than just memorizing facts, preparing students for real-world challenges."
    },
    {
      icon: <Shield className="w-8 h-8 text-green-400" />,
      title: "Accessible & Secure",
      description: "Enterprise-grade security meets universal accessibility to ensure learning never stops, no matter where you are."
    }
  ];

  const stats = [
    { number: "50k+", label: "Active Students" },
    { number: "200+", label: "Expert Courses" },
    { number: "98%", label: "Success Rate" },
    { number: "24/7", label: "AI Support" }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20 relative overflow-hidden">
      {/* Background Blurs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-blue/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-purple/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-20 pt-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-purple/10 border border-accent-purple/30 text-accent-purple mb-6">
            <Rocket className="w-4 h-4" />
            <span className="text-sm font-bold tracking-wide uppercase">Our Mission</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold mb-6 leading-tight">
            Revolutionizing the Future of <span className="text-transparent bg-clip-text bg-accent-gradient">Education</span>
          </h1>
          <p className="text-xl text-text-muted leading-relaxed">
            ILMS is a next-generation intelligent learning management system designed to bridge the gap between traditional education and the skills required for the future.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {stats.map((stat, idx) => (
            <div key={idx} className="glass-panel p-8 text-center rounded-2xl border border-glass-border hover:border-accent-blue/30 transition-colors">
              <div className="text-4xl font-extrabold text-white mb-2">{stat.number}</div>
              <div className="text-text-muted text-sm uppercase tracking-wider font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div className="relative">
            <div className="absolute inset-0 bg-accent-gradient rounded-3xl blur-2xl opacity-20"></div>
            <div className="glass-panel p-2 rounded-3xl relative">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" 
                alt="Students collaborating" 
                className="rounded-2xl w-full h-[400px] object-cover"
              />
            </div>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Built for the Modern Learner</h2>
            <p className="text-text-muted text-lg leading-relaxed mb-6">
              Founded with the vision of democratizing access to high-quality technical education, ILMS combines the best of pedagogical research with state-of-the-art technology. 
            </p>
            <p className="text-text-muted text-lg leading-relaxed mb-8">
              We believe that everyone deserves a personalized learning journey. Our platform adapts to you, identifying your strengths and providing targeted support where you need it most.
            </p>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-white">
                <BookOpen className="w-5 h-5 text-accent-blue" />
                <span className="font-semibold">Comprehensive Curriculum</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <Users className="w-5 h-5 text-accent-purple" />
                <span className="font-semibold">Community Driven</span>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-heading font-bold mb-4">Our Core Values</h2>
          <p className="text-text-muted max-w-2xl mx-auto">The principles that guide everything we build and every decision we make.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, idx) => (
            <div key={idx} className="glass-panel p-8 rounded-2xl border border-glass-border hover:bg-white/5 transition-colors group">
              <div className="mb-6 bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">{value.title}</h3>
              <p className="text-text-muted leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default AboutUs;
