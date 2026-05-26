import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Trophy, Medal, ArrowLeft } from 'lucide-react';

const RankerBoard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [viewMode, setViewMode] = useState('cards'); // 'cards' | 'table'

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

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-12 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 relative max-w-7xl mx-auto">
      {/* Background Blurs */}
      <div className="fixed top-20 left-10 w-96 h-96 bg-yellow-400/10 rounded-full mix-blend-screen filter blur-3xl opacity-50 z-0 pointer-events-none"></div>
      <div className="fixed bottom-20 right-10 w-[500px] h-[500px] bg-amber-600/10 rounded-full mix-blend-screen filter blur-3xl opacity-50 z-0 pointer-events-none"></div>

      <div className="relative z-10 space-y-8 animate-fade-in">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <button 
              onClick={() => navigate(user?.role === 'teacher' ? '/universal-dashboard' : '/dashboard')}
              className="flex items-center gap-2 text-text-muted hover:text-white transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Dashboard
            </button>
            <h1 className="text-3xl font-heading font-bold mb-2 flex items-center gap-3">
              <Trophy className="w-8 h-8 text-yellow-400" /> Global Leaderboard
            </h1>
            <p className="text-text-muted">Ranked by Activity Points: (Quiz = 10pt, Assignment = 25pt, Interview = 50pt)</p>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl">
            {error}
          </div>
        )}

        {/* Top 3 Podium */}
        {rankedStudents.length > 0 && (
          <div className="flex flex-col md:flex-row justify-center items-end gap-4 md:gap-8 mb-16 h-auto md:h-72 mt-20 px-4 relative">
            
            {/* Decorative Podium Glows */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-20 bg-yellow-500/20 blur-[100px] -z-10 rounded-full"></div>

            {/* Silver - 2nd Place */}
            {rankedStudents.length >= 2 && (
              <div className="flex flex-col items-center w-full md:w-64 animate-slide-up hover:-translate-y-2 transition-transform duration-300" style={{animationDelay: '100ms'}}>
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-slate-200 to-slate-400 flex items-center justify-center font-bold text-3xl text-slate-800 shadow-[0_0_30px_rgba(148,163,184,0.5)] mb-4 relative z-10 border-[3px] border-white/50">
                  {rankedStudents[1].name.charAt(0).toUpperCase()}
                  <div className="absolute -bottom-4 bg-slate-800 border border-slate-600 text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg">#2</div>
                </div>
                <h3 className="font-bold text-white text-center text-lg line-clamp-1 mt-2">{rankedStudents[1].name}</h3>
                <p className="text-slate-300 font-bold mb-3">{rankedStudents[1].totalPoints} pts</p>
                <div className="w-full bg-gradient-to-t from-slate-500/40 via-slate-500/20 to-transparent border-t-2 border-slate-400/50 rounded-t-2xl h-28 backdrop-blur-md relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
                </div>
              </div>
            )}

            {/* Gold - 1st Place */}
            {rankedStudents.length >= 1 && (
              <div className="flex flex-col items-center w-full md:w-72 animate-slide-up z-20 hover:-translate-y-3 transition-transform duration-300">
                <Medal className="w-14 h-14 text-yellow-400 mb-2 drop-shadow-[0_0_15px_rgba(250,204,21,0.8)] animate-pulse" />
                <div className="w-28 h-28 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-600 flex items-center justify-center font-bold text-5xl text-yellow-900 shadow-[0_0_50px_rgba(250,204,21,0.6)] mb-4 relative z-10 border-[4px] border-white/60">
                  {rankedStudents[0].name.charAt(0).toUpperCase()}
                  <div className="absolute -bottom-5 bg-yellow-600 border-2 border-yellow-300 text-white text-base font-black px-4 py-1 rounded-full shadow-xl">#1</div>
                </div>
                <h3 className="font-bold text-white text-center text-xl line-clamp-1 mt-3">{rankedStudents[0].name}</h3>
                <p className="text-yellow-400 font-black mb-3 text-xl">{rankedStudents[0].totalPoints} pts</p>
                <div className="w-full bg-gradient-to-t from-yellow-500/50 via-yellow-500/20 to-transparent border-t-2 border-yellow-400/60 rounded-t-2xl h-40 backdrop-blur-md relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 mix-blend-overlay"></div>
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/10 to-transparent"></div>
                </div>
              </div>
            )}

            {/* Bronze - 3rd Place */}
            {rankedStudents.length >= 3 && (
              <div className="flex flex-col items-center w-full md:w-64 animate-slide-up hover:-translate-y-2 transition-transform duration-300" style={{animationDelay: '200ms'}}>
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-300 to-orange-700 flex items-center justify-center font-bold text-3xl text-orange-100 shadow-[0_0_30px_rgba(234,88,12,0.4)] mb-4 relative z-10 border-[3px] border-white/50">
                  {rankedStudents[2].name.charAt(0).toUpperCase()}
                  <div className="absolute -bottom-4 bg-orange-900 border border-orange-600 text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg">#3</div>
                </div>
                <h3 className="font-bold text-white text-center text-lg line-clamp-1 mt-2">{rankedStudents[2].name}</h3>
                <p className="text-orange-400 font-bold mb-3">{rankedStudents[2].totalPoints} pts</p>
                <div className="w-full bg-gradient-to-t from-orange-600/40 via-orange-600/20 to-transparent border-t-2 border-orange-500/50 rounded-t-2xl h-20 backdrop-blur-md relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* View Toggle */}
        <div className="flex justify-center mb-8">
          <div className="bg-black/40 p-1 rounded-xl border border-white/10 inline-flex">
            <button 
              onClick={() => setViewMode('cards')}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${viewMode === 'cards' ? 'bg-white/20 text-white shadow-md' : 'text-text-muted hover:text-white'}`}
            >
              Card View (Top 4+)
            </button>
            <button 
              onClick={() => setViewMode('table')}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${viewMode === 'table' ? 'bg-white/20 text-white shadow-md' : 'text-text-muted hover:text-white'}`}
            >
              Full Data Table
            </button>
          </div>
        </div>

        {/* List / Table Section */}
        {viewMode === 'cards' ? (
          <div className="space-y-4 max-w-4xl mx-auto pb-20 animate-fade-in">
            {rankedStudents.length === 0 ? (
              <div className="glass-panel p-10 text-center rounded-2xl border border-white/10">
                <p className="text-text-muted text-lg">No ranking data available yet. Be the first to earn points!</p>
              </div>
            ) : (
              rankedStudents.slice(3).map((student, index) => {
              const isCurrentUser = user && user.email === student.email;
              
              return (
                <div 
                  key={student._id} 
                  className={`group relative flex flex-col md:flex-row items-center justify-between p-4 md:p-6 rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 overflow-hidden
                    ${isCurrentUser 
                      ? 'bg-accent-primary/10 border-2 border-accent-primary shadow-[0_0_30px_rgba(0,229,255,0.15)]' 
                      : 'bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 hover:shadow-2xl hover:shadow-black/50'
                    }
                  `}
                >
                  {/* Subtle hover gradient background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                  
                  {/* Rank & Profile */}
                  <div className="flex items-center gap-6 w-full md:w-1/3 mb-4 md:mb-0 relative z-10">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-black/40 border border-white/10 font-black text-xl text-text-muted group-hover:text-white transition-colors shadow-inner">
                      #{index + 4}
                    </div>
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl shadow-lg border-2
                        ${isCurrentUser ? 'bg-accent-primary text-black border-accent-primary' : 'bg-white/10 text-white border-white/20 group-hover:border-white/40'}
                      `}>
                        {student.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className={`font-bold text-lg leading-tight ${isCurrentUser ? 'text-accent-primary' : 'text-white'}`}>
                          {student.name}
                        </p>
                        {isCurrentUser && <p className="text-xs text-accent-primary/80 font-bold tracking-wide uppercase">You</p>}
                      </div>
                    </div>
                  </div>

                  {/* Stats (Quizzes, Assignments, Interviews) */}
                  <div className="flex items-center justify-center gap-6 w-full md:w-1/3 mb-4 md:mb-0 relative z-10">
                    <div className="flex flex-col items-center">
                      <span className="text-xs text-text-muted uppercase tracking-wider font-semibold mb-1">Quizzes</span>
                      <div className="bg-black/40 px-3 py-1 rounded-lg border border-white/5 text-sm font-bold">
                        {student.totalQuizzes} <span className="text-text-muted/50 font-normal">x10</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-xs text-text-muted uppercase tracking-wider font-semibold mb-1">Assgn</span>
                      <div className="bg-black/40 px-3 py-1 rounded-lg border border-white/5 text-sm font-bold">
                        {student.totalAssignments} <span className="text-text-muted/50 font-normal">x25</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-xs text-text-muted uppercase tracking-wider font-semibold mb-1">Intvw</span>
                      <div className="bg-black/40 px-3 py-1 rounded-lg border border-white/5 text-sm font-bold">
                        {student.totalInterviews} <span className="text-text-muted/50 font-normal">x50</span>
                      </div>
                    </div>
                  </div>

                  {/* Total Points */}
                  <div className="flex justify-end w-full md:w-1/3 relative z-10">
                    <div className="flex items-baseline gap-2">
                      <span className={`text-4xl font-black tracking-tight ${isCurrentUser ? 'text-accent-primary drop-shadow-[0_0_10px_rgba(0,229,255,0.5)]' : 'text-accent-blue drop-shadow-[0_0_10px_rgba(59,130,246,0.3)]'}`}>
                        {student.totalPoints}
                      </span>
                      <span className="text-text-muted font-bold text-sm">pts</span>
                    </div>
                  </div>

                </div>
              );
            })
          )}
          </div>
        ) : (
          <div className="max-w-5xl mx-auto pb-20 animate-fade-in">
            <div className="glass-panel rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-white/10 border-b border-white/10">
                    <th className="p-5 font-bold text-white w-20 text-center">Rank</th>
                    <th className="p-5 font-bold text-white">Student</th>
                    <th className="p-5 font-bold text-white text-center">Quizzes</th>
                    <th className="p-5 font-bold text-white text-center">Assignments</th>
                    <th className="p-5 font-bold text-white text-center">Interviews</th>
                    <th className="p-5 font-bold text-white text-right">Total Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {rankedStudents.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="p-8 text-center text-text-muted">No ranking data available.</td>
                    </tr>
                  ) : (
                    rankedStudents.map((student, index) => {
                      const isCurrentUser = user && user.email === student.email;
                      const isTop3 = index < 3;
                      
                      return (
                        <tr key={student._id} className={`transition-colors ${isCurrentUser ? 'bg-accent-primary/10' : 'hover:bg-white/5'}`}>
                          <td className="p-5 text-center font-black">
                            {index === 0 ? <span className="text-yellow-400">#1</span> : 
                             index === 1 ? <span className="text-slate-300">#2</span> : 
                             index === 2 ? <span className="text-amber-500">#3</span> : 
                             <span className="text-text-muted">#{index + 1}</span>}
                          </td>
                          <td className="p-5">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border ${isTop3 ? 'border-transparent' : 'border-white/20'}
                                ${index === 0 ? 'bg-yellow-400 text-yellow-900' : 
                                  index === 1 ? 'bg-slate-300 text-slate-800' : 
                                  index === 2 ? 'bg-amber-600 text-white' : 
                                  'bg-white/10 text-white'}
                              `}>
                                {student.name.charAt(0).toUpperCase()}
                              </div>
                              <div className="flex flex-col">
                                <span className={`font-bold ${isCurrentUser ? 'text-accent-primary' : 'text-white'}`}>{student.name}</span>
                                {isCurrentUser && <span className="text-[10px] text-accent-primary/80 font-bold uppercase tracking-wider">You</span>}
                              </div>
                            </div>
                          </td>
                          <td className="p-5 text-center font-medium text-slate-300">{student.totalQuizzes} <span className="text-xs text-text-muted">x10</span></td>
                          <td className="p-5 text-center font-medium text-slate-300">{student.totalAssignments} <span className="text-xs text-text-muted">x25</span></td>
                          <td className="p-5 text-center font-medium text-slate-300">{student.totalInterviews} <span className="text-xs text-text-muted">x50</span></td>
                          <td className="p-5 text-right font-black text-xl text-accent-blue">{student.totalPoints}</td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};


export default RankerBoard;
