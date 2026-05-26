import { useState, useEffect, useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const element = document.querySelector(location.hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItemClass = (path) => {
    const isActive = location.pathname === path || (path === '/#features' && location.hash === '#features');
    return `font-medium relative group transition-colors ${isActive ? 'text-text-main' : 'text-text-muted hover:text-text-main'}`;
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-glass-bg backdrop-blur-2xl border-b border-glass-border shadow-glass-shadow py-3' : 'py-4'}`}>
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
        <Link to="/" className="font-heading text-2xl font-extrabold tracking-tight flex items-center gap-2">
          <span className="w-3 h-3 bg-accent-gradient rounded-full shadow-[0_0_10px_#00E5FF] inline-block"></span>
          ILMS
        </Link>
        
        <nav className="hidden md:flex gap-10">
          <Link to="/" className={navItemClass('/')}>
            Home
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-gradient transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link to="/#features" className={navItemClass('/#features')}>
            Features
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-gradient transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link to="/courses" className={navItemClass('/courses')}>
            Courses
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-gradient transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link to="/library" className={navItemClass('/library')}>
            Library
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-gradient transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link to="/interview" className={navItemClass('/interview')}>
            Mock Interview
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-gradient transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link to="/skill-booster" className={navItemClass('/skill-booster')}>
            Skill Booster
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-gradient transition-all duration-200 group-hover:w-full"></span>
          </Link>
          {user && (user.role === 'teacher' || user.role === 'admin') && (
            <Link to="/universal-dashboard" className={navItemClass('/universal-dashboard')}>
              Leaderboard
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-gradient transition-all duration-200 group-hover:w-full"></span>
            </Link>
          )}
        </nav>

        <div className="flex gap-4 items-center">
          {user ? (
            <>
              <Link to="/dashboard" className="hidden md:inline-block btn btn-outline border-accent-blue text-accent-blue hover:bg-accent-blue/10">
                Dashboard
              </Link>
              <button onClick={handleLogout} className="btn btn-primary bg-red-500/20 text-red-400 border-red-500/50 hover:bg-red-500/40">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/auth" className="hidden md:inline-block btn btn-outline">Log In</Link>
              <Link to="/auth?mode=signup" className="btn btn-primary">Get Started</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
