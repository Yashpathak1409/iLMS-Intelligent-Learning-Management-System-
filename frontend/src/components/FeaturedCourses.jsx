import { Link } from 'react-router-dom';
import { PlayCircle, Clock, Star, ArrowRight } from 'lucide-react';

const FeaturedCourses = () => {
  const featuredCourses = [
    {
      id: 1,
      title: "Full-Stack Web Development Mastery",
      instructor: "Sarah Jenkins",
      duration: "40 hours",
      rating: 4.9,
      students: "12.5k",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
      tags: ["React", "Node.js", "MongoDB"]
    },
    {
      id: 2,
      title: "Applied AI & Machine Learning",
      instructor: "Dr. Robert Chen",
      duration: "35 hours",
      rating: 4.8,
      students: "8.2k",
      image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800",
      tags: ["Python", "TensorFlow", "Data"]
    },
    {
      id: 3,
      title: "Advanced System Architecture",
      instructor: "Elena Rodriguez",
      duration: "28 hours",
      rating: 4.9,
      students: "5.4k",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
      tags: ["System Design", "Cloud", "AWS"]
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-bg-card/50"></div>
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold mb-4">Trending Courses</h2>
            <p className="text-text-muted text-lg max-w-2xl">
              Jumpstart your learning with our most popular technical courses, designed by industry experts.
            </p>
          </div>
          <Link to="/courses" className="btn btn-outline border-white/20 hover:bg-white/10 shrink-0 hidden md:flex">
            View All Courses
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {featuredCourses.map(course => (
            <div key={course.id} className="glass-panel rounded-3xl overflow-hidden border border-glass-border group hover:border-accent-blue/30 transition-all flex flex-col h-full">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4 flex gap-2">
                  {course.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-white/20 backdrop-blur-md rounded-md text-xs font-bold text-white border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-accent-blue transition-colors line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-text-muted text-sm mb-4">By {course.instructor}</p>
                
                <div className="flex items-center gap-4 text-sm text-text-muted mb-6 mt-auto">
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {course.duration}</span>
                  <span className="flex items-center gap-1 text-yellow-400"><Star className="w-4 h-4 fill-current" /> {course.rating}</span>
                  <span className="flex items-center gap-1"><PlayCircle className="w-4 h-4" /> {course.students}</span>
                </div>
                
                <Link to={`/courses/${course.id}`} className="btn w-full bg-white/5 border border-white/10 hover:bg-accent-blue hover:border-accent-blue hover:text-white group-hover:bg-accent-blue/10 group-hover:border-accent-blue/50 group-hover:text-accent-blue flex items-center justify-center gap-2 transition-all">
                  View Course <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View All Button */}
        <Link to="/courses" className="btn btn-outline border-white/20 hover:bg-white/10 w-full text-center flex justify-center md:hidden">
          View All Courses
        </Link>
      </div>
    </section>
  );
};

export default FeaturedCourses;
