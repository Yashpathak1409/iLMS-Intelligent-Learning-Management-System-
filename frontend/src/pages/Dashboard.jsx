import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { courseList } from '../data/courses';
import { AuthContext } from '../context/AuthContext';
import { 
  BookOpen, 
  Award, 
  ClipboardList, 
  Clock, 
  PlayCircle, 
  CheckCircle,
  TrendingUp,
  Briefcase,
  Library,
  Download,
  Trophy
} from 'lucide-react';

// -----------------

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, login } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('overview');
  const [myCourses, setMyCourses] = useState([]);
  const [loadingCourses, setLoadingCourses] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;
      
      try {
        const config = {
          headers: { Authorization: `Bearer ${user.token}` }
        };
        const { data } = await axios.get('http://127.0.0.1:5161/api/users/profile', config);
        
        // Update user context with latest data including mockInterviews
        login({ ...user, ...data });

        // Map IDs to course objects
        const enrolled = data.enrolledCourses || [];
        const matchedCourses = enrolled.map(id => courseList.find(c => c.id.toString() === id.toString())).filter(Boolean);
        
        // Add fake progress for UI purposes (or store progress in DB later)
        const coursesWithProgress = matchedCourses.map(c => ({
          ...c,
          progress: Math.floor(Math.random() * 100) // Random progress for now
        }));

        setMyCourses(coursesWithProgress);
      } catch (error) {
        console.error('Failed to fetch profile', error);
      } finally {
        setLoadingCourses(false);
      }
    };

    fetchProfile();
  }, [user?.token]);

  if (!user) {
    return (
      <div className="min-h-screen pt-24 text-center flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">Please log in to view your dashboard</h2>
        <button onClick={() => navigate('/auth')} className="btn btn-primary">Go to Login</button>
      </div>
    );
  }

  // Calculate dynamic stats based on user data
  const activeCoursesCount = user?.enrolledCourses?.length || 0;
  
  let totalScore = 0;
  let totalPossible = 0;
  if (user?.quizScores) {
    user.quizScores.forEach(q => {
      totalScore += q.score;
      totalPossible += q.total;
    });
  }
  const avgQuizScore = totalPossible > 0 ? Math.round((totalScore / totalPossible) * 100) : 0;
  const quizzesCompleted = user?.quizScores?.length || 0;

  const assignments = user?.assignments || [];
  const pendingHomeworkCount = assignments.filter(a => a.status === 'pending').length;

  const purchasedBooks = user?.purchasedBooks || [];

  const mockInterviews = user?.mockInterviews || [];
  let totalInterviewScore = 0;
  let validInterviews = 0;
  mockInterviews.forEach(m => {
    const val = parseInt(m.score);
    if (!isNaN(val)) {
      totalInterviewScore += val;
      validInterviews++;
    }
  });
  const avgInterviewScore = validInterviews > 0 ? Math.round(totalInterviewScore / validInterviews) : 0;

  const dynamicStats = [
    { label: 'Active Courses', value: activeCoursesCount.toString(), icon: <BookOpen className="w-6 h-6 text-accent-blue" /> },
    { label: 'Avg Quiz Score', value: `${avgQuizScore}%`, icon: <Award className="w-6 h-6 text-accent-purple" /> },
    { label: 'Avg Interview Score', value: `${avgInterviewScore}%`, icon: <TrendingUp className="w-6 h-6 text-accent-blue" /> },
    { label: 'Quizzes Completed', value: quizzesCompleted.toString(), icon: <CheckCircle className="w-6 h-6 text-green-400" /> },
    { label: 'Pending Homework', value: pendingHomeworkCount.toString(), icon: <Clock className="w-6 h-6 text-orange-400" /> },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 relative flex max-w-7xl mx-auto gap-8">
      {/* Background Blurs */}
      <div className="fixed top-20 left-10 w-72 h-72 bg-accent-blue/10 rounded-full mix-blend-screen filter blur-3xl opacity-50 z-0 pointer-events-none"></div>
      <div className="fixed bottom-20 right-10 w-96 h-96 bg-accent-purple/10 rounded-full mix-blend-screen filter blur-3xl opacity-50 z-0 pointer-events-none"></div>

      {/* Sidebar Navigation */}
      <div className="hidden md:flex flex-col w-64 glass-panel rounded-2xl p-6 h-fit sticky top-28 z-10">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-accent-blue to-accent-purple p-[2px]">
            <div className="w-full h-full bg-background-dark rounded-full flex items-center justify-center font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>
          </div>
          <div>
            <h3 className="font-bold line-clamp-1">{user.name}</h3>
            <p className="text-xs text-text-muted capitalize">{user.role}</p>
          </div>
        </div>

        <nav className="space-y-2">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'overview' ? 'bg-accent-blue/20 text-accent-blue' : 'hover:bg-white/5 text-text-muted hover:text-white'}`}
          >
            <BookOpen className="w-5 h-5" /> Overview
          </button>
          <button 
            onClick={() => navigate('/interview')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'interviews' ? 'bg-accent-blue/20 text-accent-blue' : 'hover:bg-white/5 text-text-muted hover:text-white'}`}
          >
            <TrendingUp className="w-5 h-5" /> Mock Interviews
          </button>
          <button 
            onClick={() => navigate('/quiz')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'quizzes' ? 'bg-accent-blue/20 text-accent-blue' : 'hover:bg-white/5 text-text-muted hover:text-white'}`}
          >
            <CheckCircle className="w-5 h-5" /> Quizzes
          </button>
          <button 
            onClick={() => setActiveTab('assignments')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'assignments' ? 'bg-accent-blue/20 text-accent-blue' : 'hover:bg-white/5 text-text-muted hover:text-white'}`}
          >
            <ClipboardList className="w-5 h-5" /> Assignments
          </button>
          <button 
            onClick={() => navigate('/ranker')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors hover:bg-yellow-500/10 hover:text-yellow-400 text-text-muted"
          >
            <Trophy className="w-5 h-5 text-yellow-400" /> Ranker Board
          </button>
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative z-10 space-y-8">
        
        {/* Header Section */}
        <div className="glass-panel p-8 rounded-2xl flex flex-col md:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-accent-blue to-accent-purple p-1">
            <div className="w-full h-full bg-background-dark rounded-full flex items-center justify-center text-3xl font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-heading font-bold mb-1">Welcome back, {user.name}!</h1>
            <p className="text-text-muted flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              {user.role === 'student' ? 'Student Profile' : 'Instructor Profile'} • {user.email}
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dynamicStats.map((stat, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-2xl flex items-center gap-4 hover:border-accent-blue/50 transition-colors">
              <div className="p-3 bg-white/5 rounded-xl">
                {stat.icon}
              </div>
              <div>
                <p className="text-text-muted text-sm">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Column (Courses & Interviews) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* My Courses Section */}
            <div>
              <h2 className="text-2xl font-heading font-bold mb-4 flex items-center gap-2">
                <PlayCircle className="w-6 h-6 text-accent-blue" />
                My Purchased Batches
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {loadingCourses ? (
                  <p className="text-text-muted col-span-2">Loading your courses...</p>
                ) : myCourses.length === 0 ? (
                  <div className="col-span-2 glass-panel p-8 text-center rounded-2xl border border-dashed border-glass-border">
                    <p className="text-text-muted mb-4">You haven't enrolled in any courses yet.</p>
                    <button onClick={() => navigate('/courses')} className="btn btn-primary">Browse Courses</button>
                  </div>
                ) : (
                  myCourses.map((course) => (
                    <div key={course.id} onClick={() => navigate(`/courses/${course.id}`)} className="glass-panel overflow-hidden rounded-2xl group cursor-pointer hover:shadow-glass-shadow transition-all border border-glass-border">
                      <div className="h-32 overflow-hidden relative">
                        <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-background-dark/90 to-transparent"></div>
                      </div>
                      <div className="p-5">
                        <h3 className="font-bold mb-1 line-clamp-1 group-hover:text-accent-blue transition-colors">{course.title}</h3>
                        <p className="text-sm text-text-muted mb-4">{course.level}</p>
                        
                        <div className="w-full bg-white/10 rounded-full h-2 mb-2 overflow-hidden">
                          <div 
                            className="bg-accent-gradient h-2 rounded-full" 
                            style={{ width: `${course.progress}%` }}
                          ></div>
                        </div>
                        <p className="text-right text-xs text-text-muted">{course.progress}% Completed</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Quiz History */}
            <div>
              <h2 className="text-2xl font-heading font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-accent-purple" />
                Quiz & Assessment History
              </h2>
              <div className="glass-panel rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-glass-border bg-white/5">
                        <th className="p-4 font-semibold text-text-muted">Topic</th>
                        <th className="p-4 font-semibold text-text-muted">Date</th>
                        <th className="p-4 font-semibold text-text-muted">Score</th>
                        <th className="p-4 font-semibold text-text-muted">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-glass-border">
                      {!user.quizScores || user.quizScores.length === 0 ? (
                        <tr>
                          <td colSpan="4" className="p-8 text-center text-text-muted">
                            <p className="mb-4">You haven't taken any quizzes yet.</p>
                            <button onClick={() => navigate('/quiz')} className="btn bg-white/5 border border-glass-border hover:bg-white/10">Take a Quiz</button>
                          </td>
                        </tr>
                      ) : (
                        [...user.quizScores].reverse().map((quiz, idx) => {
                          const percentage = (quiz.score / quiz.total) * 100;
                          return (
                            <tr key={idx} className="hover:bg-white/5 transition-colors">
                              <td className="p-4 font-medium">{quiz.topic}</td>
                              <td className="p-4 text-text-muted">
                                {new Date(quiz.date).toLocaleDateString()}
                              </td>
                              <td className="p-4">
                                <span className={`px-2 py-1 rounded text-xs font-bold ${
                                  percentage >= 80 ? 'bg-green-500/20 text-green-400' :
                                  percentage >= 50 ? 'bg-blue-500/20 text-accent-blue' :
                                  'bg-orange-500/20 text-orange-400'
                                }`}>
                                  {quiz.score} / {quiz.total}
                                </span>
                              </td>
                              <td className="p-4 text-text-muted">
                                {percentage >= 80 ? 'Excellent' : percentage >= 50 ? 'Good' : 'Needs Review'}
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Mock Interview History */}
            <div>
              <h2 className="text-2xl font-heading font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-accent-blue" />
                Mock Interview History
              </h2>
              <div className="glass-panel rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-glass-border bg-white/5">
                        <th className="p-4 font-semibold text-text-muted">Topic</th>
                        <th className="p-4 font-semibold text-text-muted">Date</th>
                        <th className="p-4 font-semibold text-text-muted">Score</th>
                        <th className="p-4 font-semibold text-text-muted">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-glass-border">
                      {mockInterviews.length === 0 ? (
                        <tr>
                          <td colSpan="4" className="p-8 text-center text-text-muted">
                            <p className="mb-4">You haven't completed any mock interviews yet.</p>
                            <button onClick={() => navigate('/interview')} className="btn bg-white/5 border border-glass-border hover:bg-white/10">Start an Interview</button>
                          </td>
                        </tr>
                      ) : (
                        [...mockInterviews].reverse().map((interview, idx) => {
                          const percentage = parseInt(interview.score) || 0;
                          return (
                            <tr key={idx} className="hover:bg-white/5 transition-colors">
                              <td className="p-4 font-medium">{interview.topic}</td>
                              <td className="p-4 text-text-muted">
                                {new Date(interview.date).toLocaleDateString()}
                              </td>
                              <td className="p-4">
                                <span className={`px-2 py-1 rounded text-xs font-bold ${
                                  percentage >= 80 ? 'bg-green-500/20 text-green-400' :
                                  percentage >= 50 ? 'bg-blue-500/20 text-accent-blue' :
                                  'bg-orange-500/20 text-orange-400'
                                }`}>
                                  {interview.score}
                                </span>
                              </td>
                              <td className="p-4 text-text-muted">
                                {interview.status || (percentage >= 80 ? 'Excellent' : percentage >= 50 ? 'Good' : 'Needs Review')}
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            
          </div>

          {/* Library & E-Books Section */}
          <div className="lg:col-span-3 space-y-4 mb-8">
            <h2 className="text-2xl font-heading font-bold mb-4 flex items-center gap-2">
              <Library className="w-6 h-6 text-accent-purple" />
              My Digital Library
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {purchasedBooks.length === 0 ? (
                <div className="col-span-1 md:col-span-2 lg:col-span-3 glass-panel p-8 text-center rounded-2xl border border-dashed border-glass-border">
                  <p className="text-text-muted mb-4">Your digital library is currently empty.</p>
                  <button onClick={() => navigate('/library')} className="btn bg-accent-purple/20 text-accent-purple hover:bg-accent-purple hover:text-white border border-accent-purple/30">
                    Browse E-Books
                  </button>
                </div>
              ) : (
                purchasedBooks.map((book) => (
                  <div key={book.bookId || book._id} className="glass-panel p-4 rounded-2xl flex gap-4 hover:border-accent-purple/50 hover:-translate-y-1 transition-all duration-300">
                    <div className="w-24 h-32 rounded-lg overflow-hidden flex-shrink-0 relative">
                      <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 to-transparent"></div>
                    </div>
                    <div className="flex flex-col justify-between py-1">
                      <div>
                        <span className="text-xs font-bold text-accent-purple bg-accent-purple/10 px-2 py-1 rounded-full mb-2 inline-block">
                          E-Book
                        </span>
                        <h3 className="font-bold text-sm leading-tight mb-1 line-clamp-2">{book.title}</h3>
                        <p className="text-xs text-text-muted">{book.author}</p>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <button 
                          onClick={() => navigate('/read/' + (book.bookId || book._id))}
                          className="flex-1 py-1.5 bg-accent-purple/20 text-accent-purple hover:bg-accent-purple hover:text-white rounded-lg text-xs font-bold transition-colors"
                        >
                          Read Now
                        </button>
                        <button className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-text-muted transition-colors">
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Sidebar Column (Homework & Quizzes) */}
          <div className="lg:col-span-1 space-y-8">
            
            <div className="glass-panel p-6 rounded-2xl">
              <h2 className="text-xl font-heading font-bold mb-4 flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-accent-blue" />
                Assignments & Homework
              </h2>
              <div className="space-y-4">
                {assignments.length === 0 ? (
                  <div className="p-6 bg-white/5 rounded-xl border border-glass-border text-center text-text-muted">
                    No pending assignments!
                  </div>
                ) : (
                  assignments.map((hw, idx) => (
                    <div key={idx} className="p-4 bg-white/5 rounded-xl border border-glass-border hover:border-accent-blue/30 transition-colors">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-sm">{hw.title}</h4>
                        {hw.status === 'pending' ? (
                          <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-1 rounded">
                            Due {new Date(hw.dueDate).toLocaleDateString()}
                          </span>
                        ) : (
                          <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">Score: {hw.score}</span>
                        )}
                      </div>
                      <p className="text-xs text-text-muted">{hw.course}</p>
                    </div>
                  ))
                )}
              </div>
              <button className="w-full mt-4 py-2 border border-glass-border rounded-lg text-sm hover:bg-white/5 transition-colors">
                View All Assignments
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
