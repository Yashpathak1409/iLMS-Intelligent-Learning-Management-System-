import { MapPin, Briefcase } from 'lucide-react';

const Careers = () => {
  const jobs = [
    { title: "Senior AI Engineer", department: "Engineering", location: "Remote (US)", type: "Full-time" },
    { title: "Frontend Developer (React)", department: "Engineering", location: "San Francisco, CA", type: "Full-time" },
    { title: "Product Designer", department: "Design", location: "Remote (Global)", type: "Full-time" },
    { title: "Developer Advocate", department: "Marketing", location: "London, UK", type: "Full-time" },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-8 relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold mb-6">Join the ILMS Team</h1>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">
            We are on a mission to reshape the future of education. Come build category-defining software with us.
          </p>
        </div>

        <div className="glass-panel p-8 md:p-12 rounded-3xl border border-glass-border mb-16">
          <h2 className="text-2xl font-bold mb-8 font-heading">Open Positions</h2>
          <div className="space-y-4">
            {jobs.map((job, idx) => (
              <div key={idx} className="flex flex-col md:flex-row justify-between md:items-center p-6 border border-white/10 rounded-2xl hover:bg-white/5 transition-colors cursor-pointer group">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent-blue transition-colors">{job.title}</h3>
                  <div className="flex flex-wrap gap-4 text-sm text-text-muted">
                    <span className="flex items-center gap-1"><Briefcase className="w-4 h-4"/> {job.department}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4"/> {job.location}</span>
                    <span className="px-2 py-0.5 rounded-full bg-white/10 text-xs">{job.type}</span>
                  </div>
                </div>
                <button className="btn btn-outline border-white/20 mt-4 md:mt-0 group-hover:bg-accent-blue/10 group-hover:text-accent-blue group-hover:border-accent-blue/50 transition-all">
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Careers;
