import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { BookOpen, Plus, Check } from 'lucide-react';

const Library = () => {
  const navigate = useNavigate();
  const { user, login } = useContext(AuthContext);
  const [addingBook, setAddingBook] = useState(null);
  const [books, setBooks] = useState([]);
  const [loadingBooks, setLoadingBooks] = useState(true);
  const [addedBooks, setAddedBooks] = useState(
    user?.purchasedBooks?.map(b => b.bookId) || []
  );

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const { data } = await axios.get('http://127.0.0.1:5161/api/books');
        setBooks(data);
      } catch (error) {
        console.error('Error fetching books', error);
      } finally {
        setLoadingBooks(false);
      }
    };
    fetchBooks();
  }, []);

  const handleAddBook = async (book) => {
    if (!user) {
      navigate('/auth');
      return;
    }

    setAddingBook(book.id);
    try {
      const config = {
        headers: { Authorization: `Bearer ${user.token}` }
      };
      const { data } = await axios.post(
        'http://127.0.0.1:5161/api/users/add-book',
        {
          bookId: book.id,
          title: book.title,
          author: book.author,
          image: book.image
        },
        config
      );

      // Update user context
      login({ ...user, purchasedBooks: data });
      setAddedBooks([...addedBooks, book.id]);
    } catch (error) {
      console.error('Failed to add book', error);
      alert(error.response?.data?.message || 'Failed to add book');
    } finally {
      setAddingBook(null);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 relative max-w-7xl mx-auto">
      {/* Background Blurs */}
      <div className="fixed top-20 left-10 w-72 h-72 bg-accent-purple/10 rounded-full mix-blend-screen filter blur-3xl opacity-50 z-0 pointer-events-none"></div>
      <div className="fixed bottom-20 right-10 w-96 h-96 bg-accent-blue/10 rounded-full mix-blend-screen filter blur-3xl opacity-50 z-0 pointer-events-none"></div>

      <div className="relative z-10 text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
          <span className="bg-clip-text text-transparent bg-accent-gradient">ILMS Digital Library</span>
        </h1>
        <p className="text-text-muted text-lg max-w-2xl mx-auto">
          Explore our collection of premium E-Books. Add them to your dashboard for unlimited access.
        </p>
      </div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loadingBooks ? (
          <div className="col-span-full flex justify-center py-12">
            <div className="w-12 h-12 border-4 border-accent-purple border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : books.length === 0 ? (
          <div className="col-span-full text-center text-text-muted">No books available yet.</div>
        ) : (
        books.map((book) => {
          const isAdded = addedBooks.includes(book._id || book.id);
          
          return (
            <div key={book._id || book.id} className="glass-panel p-6 rounded-2xl flex flex-col hover:border-accent-purple/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-glass-shadow">
              <div className="w-full h-64 rounded-xl overflow-hidden relative mb-6">
                <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <span className="text-xs font-bold bg-accent-purple/20 text-accent-purple px-3 py-1.5 rounded-full backdrop-blur-md border border-accent-purple/30">
                    {book.category}
                  </span>
                  <span className="font-bold text-lg text-white">
                    ${book.price}
                  </span>
                </div>
              </div>
              
              <div className="flex-1 flex flex-col">
                <h3 className="text-xl font-bold mb-2 line-clamp-2">{book.title}</h3>
                <p className="text-sm text-text-muted mb-4">{book.author} • {book.pages} pages</p>
                <p className="text-sm text-text-muted mb-6 flex-1 line-clamp-3">{book.description}</p>
                
                <button
                  onClick={() => navigate('/read/' + (book._id || book.id))}
                  className="w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all bg-accent-blue/20 text-accent-blue hover:bg-accent-blue hover:text-white border border-accent-blue/30 mt-3"
                >
                  <BookOpen className="w-5 h-5" /> Read Now
                </button>
                
                <button
                  onClick={() => handleAddBook(book)}
                  disabled={isAdded || addingBook === (book._id || book.id)}
                  className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                    isAdded 
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                      : 'bg-accent-purple/20 text-accent-purple hover:bg-accent-purple hover:text-white border border-accent-purple/30'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-5 h-5" /> Added to Dashboard
                    </>
                  ) : addingBook === (book._id || book.id) ? (
                    'Processing...'
                  ) : (
                    <>
                      <Plus className="w-5 h-5" /> Add to Dashboard
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })
        )}
      </div>
    </div>
  );
};

export default Library;
