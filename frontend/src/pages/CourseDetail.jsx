import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { courseList } from '../data/courses';

const CourseDetail = () => {
  const { id } = useParams();
  const course = courseList.find(c => c.id === parseInt(id));

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h2 className="text-3xl font-heading mb-4">Course not found</h2>
          <Link to="/courses" className="text-accent-secondary hover:underline">
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-8">
        
        {/* Breadcrumb */}
        <div className="text-sm text-text-muted mb-8 flex gap-2 items-center">
          <Link to="/courses" className="hover:text-accent-secondary transition-colors">Courses</Link>
          <span>/</span>
          <span className="text-text-main">{course.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="mb-6 flex gap-3">
              <span className="px-3 py-1 rounded-full bg-[#7000FF]/10 text-accent-secondary border border-[#7000FF]/20 text-xs font-semibold">
                {course.tag}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-yellow-500"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                {course.rating}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-heading mb-6">{course.title}</h1>
            <p className="text-xl text-text-muted mb-10 leading-relaxed">
              {course.description}
            </p>

            {/* Demo Lessons Section */}
            {course.demoLessons && course.demoLessons.length > 0 && (
              <div className="mb-12">
                <h3 className="text-2xl font-heading mb-6 flex items-center gap-2">
                  <span className="w-2 h-6 bg-accent-secondary rounded-full inline-block"></span>
                  Free Preview Modules
                </h3>
                <p className="text-text-muted mb-6">Get a sneak peek into the course content below.</p>
                <div className="space-y-8">
                  {course.demoLessons.map((lesson, index) => (
                    <div key={index} className="glass-panel overflow-hidden border border-white/10">
                      <div className="bg-white/5 border-b border-white/5 p-4 flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-accent-primary/20 flex items-center justify-center text-accent-secondary">
                            {lesson.type === 'video' ? (
                              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                            ) : (
                              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
                            )}
                          </div>
                          <h4 className="font-semibold text-lg">{lesson.title}</h4>
                        </div>
                        <span className="text-xs text-text-muted px-2 py-1 rounded bg-black/30 border border-white/5">{lesson.duration}</span>
                      </div>
                      
                      <div className="p-6 bg-bg-card/50">
                        {lesson.type === 'video' && lesson.videoUrl && (
                          <div className="aspect-video mb-6 rounded-xl overflow-hidden border border-white/10 shadow-lg">
                            <iframe 
                              src={lesson.videoUrl} 
                              title="Course Demo Video"
                              className="w-full h-full"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                              allowFullScreen
                            ></iframe>
                          </div>
                        )}
                        <div className="prose prose-invert max-w-none prose-headings:font-heading prose-headings:text-text-main prose-p:text-text-muted prose-a:text-accent-secondary hover:prose-a:text-accent-primary prose-pre:bg-black/50 prose-pre:border prose-pre:border-white/10 prose-code:text-accent-secondary">
                          <ReactMarkdown>{lesson.content}</ReactMarkdown>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="glass-panel p-8 mb-12">
              <h3 className="text-2xl font-heading mb-6">Course Syllabus</h3>
              <div className="space-y-4">
                {course.syllabus.map((item, index) => (
                  <div key={index} className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 rounded-lg bg-accent-primary/20 flex items-center justify-center text-accent-secondary font-bold shrink-0">
                      W{item.week}
                    </div>
                    <div className="flex items-center">
                      <p className="font-medium text-lg">{item.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-12">
              <h3 className="text-2xl font-heading mb-6">Prerequisites</h3>
              <ul className="space-y-3">
                {course.prerequisites.map((prereq, index) => (
                  <li key={index} className="flex items-center gap-3 text-text-muted">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent-secondary"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    {prereq}
                  </li>
                ))}
              </ul>
            </div>
            
          </div>

          {/* Sticky Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 glass-panel overflow-hidden border-accent-primary/50 shadow-[0_0_40px_rgba(112,0,255,0.1)]">
              <div className="h-48 w-full relative">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-card to-transparent"></div>
              </div>
              
              <div className="p-8 relative -mt-10">
                <div className="text-3xl font-heading font-bold mb-6 text-white">${course.price}</div>
                
                <button className="btn btn-primary w-full mb-4 text-center justify-center flex">
                  Enroll Now
                </button>
                <p className="text-xs text-center text-text-muted mb-8">30-day money-back guarantee.</p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center pb-4 border-b border-white/5">
                    <span className="text-text-muted flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                      Duration
                    </span>
                    <span className="font-medium">{course.duration}</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-white/5">
                    <span className="text-text-muted flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                      Enrolled
                    </span>
                    <span className="font-medium">{course.students}</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-white/5">
                    <span className="text-text-muted flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                      Level
                    </span>
                    <span className="font-medium">{course.level}</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm text-text-muted mb-4 uppercase tracking-wider font-semibold">Taught By</h4>
                  <div className="flex items-center gap-4">
                    <img src={course.instructor.avatar} alt={course.instructor.name} className="w-12 h-12 rounded-full object-cover border border-white/10" />
                    <div>
                      <div className="font-medium">{course.instructor.name}</div>
                      <div className="text-xs text-text-muted">{course.instructor.role}</div>
                    </div>
                  </div>
                </div>
                
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
