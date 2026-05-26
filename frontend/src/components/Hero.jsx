import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center relative pt-20 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <div className="absolute rounded-full blur-[100px] opacity-50 animate-[float_10s_infinite_ease-in-out] -top-10 -right-5 w-[500px] h-[500px] bg-accent-primary"></div>
        <div className="absolute rounded-full blur-[100px] opacity-50 animate-[float_10s_infinite_ease-in-out] -bottom-10 -left-10 w-[400px] h-[400px] bg-accent-secondary" style={{ animationDelay: '-5s' }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-8 flex flex-col lg:flex-row items-center gap-16 relative z-10 text-center lg:text-left pt-16 lg:pt-0">
        <div className="flex-1">
          <div className="inline-block px-4 py-2 bg-[#7000FF]/10 border border-[#7000FF]/30 rounded-full text-accent-secondary font-semibold text-sm mb-6 backdrop-blur-sm">
            AI-Powered Platform V2.0
          </div>
          <h1 className="text-5xl lg:text-6xl font-heading leading-tight mb-6">
            Elevate Your Learning with <span className="text-gradient">Intelligent</span> Insights
          </h1>
          <p className="text-xl text-text-muted mb-10 max-w-[540px] mx-auto lg:mx-0">
            Experience a personalized learning journey driven by advanced AI. Master new skills faster with adaptive pathways and real-time analytics.
          </p>
          <div className="flex gap-4 justify-center lg:justify-start">
            <Link to="/auth?mode=signup" className="btn btn-primary">Start Learning Free</Link>
            <Link to="/courses" className="btn btn-outline">Explore Courses</Link>
          </div>
        </div>
        
        <div className="flex-1 flex justify-center relative w-full">
          <div className="w-full max-w-[600px] h-[400px] bg-bg-card border border-glass-border rounded-3xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl relative animate-[float_6s_infinite_ease-in-out] flex flex-col overflow-hidden">
            <div className="h-10 border-b border-glass-border flex items-center px-4 gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
            </div>
            <div className="flex-1 p-8 flex flex-col gap-4">
              <div className="h-6 rounded-md bg-white/5 w-2/5 mb-4"></div>
              <div className="h-3 rounded-md bg-white/5 w-full"></div>
              <div className="h-3 rounded-md bg-white/5 w-4/5"></div>
              <div className="h-3 rounded-md bg-white/5 w-3/5"></div>
              <div className="mt-auto h-[120px] bg-gradient-to-b from-[#7000FF]/20 to-transparent rounded-lg border-t-2 border-accent-primary relative"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
