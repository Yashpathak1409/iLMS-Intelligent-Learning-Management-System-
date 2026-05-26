import { Brain, Target, LineChart, ShieldCheck, Globe, Zap } from 'lucide-react';

const Features = () => {
  const featuresList = [
    {
      id: 1,
      title: 'AI-Powered Curriculum',
      description: 'Our proprietary AI engine analyzes your learning patterns to generate a personalized roadmap, ensuring you master concepts up to 3x faster.',
      icon: <Brain className="w-8 h-8 text-[#00E5FF]" />,
      color: 'from-[#00E5FF]/30 to-transparent'
    },
    {
      id: 2,
      title: 'Adaptive Quizzing',
      description: 'Smart assessments that automatically scale in difficulty based on your performance, targeting your weak points for maximum retention.',
      icon: <Target className="w-8 h-8 text-[#7000FF]" />,
      color: 'from-[#7000FF]/30 to-transparent'
    },
    {
      id: 3,
      title: 'Real-Time Analytics',
      description: 'Monitor your progress with gorgeous, interactive dashboards that provide deep actionable insights into your study habits.',
      icon: <LineChart className="w-8 h-8 text-yellow-400" />,
      color: 'from-yellow-400/30 to-transparent'
    },
    {
      id: 4,
      title: 'Enterprise Security',
      description: 'Your learning data is secured with military-grade encryption and robust compliance protocols to guarantee complete privacy.',
      icon: <ShieldCheck className="w-8 h-8 text-emerald-400" />,
      color: 'from-emerald-400/30 to-transparent'
    },
    {
      id: 5,
      title: 'Global Community',
      description: 'Join a vibrant community of thousands of learners. Collaborate on projects, compete on the Ranker Board, and grow together.',
      icon: <Globe className="w-8 h-8 text-blue-400" />,
      color: 'from-blue-400/30 to-transparent'
    },
    {
      id: 6,
      title: 'Instant Feedback',
      description: 'No more waiting for grades. Submit assignments and code, and receive instant, detailed feedback from our automated grading system.',
      icon: <Zap className="w-8 h-8 text-orange-400" />,
      color: 'from-orange-400/30 to-transparent'
    }
  ];

  return (
    <section id="features" className="py-32 relative z-10 overflow-hidden bg-black/20">
      {/* Background Decorators */}
      <div className="absolute top-40 left-10 w-96 h-96 bg-[#7000FF]/10 rounded-full mix-blend-screen filter blur-[100px] opacity-50 z-0 pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#00E5FF]/10 rounded-full mix-blend-screen filter blur-[100px] opacity-50 z-0 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 animate-slide-up">
          <div className="inline-block mb-6 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-accent-primary font-bold text-xs tracking-[0.2em] uppercase backdrop-blur-md shadow-lg shadow-black/20">
            Platform Capabilities
          </div>
          <h2 className="text-4xl md:text-6xl font-heading font-black mb-8 bg-gradient-to-br from-white via-slate-200 to-slate-500 bg-clip-text text-transparent drop-shadow-sm">
            Intelligent by Design
          </h2>
          <p className="text-xl text-slate-400 leading-relaxed font-light">
            Experience the future of education. Everything you need to accelerate your learning journey, powered by cutting-edge technology and beautiful design.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {featuresList.map((feature, index) => (
            <div 
              key={feature.id} 
              className="group relative bg-[#0a0a0a]/60 backdrop-blur-xl border border-white/5 p-10 rounded-3xl transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] hover:border-white/10 hover:bg-[#111]/80 overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Dynamic Glow Effect */}
              <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl ${feature.color} rounded-full mix-blend-screen filter blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none translate-x-1/2 -translate-y-1/2`}></div>
              
              {/* Icon Container */}
              <div className="w-16 h-16 rounded-2xl bg-black/50 flex items-center justify-center mb-8 border border-white/5 shadow-inner relative z-10 group-hover:scale-110 transition-transform duration-500 group-hover:bg-black/80">
                {feature.icon}
              </div>
              
              {/* Text Content */}
              <h3 className="text-2xl font-bold text-white mb-4 relative z-10 transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-slate-400 leading-relaxed relative z-10 group-hover:text-slate-300 transition-colors duration-300 font-light">
                {feature.description}
              </p>

              {/* Bottom Line Decorator */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left ease-out"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
