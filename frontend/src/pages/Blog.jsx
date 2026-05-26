import { ArrowRight } from 'lucide-react';

const Blog = () => {
  const posts = [
    {
      title: "The Future of AI in Education",
      category: "AI & Tech",
      date: "April 28, 2026",
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800",
      excerpt: "Explore how artificial intelligence is transforming personalized learning paths and student engagement."
    },
    {
      title: "Mastering React 19: What's New",
      category: "Development",
      date: "April 22, 2026",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
      excerpt: "A deep dive into the latest features of React 19 and how to upgrade your existing applications."
    },
    {
      title: "Building Resilient System Architectures",
      category: "System Design",
      date: "April 15, 2026",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800",
      excerpt: "Learn the core principles of designing distributed systems that can withstand massive traffic spikes."
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold mb-6">ILMS Blog</h1>
          <p className="text-xl text-text-muted">Insights, updates, and tutorials from the ILMS engineering and education teams.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <div key={idx} className="glass-panel rounded-3xl overflow-hidden border border-glass-border group cursor-pointer hover:border-accent-blue/30 transition-all">
              <div className="h-48 overflow-hidden relative">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-accent-blue border border-white/10">
                  {post.category}
                </div>
              </div>
              <div className="p-6 md:p-8">
                <p className="text-sm text-text-muted mb-3">{post.date}</p>
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-accent-blue transition-colors">{post.title}</h3>
                <p className="text-text-muted mb-6 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center gap-2 text-sm font-bold text-accent-blue">
                  Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
