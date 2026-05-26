import { useState, useEffect, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { 
  Users, 
  Award, 
  TrendingUp, 
  Search, 
  Filter,
  CheckCircle,
  AlertCircle,
  BookOpen,
  Plus,
  MessageSquare,
  BarChart2,
  X,
  Trophy,
  Medal
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line } from 'recharts';
import { courseList } from '../data/courses';

const UniversalDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [students, setStudents] = useState([]);

  // Security Check: Redirect students away from Universal Dashboard
  useEffect(() => {
    if (user && user.role === 'student') {
      navigate('/dashboard');
    }
  }, [user, navigate]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all'); // all, scholarship, needs_help
  const [activeTab, setActiveTab] = useState(location.state?.tab || 'students'); // students, books, interviews, analytics, ranker

  // Modal State
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Book Form State
  const [bookTitle, setBookTitle] = useState('');
  const [bookAuthor, setBookAuthor] = useState('ILMS Academy');
  const [bookCategory, setBookCategory] = useState('');
  const [bookImage, setBookImage] = useState('');
  const [bookDescription, setBookDescription] = useState('');
  const [chapterTitle, setChapterTitle] = useState('');
  const [chapterContent, setChapterContent] = useState('');
  const [selectedBookId, setSelectedBookId] = useState('');
  const [allBooks, setAllBooks] = useState([]);
  const [formMessage, setFormMessage] = useState({ text: '', type: '' });

  // Interview Form State
  const [questionField, setQuestionField] = useState('');
  const [questionText, setQuestionText] = useState('');
  const [questionKeywords, setQuestionKeywords] = useState('');

  // Fetch books for dropdown
  useEffect(() => {
    if (activeTab === 'books') {
      const fetchBooks = async () => {
        try {
          const { data } = await axios.get('http://127.0.0.1:5161/api/books');
          setAllBooks(data);
        } catch (error) {
          console.error('Error fetching books:', error);
        }
      };
      fetchBooks();
    }
  }, [activeTab]);

  useEffect(() => {
    const fetchStudents = async () => {
      if (!user) {
        navigate('/auth');
        return;
      }
      
      try {
        const config = {
          headers: { Authorization: `Bearer ${user.token}` }
        };
        const { data } = await axios.get('http://127.0.0.1:5161/api/users/students', config);
        
        // Calculate average scores and stats for each student
        const processedStudents = data.map(student => {
          let totalScore = 0;
          let totalPossible = 0;
          let averagePercentage = 0;
          
          if (student.quizScores && student.quizScores.length > 0) {
            student.quizScores.forEach(q => {
              totalScore += q.score;
              totalPossible += q.total;
            });
            averagePercentage = Math.round((totalScore / totalPossible) * 100);
          }

          let totalPoints = 0;
          const quizzes = student.quizScores?.length || 0;
          const assignments = student.assignments?.length || 0;
          const interviews = student.mockInterviews?.length || 0;
          totalPoints = (quizzes * 10) + (assignments * 25) + (interviews * 50);

          return {
            ...student,
            totalQuizzes: quizzes,
            totalAssignments: assignments,
            totalInterviews: interviews,
            totalPoints,
            averagePercentage,
            status: averagePercentage >= 85 ? 'Scholarship Candidate' : averagePercentage >= 50 ? 'On Track' : 'Needs Support'
          };
        });

        // Sort by average percentage descending
        processedStudents.sort((a, b) => b.averagePercentage - a.averagePercentage);
        setStudents(processedStudents);
      } catch (err) {
        setError('Failed to fetch students data. Make sure you are authenticated.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, [user, navigate]);

  const rankedStudents = [...students].sort((a, b) => b.totalPoints - a.totalPoints);

  // Global Stats
  const totalStudents = students.length;
  const totalQuizzesTaken = students.reduce((acc, curr) => acc + curr.totalQuizzes, 0);
  const averagePlatformScore = totalStudents > 0 
    ? Math.round(students.reduce((acc, curr) => acc + curr.averagePercentage, 0) / totalStudents) 
    : 0;

  // --- Analytics Data Processing ---
  const statusData = [
    { name: 'Scholarship', value: students.filter(s => s.averagePercentage >= 85).length },
    { name: 'On Track', value: students.filter(s => s.averagePercentage >= 50 && s.averagePercentage < 85).length },
    { name: 'Needs Support', value: students.filter(s => s.averagePercentage < 50).length }
  ].filter(d => d.value > 0);

  const COLORS = ['#22c55e', '#3b82f6', '#f97316'];

  const scoreDistributionData = [
    { range: '0-20%', count: students.filter(s => s.averagePercentage <= 20).length },
    { range: '21-40%', count: students.filter(s => s.averagePercentage > 20 && s.averagePercentage <= 40).length },
    { range: '41-60%', count: students.filter(s => s.averagePercentage > 40 && s.averagePercentage <= 60).length },
    { range: '61-80%', count: students.filter(s => s.averagePercentage > 60 && s.averagePercentage <= 80).length },
    { range: '81-100%', count: students.filter(s => s.averagePercentage > 80).length },
  ];

  // Course enrollment data (simulated based on enrolledCourses length for demo if detailed data is missing)
  const courseEnrollmentData = [
    { course: 'React Basics', students: Math.floor(totalStudents * 0.8) },
    { course: 'Advanced Node', students: Math.floor(totalStudents * 0.5) },
    { course: 'System Design', students: Math.floor(totalStudents * 0.3) },
    { course: 'UI/UX Principles', students: Math.floor(totalStudents * 0.6) },
  ];

  // Filter & Search Logic
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          student.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterType === 'scholarship') return matchesSearch && student.averagePercentage >= 85;
    if (filterType === 'needs_help') return matchesSearch && student.averagePercentage < 50;
    return matchesSearch;
  });

  const handleCreateBook = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.post('http://127.0.0.1:5161/api/books', {
        title: bookTitle,
        author: bookAuthor,
        category: bookCategory,
        image: bookImage,
        description: bookDescription,
        price: 0,
        pages: 0
      }, config);
      
      setFormMessage({ text: 'Book created successfully!', type: 'success' });
      setAllBooks([...allBooks, data]);
      setBookTitle(''); setBookCategory(''); setBookImage(''); setBookDescription('');
    } catch (err) {
      setFormMessage({ text: 'Failed to create book', type: 'error' });
    }
  };

  const handleAddChapter = async (e) => {
    e.preventDefault();
    if (!selectedBookId) {
      setFormMessage({ text: 'Please select a book first', type: 'error' });
      return;
    }
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.post(`http://127.0.0.1:5161/api/books/${selectedBookId}/chapters`, {
        title: chapterTitle,
        content: chapterContent
      }, config);
      
      setFormMessage({ text: 'Chapter added successfully!', type: 'success' });
      setChapterTitle(''); setChapterContent('');
    } catch (err) {
      setFormMessage({ text: 'Failed to add chapter', type: 'error' });
    }
  };

  const handleCreateQuestion = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      
      // Parse comma-separated keywords into an array
      const keywordsArray = questionKeywords.split(',').map(k => k.trim()).filter(k => k !== '');

      await axios.post('http://127.0.0.1:5161/api/questions', {
        field: questionField,
        question: questionText,
        keywords: keywordsArray
      }, config);
      
      setFormMessage({ text: 'Interview question created successfully!', type: 'success' });
      setQuestionField(''); setQuestionText(''); setQuestionKeywords('');
    } catch (err) {
      setFormMessage({ text: 'Failed to create question', type: 'error' });
    }
  };

  const studentQuizData = selectedStudent?.quizScores?.map(q => ({
    topic: q.topic || 'General',
    percentage: Math.round((q.score / q.total) * 100) || 0,
    score: q.score,
    total: q.total
  })) || [];

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-12 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-accent-blue border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 relative max-w-7xl mx-auto">
      {/* Background Blurs */}
      <div className="fixed top-20 left-10 w-96 h-96 bg-accent-blue/10 rounded-full mix-blend-screen filter blur-3xl opacity-50 z-0 pointer-events-none"></div>
      <div className="fixed bottom-20 right-10 w-[500px] h-[500px] bg-accent-purple/10 rounded-full mix-blend-screen filter blur-3xl opacity-50 z-0 pointer-events-none"></div>

      <div className="relative z-10 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-heading font-bold mb-2">Universal Dashboard</h1>
            <p className="text-text-muted">Monitor student progress and identify scholarship candidates.</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-glass-border overflow-x-auto">
          <button 
            onClick={() => setActiveTab('students')}
            className={`py-3 px-6 font-bold whitespace-nowrap transition-colors ${activeTab === 'students' ? 'text-accent-blue border-b-2 border-accent-blue' : 'text-text-muted hover:text-white'}`}
          >
            Student Overview
          </button>
          <button 
            onClick={() => setActiveTab('books')}
            className={`py-3 px-6 font-bold whitespace-nowrap transition-colors ${activeTab === 'books' ? 'text-accent-purple border-b-2 border-accent-purple' : 'text-text-muted hover:text-white'}`}
          >
            Book Manager
          </button>
          <button 
            onClick={() => setActiveTab('interviews')}
            className={`py-3 px-6 font-bold whitespace-nowrap transition-colors ${activeTab === 'interviews' ? 'text-green-400 border-b-2 border-green-400' : 'text-text-muted hover:text-white'}`}
          >
            Interview Manager
          </button>
          <button 
            onClick={() => setActiveTab('analytics')}
            className={`py-3 px-6 font-bold whitespace-nowrap transition-colors ${activeTab === 'analytics' ? 'text-orange-400 border-b-2 border-orange-400' : 'text-text-muted hover:text-white'}`}
          >
            Analytics View
          </button>
          <button 
            onClick={() => navigate('/ranker')}
            className="py-3 px-6 font-bold whitespace-nowrap transition-colors text-text-muted hover:text-yellow-400 flex items-center gap-2"
          >
            <Trophy className="w-4 h-4" /> Ranker Board
          </button>
        </div>

        {error && activeTab === 'students' && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl">
            {error}
          </div>
        )}

        {activeTab === 'students' && (
          <>
        {/* Global Analytics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-6 rounded-2xl flex items-center gap-4 border border-glass-border">
            <div className="p-4 bg-accent-blue/20 rounded-xl">
              <Users className="w-8 h-8 text-accent-blue" />
            </div>
            <div>
              <p className="text-text-muted text-sm">Total Students</p>
              <p className="text-3xl font-bold">{totalStudents}</p>
            </div>
          </div>
          <div className="glass-panel p-6 rounded-2xl flex items-center gap-4 border border-glass-border">
            <div className="p-4 bg-accent-purple/20 rounded-xl">
              <CheckCircle className="w-8 h-8 text-accent-purple" />
            </div>
            <div>
              <p className="text-text-muted text-sm">Total Quizzes Taken</p>
              <p className="text-3xl font-bold">{totalQuizzesTaken}</p>
            </div>
          </div>
          <div className="glass-panel p-6 rounded-2xl flex items-center gap-4 border border-glass-border">
            <div className="p-4 bg-green-500/20 rounded-xl">
              <TrendingUp className="w-8 h-8 text-green-400" />
            </div>
            <div>
              <p className="text-text-muted text-sm">Platform Avg Score</p>
              <p className="text-3xl font-bold">{averagePlatformScore}%</p>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white/5 p-4 rounded-2xl border border-glass-border">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by name or email..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-background-dark/50 border border-glass-border rounded-xl py-2 pl-10 pr-4 focus:outline-none focus:border-accent-blue transition-colors text-white"
            />
          </div>
          
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            <Filter className="w-5 h-5 text-text-muted mr-2" />
            <button 
              onClick={() => setFilterType('all')}
              className={`px-4 py-2 rounded-xl whitespace-nowrap text-sm transition-colors ${filterType === 'all' ? 'bg-accent-blue text-white' : 'bg-white/5 text-text-muted hover:bg-white/10'}`}
            >
              All Students
            </button>
            <button 
              onClick={() => setFilterType('scholarship')}
              className={`px-4 py-2 rounded-xl whitespace-nowrap text-sm transition-colors ${filterType === 'scholarship' ? 'bg-green-500 text-white' : 'bg-white/5 text-text-muted hover:bg-white/10'}`}
            >
              Scholarship Candidates
            </button>
            <button 
              onClick={() => setFilterType('needs_help')}
              className={`px-4 py-2 rounded-xl whitespace-nowrap text-sm transition-colors ${filterType === 'needs_help' ? 'bg-orange-500 text-white' : 'bg-white/5 text-text-muted hover:bg-white/10'}`}
            >
              Needs Support
            </button>
          </div>
        </div>

        {/* Leaderboard / Student Table */}
        <div className="glass-panel rounded-2xl overflow-hidden border border-glass-border">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 border-b border-glass-border">
                  <th className="p-4 font-semibold text-text-muted">Student Info</th>
                  <th className="p-4 font-semibold text-text-muted text-center">Enrolled Courses</th>
                  <th className="p-4 font-semibold text-text-muted text-center">Quizzes Taken</th>
                  <th className="p-4 font-semibold text-text-muted text-center">Avg Score</th>
                  <th className="p-4 font-semibold text-text-muted">Status / Award</th>
                  <th className="p-4 font-semibold text-text-muted text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-glass-border">
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-text-muted">
                      No students found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((student) => (
                    <tr key={student._id} className="hover:bg-white/5 transition-colors group">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-accent-blue to-accent-purple flex items-center justify-center font-bold">
                            {student.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-bold text-white">{student.name}</p>
                            <p className="text-xs text-text-muted">{student.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-center text-text-muted">
                        {student.enrolledCourses?.length || 0}
                      </td>
                      <td className="p-4 text-center text-text-muted">
                        {student.totalQuizzes}
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex flex-col items-center">
                          <span className={`text-lg font-bold ${
                            student.averagePercentage >= 85 ? 'text-green-400' :
                            student.averagePercentage >= 50 ? 'text-accent-blue' :
                            'text-orange-400'
                          }`}>
                            {student.averagePercentage}%
                          </span>
                        </div>
                      </td>
                      <td className="p-4">
                        {student.averagePercentage >= 85 ? (
                          <div className="flex items-center gap-2">
                            <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-bold border border-green-500/30 flex items-center gap-1">
                              <Award className="w-3 h-3" /> Scholarship Eligible
                            </span>
                          </div>
                        ) : student.averagePercentage >= 50 ? (
                          <span className="px-3 py-1 bg-blue-500/20 text-accent-blue rounded-full text-xs font-bold border border-blue-500/30">
                            On Track
                          </span>
                        ) : student.totalQuizzes > 0 ? (
                          <span className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full text-xs font-bold border border-orange-500/30">
                            Needs Support
                          </span>
                        ) : (
                          <span className="px-3 py-1 bg-white/5 text-text-muted rounded-full text-xs font-bold border border-glass-border">
                            No Data
                          </span>
                        )}
                      </td>
                      <td className="p-4 text-center">
                        <button 
                          onClick={() => { setSelectedStudent(student); setIsModalOpen(true); }}
                          className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-colors text-sm font-semibold border border-glass-border whitespace-nowrap"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
        </>
        )}

        {/* Book Manager Tab */}
        {activeTab === 'books' && (
          <div className="space-y-8">
            {formMessage.text && (
              <div className={`p-4 rounded-xl border ${formMessage.type === 'error' ? 'bg-red-500/10 border-red-500/50 text-red-400' : 'bg-green-500/10 border-green-500/50 text-green-400'}`}>
                {formMessage.text}
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Create Book Form */}
              <div className="glass-panel p-6 rounded-2xl border border-glass-border">
                <div className="flex items-center gap-3 mb-6">
                  <BookOpen className="w-6 h-6 text-accent-purple" />
                  <h2 className="text-xl font-bold">Create New Book</h2>
                </div>
                <form onSubmit={handleCreateBook} className="space-y-4">
                  <div>
                    <label className="block text-sm text-text-muted mb-1">Book Title</label>
                    <input type="text" value={bookTitle} onChange={e => setBookTitle(e.target.value)} required className="w-full bg-background-dark/50 border border-glass-border rounded-xl px-4 py-2 text-white focus:border-accent-purple outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm text-text-muted mb-1">Author</label>
                    <input type="text" value={bookAuthor} onChange={e => setBookAuthor(e.target.value)} className="w-full bg-background-dark/50 border border-glass-border rounded-xl px-4 py-2 text-white focus:border-accent-purple outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm text-text-muted mb-1">Category</label>
                    <input type="text" value={bookCategory} onChange={e => setBookCategory(e.target.value)} required className="w-full bg-background-dark/50 border border-glass-border rounded-xl px-4 py-2 text-white focus:border-accent-purple outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm text-text-muted mb-1">Cover Image URL</label>
                    <input type="url" value={bookImage} onChange={e => setBookImage(e.target.value)} required className="w-full bg-background-dark/50 border border-glass-border rounded-xl px-4 py-2 text-white focus:border-accent-purple outline-none" placeholder="https://..." />
                  </div>
                  <div>
                    <label className="block text-sm text-text-muted mb-1">Description</label>
                    <textarea value={bookDescription} onChange={e => setBookDescription(e.target.value)} required rows="3" className="w-full bg-background-dark/50 border border-glass-border rounded-xl px-4 py-2 text-white focus:border-accent-purple outline-none"></textarea>
                  </div>
                  <button type="submit" className="w-full py-3 rounded-xl font-bold bg-accent-purple text-white hover:bg-accent-purple/90 transition-colors flex items-center justify-center gap-2">
                    <Plus className="w-5 h-5" /> Create Book
                  </button>
                </form>
              </div>

              {/* Add Chapter Form */}
              <div className="glass-panel p-6 rounded-2xl border border-glass-border flex flex-col">
                <div className="flex items-center gap-3 mb-6">
                  <Plus className="w-6 h-6 text-accent-blue" />
                  <h2 className="text-xl font-bold">Add Chapter to Book</h2>
                </div>
                <form onSubmit={handleAddChapter} className="flex-1 flex flex-col space-y-4">
                  <div>
                    <label className="block text-sm text-text-muted mb-1">Select Book</label>
                    <select value={selectedBookId} onChange={e => setSelectedBookId(e.target.value)} required className="w-full bg-background-dark/50 border border-glass-border rounded-xl px-4 py-2 text-white focus:border-accent-blue outline-none appearance-none">
                      <option value="">-- Choose a Book --</option>
                      {allBooks.map(b => (
                        <option key={b._id} value={b._id}>{b.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-text-muted mb-1">Chapter Title</label>
                    <input type="text" value={chapterTitle} onChange={e => setChapterTitle(e.target.value)} required className="w-full bg-background-dark/50 border border-glass-border rounded-xl px-4 py-2 text-white focus:border-accent-blue outline-none" />
                  </div>
                  <div className="flex-1 flex flex-col min-h-[200px]">
                    <label className="block text-sm text-text-muted mb-1">Chapter Content (Markdown)</label>
                    <textarea value={chapterContent} onChange={e => setChapterContent(e.target.value)} required className="w-full flex-1 bg-background-dark/50 border border-glass-border rounded-xl px-4 py-2 text-white focus:border-accent-blue outline-none font-mono text-sm resize-none"></textarea>
                  </div>
                  <button type="submit" className="w-full py-3 rounded-xl font-bold bg-accent-blue text-white hover:bg-accent-blue/90 transition-colors flex items-center justify-center gap-2 mt-auto">
                    <Plus className="w-5 h-5" /> Add Chapter
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Interview Manager Tab */}
        {activeTab === 'interviews' && (
          <div className="space-y-8">
            {formMessage.text && (
              <div className={`p-4 rounded-xl border ${formMessage.type === 'error' ? 'bg-red-500/10 border-red-500/50 text-red-400' : 'bg-green-500/10 border-green-500/50 text-green-400'}`}>
                {formMessage.text}
              </div>
            )}

            <div className="glass-panel p-6 rounded-2xl border border-glass-border max-w-2xl mx-auto">
              <div className="flex items-center gap-3 mb-6">
                <MessageSquare className="w-6 h-6 text-green-400" />
                <h2 className="text-xl font-bold">Add Interview Question</h2>
              </div>
              <form onSubmit={handleCreateQuestion} className="space-y-4">
                <div>
                  <label className="block text-sm text-text-muted mb-1">Technical Field</label>
                  <input type="text" value={questionField} onChange={e => setQuestionField(e.target.value)} required className="w-full bg-background-dark/50 border border-glass-border rounded-xl px-4 py-2 text-white focus:border-green-400 outline-none" placeholder="e.g., React & Next.js, Backend & APIs" />
                </div>
                <div>
                  <label className="block text-sm text-text-muted mb-1">Question Content</label>
                  <textarea value={questionText} onChange={e => setQuestionText(e.target.value)} required rows="4" className="w-full bg-background-dark/50 border border-glass-border rounded-xl px-4 py-2 text-white focus:border-green-400 outline-none" placeholder="Enter the full interview question here..."></textarea>
                </div>
                <div>
                  <label className="block text-sm text-text-muted mb-1">Evaluation Keywords (Comma-Separated)</label>
                  <input type="text" value={questionKeywords} onChange={e => setQuestionKeywords(e.target.value)} required className="w-full bg-background-dark/50 border border-glass-border rounded-xl px-4 py-2 text-white focus:border-green-400 outline-none" placeholder="e.g., virtual dom, state, hooks, performance" />
                  <p className="text-xs text-text-muted mt-1">The AI will use these keywords to score the student's answer.</p>
                </div>
                
                <button type="submit" className="w-full py-3 rounded-xl font-bold bg-green-500/20 text-green-400 hover:bg-green-500 hover:text-white border border-green-500/30 transition-all flex items-center justify-center gap-2 mt-4">
                  <Plus className="w-5 h-5" /> Post Question to Database
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Analytics View Tab */}
        {activeTab === 'analytics' && (
          <div className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="glass-panel p-6 rounded-2xl border border-glass-border">
                <p className="text-text-muted text-sm mb-1">Total Users</p>
                <p className="text-4xl font-bold text-white">{totalStudents}</p>
              </div>
              <div className="glass-panel p-6 rounded-2xl border border-glass-border">
                <p className="text-text-muted text-sm mb-1">Total Quizzes</p>
                <p className="text-4xl font-bold text-accent-blue">{totalQuizzesTaken}</p>
              </div>
              <div className="glass-panel p-6 rounded-2xl border border-glass-border">
                <p className="text-text-muted text-sm mb-1">Avg Score</p>
                <p className="text-4xl font-bold text-green-400">{averagePlatformScore}%</p>
              </div>
              <div className="glass-panel p-6 rounded-2xl border border-glass-border">
                <p className="text-text-muted text-sm mb-1">Scholarships</p>
                <p className="text-4xl font-bold text-accent-purple">
                  {students.filter(s => s.averagePercentage >= 85).length}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Score Distribution Bar Chart */}
              <div className="glass-panel p-6 rounded-2xl border border-glass-border h-96">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <BarChart2 className="w-5 h-5 text-accent-blue" /> Score Distribution
                </h3>
                <ResponsiveContainer width="100%" height="80%">
                  <BarChart data={scoreDistributionData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                    <XAxis dataKey="range" stroke="#888" />
                    <YAxis stroke="#888" />
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderColor: '#ffffff20', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Bar dataKey="count" fill="#00E5FF" radius={[4, 4, 0, 0]} name="Students" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Status Pie Chart */}
              <div className="glass-panel p-6 rounded-2xl border border-glass-border h-96">
                <h3 className="text-xl font-bold mb-6">Student Performance Status</h3>
                <ResponsiveContainer width="100%" height="80%">
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={110}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderColor: '#ffffff20', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Course Enrollment Line Chart */}
              <div className="glass-panel p-6 rounded-2xl border border-glass-border h-96 lg:col-span-2">
                <h3 className="text-xl font-bold mb-6">Course Enrollments Overview</h3>
                <ResponsiveContainer width="100%" height="80%">
                  <LineChart data={courseEnrollmentData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                    <XAxis dataKey="course" stroke="#888" />
                    <YAxis stroke="#888" />
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderColor: '#ffffff20', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="students" stroke="#7000FF" strokeWidth={3} dot={{ r: 6 }} activeDot={{ r: 8 }} name="Active Students" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Student Details Modal */}
        {isModalOpen && selectedStudent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="bg-bg-card border border-glass-border rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
              
              <div className="p-8 pb-4">
                <div className="flex items-center gap-4 mb-8 border-b border-glass-border pb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-accent-blue to-accent-purple flex items-center justify-center font-bold text-2xl text-white shadow-lg">
                    {selectedStudent.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">{selectedStudent.name}</h2>
                    <p className="text-text-muted">{selectedStudent.email}</p>
                  </div>
                </div>

                <div className="space-y-8">
                  {/* Quizzes & Interviews Overview */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-white/5 border border-glass-border p-4 rounded-xl text-center">
                      <p className="text-text-muted text-sm mb-1">Quizzes Taken</p>
                      <p className="text-3xl font-bold text-accent-blue">{selectedStudent.totalQuizzes}</p>
                    </div>
                    <div className="bg-white/5 border border-glass-border p-4 rounded-xl text-center">
                      <p className="text-text-muted text-sm mb-1">Avg Quiz Score</p>
                      <p className="text-3xl font-bold text-accent-blue">{selectedStudent.averagePercentage}%</p>
                    </div>
                    <div className="bg-white/5 border border-glass-border p-4 rounded-xl text-center">
                      <p className="text-text-muted text-sm mb-1">Interviews Given</p>
                      <p className="text-3xl font-bold text-green-400">{selectedStudent.mockInterviews?.length || 0}</p>
                    </div>
                    <div className="bg-white/5 border border-glass-border p-4 rounded-xl text-center">
                      <p className="text-text-muted text-sm mb-1">Avg Int. Score</p>
                      <p className="text-3xl font-bold text-green-400">
                        {selectedStudent.mockInterviews?.length > 0 
                          ? Math.round(selectedStudent.mockInterviews.reduce((acc, curr) => acc + (parseInt(curr.score) || 0), 0) / selectedStudent.mockInterviews.length) + '%' 
                          : 'N/A'}
                      </p>
                    </div>
                  </div>

                  {/* Enrolled Courses */}
                  <div>
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-accent-purple" /> Enrolled Courses
                    </h3>
                    {selectedStudent.enrolledCourses && selectedStudent.enrolledCourses.length > 0 ? (
                      <ul className="space-y-2">
                        {selectedStudent.enrolledCourses.map((courseId, idx) => {
                          const course = courseList.find(c => c.id.toString() === courseId.toString());
                          const courseName = course ? course.title : 'Unknown Course';
                          return (
                            <li key={idx} className="bg-white/5 border border-glass-border px-4 py-3 rounded-xl text-white flex justify-between items-center">
                              <span>Course ID: {courseId}</span>
                              <span className="text-accent-purple font-semibold">{courseName}</span>
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <p className="text-text-muted italic bg-white/5 p-4 rounded-xl border border-glass-border">No courses enrolled yet.</p>
                    )}
                  </div>

                  {/* Quiz History Graph */}
                  <div>
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <BarChart2 className="w-5 h-5 text-accent-blue" /> Quiz Performance Analysis
                    </h3>
                    {studentQuizData.length > 0 ? (
                      <div className="bg-white/5 border border-glass-border p-4 rounded-xl">
                        <div className="h-72 w-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={studentQuizData} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                              <XAxis dataKey="topic" stroke="#888" tick={{fontSize: 12}} angle={-45} textAnchor="end" />
                              <YAxis stroke="#888" domain={[0, 100]} tick={{fontSize: 12}} />
                              <RechartsTooltip 
                                contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderColor: '#ffffff20', borderRadius: '8px' }}
                                itemStyle={{ color: '#fff' }}
                                formatter={(value, name, props) => [`${props.payload.score} / ${props.payload.total} (${value}%)`, 'Score']}
                              />
                              <Bar dataKey="percentage" fill="#00E5FF" radius={[4, 4, 0, 0]} name="Score %" />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>

                        {/* Tabular Data */}
                        <div className="mt-6 overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="bg-white/5 border-b border-glass-border">
                                <th className="p-3 font-semibold text-text-muted text-sm">Skill / Topic</th>
                                <th className="p-3 font-semibold text-text-muted text-center text-sm">Marks Obtained</th>
                                <th className="p-3 font-semibold text-text-muted text-center text-sm">Total Marks</th>
                                <th className="p-3 font-semibold text-text-muted text-center text-sm">Percentage</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-glass-border">
                              {studentQuizData.map((quiz, idx) => (
                                <tr key={idx} className="hover:bg-white/5 transition-colors">
                                  <td className="p-3 text-white font-medium">{quiz.topic}</td>
                                  <td className="p-3 text-center text-accent-blue font-bold">{quiz.score}</td>
                                  <td className="p-3 text-center text-text-muted">{quiz.total}</td>
                                  <td className="p-3 text-center">
                                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                                      quiz.percentage >= 80 ? 'bg-green-500/20 text-green-400' :
                                      quiz.percentage >= 50 ? 'bg-blue-500/20 text-accent-blue' :
                                      'bg-orange-500/20 text-orange-400'
                                    }`}>
                                      {quiz.percentage}%
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ) : (
                      <p className="text-text-muted italic bg-white/5 p-4 rounded-xl border border-glass-border">No quizzes taken.</p>
                    )}
                  </div>

                  {/* Interview History */}
                  <div>
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-green-400" /> Interview History
                    </h3>
                    {selectedStudent.mockInterviews && selectedStudent.mockInterviews.length > 0 ? (
                      <ul className="space-y-2">
                        {selectedStudent.mockInterviews.map((interview, idx) => (
                          <li key={idx} className="bg-white/5 border border-glass-border px-4 py-3 rounded-xl text-white flex justify-between items-center">
                            <span>{interview.topic || 'Mock Interview'}</span>
                            <span className="font-bold text-green-400">Score: {interview.score}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-text-muted italic bg-white/5 p-4 rounded-xl border border-glass-border">No interviews taken.</p>
                    )}
                  </div>

                  {/* Close Button Bottom Right */}
                  <div className="pt-6 flex justify-end sticky bottom-0 z-10">
                    <button 
                      onClick={() => setIsModalOpen(false)}
                      className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center text-red-400 hover:bg-red-500 hover:text-white transition-all shadow-[0_0_15px_rgba(239,68,68,0.3)] backdrop-blur-md border border-red-500/30"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default UniversalDashboard;
