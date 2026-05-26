import { Link, useNavigate } from 'react-router-dom';
import { useState, useContext } from 'react';
import axios from 'axios';
import { courseList } from '../data/courses';
import { AuthContext } from '../context/AuthContext';

const Courses = () => {
  const { user, login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [enrolling, setEnrolling] = useState(false);
  const [enrolledMap, setEnrolledMap] = useState(
    user?.enrolledCourses?.reduce((acc, id) => ({ ...acc, [id]: true }), {}) || {}
  );

  const handleEnroll = async (e, courseId) => {
    e.preventDefault(); // Prevent navigating to CourseDetail link
    
    if (!user) {
      navigate('/auth');
      return;
    }

    setEnrolling(true);
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      
      const response = await axios.post(
        'http://127.0.0.1:5161/api/users/enroll',
        { courseId: courseId.toString() },
        config
      );

      // Update local context
      const updatedUser = { ...user, enrolledCourses: response.data.enrolledCourses };
      login(updatedUser);
      setEnrolledMap(prev => ({ ...prev, [courseId]: true }));
      alert('Successfully enrolled!');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to enroll');
    } finally {
      setEnrolling(false);
    }
  };

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-8">
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-heading mb-4">Explore Our Courses</h1>
          <p className="text-xl text-text-muted max-w-2xl">
            Discover a wide range of premium courses tailored to elevate your skills. Learn from industry experts and get certified.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 mb-12">
          <button className="px-6 py-2 rounded-full bg-accent-primary text-white font-medium text-sm transition-transform hover:-translate-y-1">All Courses</button>
          <button className="px-6 py-2 rounded-full bg-white/5 border border-glass-border text-text-main font-medium text-sm transition-colors hover:bg-white/10">Design</button>
          <button className="px-6 py-2 rounded-full bg-white/5 border border-glass-border text-text-main font-medium text-sm transition-colors hover:bg-white/10">Development</button>
          <button className="px-6 py-2 rounded-full bg-white/5 border border-glass-border text-text-main font-medium text-sm transition-colors hover:bg-white/10">Data Science</button>
          <button className="px-6 py-2 rounded-full bg-white/5 border border-glass-border text-text-main font-medium text-sm transition-colors hover:bg-white/10">Marketing</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courseList.map(course => (
            <Link to={`/courses/${course.id}`} key={course.id} className="glass-panel overflow-hidden group cursor-pointer flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-card-hover hover:border-accent-primary block">
              <div className="h-48 overflow-hidden relative">
                <div className="absolute top-4 left-4 z-10 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-white border border-white/10">
                  {course.tag}
                </div>
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-heading mb-2 group-hover:text-accent-secondary transition-colors line-clamp-2">{course.title}</h3>
                
                <div className="flex items-center gap-4 text-sm text-text-muted mt-auto mb-6">
                  <div className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                    {course.students}
                  </div>
                  <div className="flex items-center gap-1 ml-auto font-medium text-accent-secondary">
                    {course.level}
                  </div>
                </div>

                <div className="pt-4 border-t border-glass-border flex justify-between items-center">
                  <span className="font-heading font-bold text-lg">${course.price}</span>
                  <div className="flex gap-2 items-center">
                    {enrolledMap[course.id] ? (
                      <span className="text-green-400 font-medium text-sm flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                        Enrolled
                      </span>
                    ) : (
                      <button 
                        onClick={(e) => handleEnroll(e, course.id)}
                        disabled={enrolling}
                        className="btn btn-primary py-1 px-3 text-sm"
                      >
                        Enroll Now
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;
