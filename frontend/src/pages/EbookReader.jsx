import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import axios from 'axios';
import { ChevronLeft, ChevronRight, Menu, X, BookOpen } from 'lucide-react';

const EbookReader = () => {
  const { bookId } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const loadBook = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`http://127.0.0.1:5161/api/books/${bookId}`);
        setBook(data);
        setCurrentChapterIndex(0);
      } catch (error) {
        console.error("Failed to load book:", error);
      } finally {
        setLoading(false);
      }
    };

    if (bookId) {
      loadBook();
    }
  }, [bookId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-accent-purple border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl font-bold text-red-400 mb-4">Book Not Found</h1>
        <p className="text-text-muted mb-8">The requested E-Book could not be found in the system.</p>
        <button onClick={() => navigate('/library')} className="btn btn-primary">
          Return to Library
        </button>
      </div>
    );
  }

  const currentChapter = book.chapters[currentChapterIndex];

  return (
    <div className="min-h-screen flex bg-background-dark pt-20">
      {/* Sidebar / Table of Contents */}
      <div className={`fixed lg:static top-20 left-0 h-[calc(100vh-5rem)] bg-glass-bg backdrop-blur-md border-r border-glass-border shadow-glass-shadow transition-all duration-300 z-40 ${sidebarOpen ? 'w-72 translate-x-0' : 'w-0 -translate-x-full lg:translate-x-0 lg:w-72'}`}>
        <div className="h-full overflow-y-auto p-6 scrollbar-hide">
          <div className="flex items-center gap-3 mb-8">
            <BookOpen className="w-6 h-6 text-accent-purple" />
            <h2 className="font-bold text-lg leading-tight truncate" title={book.title}>{book.title}</h2>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-4">Table of Contents</h3>
            {book.chapters.map((chapter, index) => (
              <button
                key={chapter.id}
                onClick={() => {
                  setCurrentChapterIndex(index);
                  if (window.innerWidth < 1024) setSidebarOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-xl transition-all text-sm font-medium ${
                  currentChapterIndex === index 
                    ? 'bg-accent-purple/20 text-accent-purple border border-accent-purple/30' 
                    : 'text-text-muted hover:bg-white/5 hover:text-white'
                }`}
              >
                {chapter.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative h-[calc(100vh-5rem)]">
        {/* Top bar for mobile menu toggle & Back button */}
        <div className="flex items-center justify-between p-4 border-b border-glass-border bg-glass-bg/50 backdrop-blur-md sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate(-1)} 
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-text-muted hover:text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)} 
              className="lg:hidden p-2 rounded-lg bg-white/5 hover:bg-white/10 text-text-muted hover:text-white transition-colors"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
          <div className="text-sm font-bold text-text-muted">
            Chapter {currentChapterIndex + 1} of {book.chapters.length}
          </div>
        </div>

        {/* Reader Body */}
        <div className="flex-1 overflow-y-auto p-6 md:p-12 scrollbar-hide">
          <div className="max-w-3xl mx-auto prose prose-invert prose-p:text-text-muted prose-headings:text-white prose-a:text-accent-blue hover:prose-a:text-accent-purple prose-code:text-accent-purple prose-pre:bg-black/50 prose-pre:border prose-pre:border-glass-border">
            <ReactMarkdown>
              {currentChapter.content}
            </ReactMarkdown>
          </div>

          {/* Pagination */}
          <div className="max-w-3xl mx-auto mt-16 pt-8 border-t border-glass-border flex justify-between gap-4 pb-12">
            <button
              onClick={() => setCurrentChapterIndex(prev => Math.max(0, prev - 1))}
              disabled={currentChapterIndex === 0}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
                currentChapterIndex === 0 
                  ? 'opacity-50 cursor-not-allowed bg-white/5 text-text-muted' 
                  : 'bg-white/5 hover:bg-white/10 text-white'
              }`}
            >
              <ChevronLeft className="w-5 h-5" /> Previous
            </button>
            <button
              onClick={() => setCurrentChapterIndex(prev => Math.min(book.chapters.length - 1, prev + 1))}
              disabled={currentChapterIndex === book.chapters.length - 1}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
                currentChapterIndex === book.chapters.length - 1 
                  ? 'opacity-50 cursor-not-allowed bg-white/5 text-text-muted' 
                  : 'bg-accent-purple text-white hover:bg-accent-purple/90 shadow-[0_0_20px_rgba(180,68,255,0.4)]'
              }`}
            >
              Next <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default EbookReader;
