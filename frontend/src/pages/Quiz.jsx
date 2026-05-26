import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { quizData } from '../data/quizData';
import { AuthContext } from '../context/AuthContext';
import { 
  CheckCircle, 
  XCircle, 
  ArrowRight, 
  RotateCcw,
  BookOpen
} from 'lucide-react';

const Quiz = () => {
  const navigate = useNavigate();
  const { user, login } = useContext(AuthContext);
  const languages = Object.keys(quizData);
  
  const [selectedLang, setSelectedLang] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [savingScore, setSavingScore] = useState(false);

  const startQuiz = (lang) => {
    setSelectedLang(lang);
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedOption(null);
  };

  const handleAnswerClick = (index) => {
    setSelectedOption(index);
  };

  const handleNextQuestion = () => {
    if (selectedOption === null) return;

    if (selectedOption === quizData[selectedLang][currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    const nextQ = currentQuestion + 1;
    if (nextQ < quizData[selectedLang].length) {
      setCurrentQuestion(nextQ);
      setSelectedOption(null);
    } else {
      setShowScore(true);
    }
  };

  const handleSaveAndReturn = async () => {
    if (!user) {
      // If not logged in, just return to dashboard without saving
      navigate('/dashboard');
      return;
    }

    setSavingScore(true);
    try {
      const config = {
        headers: { Authorization: `Bearer ${user.token}` }
      };
      const response = await axios.post(
        'http://127.0.0.1:5161/api/users/quiz-score',
        { 
          topic: selectedLang,
          score: score,
          total: quizData[selectedLang].length
        },
        config
      );
      
      // Update local context
      login({ ...user, quizScores: response.data.quizScores });
      navigate('/dashboard');
    } catch (error) {
      console.error('Failed to save score', error);
      alert('Failed to save quiz score. Returning to dashboard.');
      navigate('/dashboard');
    } finally {
      setSavingScore(false);
    }
  };

  const percentage = selectedLang ? Math.round((score / quizData[selectedLang].length) * 100) : 0;

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 relative flex max-w-7xl mx-auto gap-8">
      {/* Background Blurs */}
      <div className="fixed top-20 left-10 w-72 h-72 bg-accent-blue/10 rounded-full mix-blend-screen filter blur-3xl opacity-50 z-0 pointer-events-none"></div>
      <div className="fixed bottom-20 right-10 w-96 h-96 bg-accent-purple/10 rounded-full mix-blend-screen filter blur-3xl opacity-50 z-0 pointer-events-none"></div>

      {/* Sidebar - Language Selector */}
      <div className="hidden md:flex flex-col w-64 glass-panel rounded-2xl p-6 h-fit sticky top-28 z-10">
        <h3 className="font-heading font-bold text-xl mb-6 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-accent-blue" />
          Select Topic
        </h3>
        <nav className="space-y-2 max-h-[calc(100vh-15rem)] overflow-y-auto pr-2 custom-scrollbar">
          {languages.map(lang => (
            <button 
              key={lang}
              onClick={() => startQuiz(lang)}
              className={`w-full text-left px-4 py-3 rounded-xl transition-colors ${
                selectedLang === lang 
                  ? 'bg-accent-blue/20 text-accent-blue font-bold border border-accent-blue/30' 
                  : 'hover:bg-white/5 text-text-muted hover:text-white border border-transparent'
              }`}
            >
              {lang} Quiz
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative z-10">
        {!selectedLang ? (
          <div className="glass-panel p-12 rounded-2xl text-center flex flex-col items-center justify-center min-h-[400px]">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
              <BookOpen className="w-10 h-10 text-accent-blue" />
            </div>
            <h2 className="text-3xl font-heading font-bold mb-4">Programming Knowledge Tests</h2>
            <p className="text-text-muted max-w-md mx-auto mb-8">
              Select a programming language from the sidebar to test your fundamental knowledge. Each quiz contains 15 questions.
            </p>
            {/* Mobile Selector */}
            <div className="md:hidden w-full max-w-xs space-y-3 max-h-96 overflow-y-auto custom-scrollbar pr-2">
              {languages.map(lang => (
                <button 
                  key={lang}
                  onClick={() => startQuiz(lang)}
                  className="w-full btn bg-white/5 border border-glass-border py-3 rounded-xl hover:bg-white/10"
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        ) : showScore ? (
          /* Results Screen */
          <div className="glass-panel p-12 rounded-2xl text-center flex flex-col items-center justify-center min-h-[400px]">
            <h2 className="text-3xl font-heading font-bold mb-2">Quiz Complete!</h2>
            <p className="text-text-muted mb-8">{selectedLang} Fundamentals</p>
            
            <div className="relative w-40 h-40 mb-8 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-white/10"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <path
                  className={percentage >= 80 ? "text-green-400" : percentage >= 50 ? "text-accent-blue" : "text-orange-400"}
                  strokeDasharray={`${percentage}, 100`}
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-4xl font-bold">{score}</span>
                <span className="text-xs text-text-muted">out of {quizData[selectedLang].length}</span>
              </div>
            </div>

            <p className="text-xl mb-8">
              {percentage >= 80 ? "Outstanding job! 🎉" : percentage >= 50 ? "Good effort! Keep practicing. 👍" : "Needs some review. You'll get it next time! 📚"}
            </p>

            <div className="flex gap-4">
              <button 
                onClick={() => startQuiz(selectedLang)}
                className="btn bg-white/5 border border-glass-border hover:bg-white/10 flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" /> Retake Quiz
              </button>
              <button 
                onClick={handleSaveAndReturn}
                disabled={savingScore}
                className="btn btn-primary flex items-center gap-2"
              >
                {savingScore ? 'Saving...' : 'Save & Return'}
              </button>
            </div>
          </div>
        ) : (
          /* Quiz Interface */
          <div className="glass-panel p-8 rounded-2xl">
            <div className="flex justify-between items-center mb-8">
              <span className="text-accent-blue font-bold tracking-wider text-sm uppercase">{selectedLang} Quiz</span>
              <span className="text-text-muted font-medium">Question {currentQuestion + 1} of {quizData[selectedLang].length}</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-white/5 rounded-full h-2 mb-8 overflow-hidden">
              <div 
                className="bg-accent-gradient h-full rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / quizData[selectedLang].length) * 100}%` }}
              ></div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-heading font-medium leading-relaxed">
                {quizData[selectedLang][currentQuestion].question}
              </h2>
            </div>

            <div className="space-y-4 mb-8">
              {quizData[selectedLang][currentQuestion].options.map((option, index) => {
                const isSelected = selectedOption === index;
                
                let buttonStyle = "bg-white/5 border border-glass-border hover:border-accent-blue/50 text-left";
                
                if (isSelected) {
                  buttonStyle = "bg-accent-blue/20 border-accent-blue/50 text-white";
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerClick(index)}
                    className={`w-full p-4 rounded-xl transition-all duration-200 flex justify-between items-center ${buttonStyle}`}
                  >
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end pt-6 border-t border-glass-border">
              <button
                onClick={handleNextQuestion}
                disabled={selectedOption === null}
                className={`btn flex items-center gap-2 ${selectedOption !== null ? 'btn-primary' : 'bg-white/5 text-text-muted cursor-not-allowed'}`}
              >
                {currentQuestion === quizData[selectedLang].length - 1 ? 'Finish Quiz' : 'Next Question'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;
