import { useMemo, useEffect, useContext, useRef } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const SECONDS_PER_QUESTION = 240;

const InterviewReport = ({ questions, answers, timesSpent, topic }) => {
  const { user } = useContext(AuthContext);
  const scoreSaved = useRef(false);

  // Analyze Data
  const reportData = useMemo(() => {
    let totalScore = 0;
    let totalTime = 0;
    const fieldStats = {};

    const analyzedAnswers = answers.map((answer, index) => {
      const q = questions[index];
      const time = timesSpent[index] || 0;
      totalTime += time;

      // Ensure lowercase for matching
      const ansLower = answer.toLowerCase();
      const wordCount = answer.trim() ? answer.trim().split(/\s+/).length : 0;
      
      // Calculate score based on keyword hits and word count
      let keywordsHit = 0;
      const expectedKeywords = q.keywords || [];
      
      expectedKeywords.forEach(kw => {
        if (ansLower.includes(kw.toLowerCase())) {
          keywordsHit++;
        }
      });

      // Simple heuristic scoring out of 10
      let score = 0;
      if (wordCount > 10) score += 2;
      if (wordCount > 30) score += 2;
      if (wordCount > 60) score += 1;
      
      // Keyword matching gives up to 5 points
      const keywordScore = expectedKeywords.length > 0 
        ? Math.min(5, Math.ceil((keywordsHit / Math.min(4, expectedKeywords.length)) * 5)) 
        : 5;
        
      score += keywordScore;
      if (answer.trim() === '') score = 0;

      totalScore += score;

      // Track by field
      if (!fieldStats[q.field]) {
        fieldStats[q.field] = { totalScore: 0, maxScore: 0, questions: 0 };
      }
      fieldStats[q.field].totalScore += score;
      fieldStats[q.field].maxScore += 10;
      fieldStats[q.field].questions += 1;

      return {
        question: q.question,
        field: q.field,
        answer,
        time,
        score,
        keywordsHit,
        expected: expectedKeywords.length
      };
    });

    const percentage = questions.length > 0 ? Math.round((totalScore / (questions.length * 10)) * 100) : 0;
    const maxTotalScore = questions.length * 10;

    // Analyze fields
    const fields = Object.entries(fieldStats).map(([field, stats]) => {
      const fieldPercent = Math.round((stats.totalScore / stats.maxScore) * 100);
      let status = 'Bad';
      if (fieldPercent >= 80) status = 'Good';
      else if (fieldPercent >= 50) status = 'Average';

      return { field, percent: fieldPercent, status };
    });

    fields.sort((a, b) => b.percent - a.percent);

    return { analyzedAnswers, totalScore, maxTotalScore, percentage, totalTime, fields };
  }, [answers, timesSpent]);

  useEffect(() => {
    const saveScore = async () => {
      if (!scoreSaved.current) {
        scoreSaved.current = true;
        
        if (!user) {
          alert("You are taking this interview as a Guest. Your score will not be saved. Please log in to save your progress!");
          return;
        }

        try {
          const config = {
            headers: { Authorization: `Bearer ${user.token}` }
          };
          
          let overallStatus = 'Needs Support';
          if (reportData.percentage >= 85) overallStatus = 'Scholarship Candidate';
          else if (reportData.percentage >= 50) overallStatus = 'On Track';

          const timeTakenMinutes = Math.floor(reportData.totalTime / 60);

          const response = await axios.post('http://127.0.0.1:5161/api/users/interview-score', {
            topic: topic || 'General Tech Interview',
            score: String(reportData.percentage),
            status: overallStatus,
            timeTaken: `${timeTakenMinutes} mins`
          }, config);

          console.log("Score successfully saved:", response.data);
          alert("Success! Your Mock Interview score has been saved to your profile.");
        } catch (error) {
          console.error('Failed to save interview score', error.response?.data || error.message);
          alert("Error saving your interview score: " + (error.response?.data?.message || error.message));
        }
      }
    };

    saveScore();
  }, [user, reportData, topic]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m ${s}s`;
  };

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-heading mb-4 text-white">Interview Analysis Report</h1>
            <p className="text-xl text-text-muted max-w-2xl">
              Review your performance, see where you excel, and discover areas for improvement based on our heuristic evaluation.
            </p>
          </div>
          <button 
            onClick={() => window.print()}
            className="print:hidden flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-bold transition-all border border-white/20 shrink-0 shadow-lg"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
            Download PDF
          </button>
        </div>

        {/* Top Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          
          <div className="glass-panel p-8 text-center border border-white/5 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/10 rounded-full blur-3xl"></div>
            <h3 className="text-lg text-text-muted font-heading mb-2 z-10">Overall Score</h3>
            <div className="text-6xl font-extrabold font-heading text-transparent bg-clip-text bg-accent-gradient z-10 mb-2">
              {reportData.percentage}%
            </div>
            <p className="text-sm text-text-muted z-10">Based on keyword matching & depth</p>
          </div>

          <div className="glass-panel p-8 flex flex-col justify-center border border-white/5">
            <h3 className="text-lg text-text-muted font-heading mb-6">Timing Overview</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-text-main">Total Time Taken</span>
                  <span className="font-bold">{formatTime(reportData.totalTime)}</span>
                </div>
                <div className="w-full bg-black/50 h-2 rounded-full overflow-hidden">
                  <div className="bg-accent-secondary h-full" style={{ width: `${Math.min(100, (reportData.totalTime / (SECONDS_PER_QUESTION * questions.length)) * 100)}%` }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-text-main">Average Per Question</span>
                  <span className="font-bold">{formatTime(Math.round(reportData.totalTime / questions.length))}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-8 border border-white/5">
            <h3 className="text-lg text-text-muted font-heading mb-4">Field Performance</h3>
            <div className="space-y-3">
              {reportData.fields.slice(0, 3).map((f, i) => (
                <div key={i} className="flex justify-between items-center bg-black/20 p-3 rounded-lg border border-white/5">
                  <span className="text-sm font-medium truncate pr-2">{f.field}</span>
                  <span className={`text-xs font-bold px-2 py-1 rounded ${f.status === 'Good' ? 'bg-green-500/20 text-green-400' : f.status === 'Average' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'}`}>
                    {f.status} ({f.percent}%)
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Action Plan */}
        <div className="glass-panel p-8 mb-16 border border-accent-secondary/30 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-accent-secondary"></div>
          <h3 className="text-2xl font-heading mb-4 text-white">How to Enhance Yourself</h3>
          <p className="text-text-muted leading-relaxed mb-6">
            Based on your answers, here is a personalized enhancement strategy:
          </p>
          <ul className="space-y-4">
            {reportData.fields.filter(f => f.status !== 'Good').map((f, i) => (
              <li key={i} className="flex gap-4">
                <div className="mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent-secondary"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-white">Focus on {f.field}</h4>
                  <p className="text-text-muted text-sm mt-1">Your score in this area was {f.percent}%. Review core concepts and try to include more technical keywords in your explanations to demonstrate deep understanding.</p>
                </div>
              </li>
            ))}
            {reportData.fields.every(f => f.status === 'Good') && (
              <li className="flex gap-4">
                <div className="mt-1 text-green-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-white">Excellent Work!</h4>
                  <p className="text-text-muted text-sm mt-1">You scored well across all tracked fields. Keep practicing your communication to ensure your answers are concise and articulate.</p>
                </div>
              </li>
            )}
          </ul>
        </div>

        {/* Detailed Breakdown */}
        <h3 className="text-2xl font-heading mb-6 text-white border-b border-white/10 pb-4">Detailed Question Breakdown</h3>
        <div className="space-y-6">
          {reportData.analyzedAnswers.map((item, index) => (
            <div key={index} className="glass-panel p-6 md:p-8 border border-white/5">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                <h4 className="text-lg font-heading text-white flex-1">
                  <span className="text-accent-primary mr-2">Q{index + 1}.</span> 
                  {item.question}
                </h4>
                <div className="flex gap-3 shrink-0">
                  <span className="px-3 py-1 bg-black/40 rounded-lg text-sm border border-white/5 font-mono">
                    ⏳ {formatTime(item.time)}
                  </span>
                  <span className={`px-3 py-1 rounded-lg text-sm border font-bold ${item.score >= 8 ? 'bg-green-500/10 border-green-500/20 text-green-400' : item.score >= 5 ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}>
                    Score: {item.score}/10
                  </span>
                </div>
              </div>
              
              <div className="bg-black/30 p-4 md:p-6 rounded-xl border border-white/5 mb-4">
                <p className="text-text-muted whitespace-pre-wrap">
                  {item.answer ? item.answer : <span className="italic text-text-muted/50">No answer provided.</span>}
                </p>
              </div>
              
              <div className="flex justify-between items-center text-sm">
                <span className="text-accent-secondary/70 bg-accent-secondary/10 px-2 py-1 rounded">
                  {item.field}
                </span>
                <span className="text-text-muted">
                  Keywords Hit: <strong className="text-white">{item.keywordsHit}</strong>
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center print:hidden">
          <Link to="/" className="btn btn-primary px-10 py-3">Return to Home</Link>
        </div>

      </div>
    </div>
  );
};

export default InterviewReport;
