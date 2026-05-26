import { useState, useEffect } from 'react';

import { Link } from 'react-router-dom';
import InterviewReport from '../components/InterviewReport';
import axios from 'axios';
import { PlayCircle, Mic } from 'lucide-react';

const SECONDS_PER_QUESTION = 240; // 4 minutes

const MockInterview = () => {
  const [sessionState, setSessionState] = useState('welcome');
  const [sessionQuestions, setSessionQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timesSpent, setTimesSpent] = useState([]);
  const [timeLeft, setTimeLeft] = useState(SECONDS_PER_QUESTION);
  const [loading, setLoading] = useState(true);
  const [transcript, setTranscript] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [feedback, setFeedback] = useState(null);

  // Fetch questions from database
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const { data } = await axios.get('http://127.0.0.1:5161/api/questions');
        // Randomize questions
        const shuffled = data.sort(() => 0.5 - Math.random());
        // Select up to 10 questions for a session
        const selectedQuestions = shuffled.slice(0, Math.min(10, shuffled.length));
        
        setSessionQuestions(selectedQuestions);
        setAnswers(Array(selectedQuestions.length).fill(''));
        setTimesSpent(Array(selectedQuestions.length).fill(0));
      } catch (error) {
        console.error('Failed to fetch questions:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, []);

  // Timer Effect
  useEffect(() => {
    let timer;
    if (sessionState === 'interviewing' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && sessionState === 'interviewing') {
      handleNextQuestion();
    }
    return () => clearInterval(timer);
  }, [sessionState, timeLeft]);

  // Speech Recognition Setup
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = SpeechRecognition ? new SpeechRecognition() : null;

  const toggleListening = () => {
    if (!recognition) return;
    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.onresult = (event) => {
        const currentTranscript = Array.from(event.results)
          .map(result => result[0].transcript)
          .join('');
        const newAnswers = [...answers];
        newAnswers[currentIndex] = currentTranscript;
        setAnswers(newAnswers);
      };
      recognition.start();
      setIsListening(true);
    }
  };

  const handleStartInterview = () => {
    if (sessionQuestions.length === 0) {
      alert("No questions available in the database yet.");
      return;
    }
    setSessionState('interviewing');
    setTranscript('');
    setFeedback(null);
  };

  const handleNextQuestion = () => {
    const newTimesSpent = [...timesSpent];
    newTimesSpent[currentIndex] = SECONDS_PER_QUESTION - timeLeft;
    setTimesSpent(newTimesSpent);

    if (currentIndex < sessionQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setTimeLeft(SECONDS_PER_QUESTION);
      setTranscript('');
      setFeedback(null);
    } else {
      setSessionState('completed');
    }
  };

  if (loading) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-accent-purple border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 min-h-screen">
      {sessionState === 'welcome' && (
        <div className="max-w-2xl mx-auto px-8 text-center glass-panel p-12">
          <h1 className="text-4xl font-heading mb-6">Technical Mock Interview</h1>
          <p className="text-xl text-text-muted mb-8">
            You will be presented with {sessionQuestions.length} standard interview questions.
            You have exactly 4 minutes to type your answer for each question. 
            Once the timer runs out, you will automatically be moved to the next question.
          </p>
          <button onClick={handleStartInterview} className="btn btn-primary text-lg px-12 py-4 flex items-center gap-2 mx-auto">
            <PlayCircle className="w-6 h-6" /> Start Interview
          </button>
        </div>
      )}

      {sessionState === 'interviewing' && sessionQuestions[currentIndex] && (
        <div className="max-w-4xl mx-auto px-8">
          
          {/* Header/Timer */}
          <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-8 gap-4">
            <div>
              <div className="text-sm text-text-muted mb-1 font-semibold uppercase tracking-wider">
                Question {currentIndex + 1} of {sessionQuestions.length}
              </div>
              <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden mt-2 md:w-64">
                <div 
                  className="h-full bg-accent-primary transition-all duration-300" 
                  style={{ width: `${((currentIndex + 1) / sessionQuestions.length) * 100}%` }}
                ></div>
              </div>
            </div>
            
            <div className={`glass-panel px-6 py-3 border flex items-center gap-3 transition-colors ${timeLeft <= 30 ? 'border-red-500/50 bg-red-500/10' : 'border-accent-secondary/30'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={timeLeft <= 30 ? 'text-red-400' : 'text-accent-secondary'}>
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <span className={`font-mono text-2xl font-bold tracking-wider ${timeLeft <= 30 ? 'text-red-400' : 'text-white'}`}>
                {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Question Panel */}
          <div className="glass-panel p-8 md:p-10 mb-8 border border-white/10 shadow-[0_0_50px_rgba(0,229,255,0.05)]">
            <h2 className="text-2xl md:text-3xl font-heading mb-8 leading-relaxed text-white">
              {sessionQuestions[currentIndex].question}
            </h2>
            
            <div className="relative">
              <textarea
                value={answers[currentIndex]}
                onChange={(e) => {
                  const newAnswers = [...answers];
                  newAnswers[currentIndex] = e.target.value;
                  setAnswers(newAnswers);
                }}
                placeholder="Type your answer here..."
                className="w-full h-64 bg-black/40 border border-white/10 rounded-xl p-6 text-lg text-text-main placeholder:text-text-muted/50 focus:outline-none focus:border-accent-secondary focus:ring-1 focus:ring-accent-secondary transition-all resize-none"
                spellCheck="false"
              ></textarea>
              <button 
                onClick={toggleListening}
                className={`absolute bottom-6 right-6 p-4 rounded-full transition-all ${isListening ? 'bg-red-500 text-white animate-pulse shadow-[0_0_20px_rgba(239,68,68,0.5)]' : 'bg-white/10 text-white hover:bg-white/20'}`}
                title={isListening ? "Stop Recording" : "Start Voice Input"}
              >
                <Mic className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex justify-between items-center">
            {feedback ? (
              <div className={`p-4 rounded-xl border ${feedback.includes('excellent') ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-accent-blue/10 border-accent-blue/30 text-accent-blue'} max-w-xl`}>
                <p className="text-sm font-bold mb-1">AI Feedback:</p>
                <p>{feedback}</p>
              </div>
            ) : (
              <div></div>
            )}
            <button 
              onClick={handleNextQuestion}
              className="btn btn-primary px-10 py-3 flex items-center gap-2"
            >
              {currentIndex === sessionQuestions.length - 1 ? 'Submit Interview' : 'Next Question'}
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        </div>
      )}

      {sessionState === 'completed' && (
        <InterviewReport questions={sessionQuestions} answers={answers} timesSpent={timesSpent} />
      )}
    </div>
  );
};

export default MockInterview;
