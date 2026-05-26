import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import MockInterview from './pages/MockInterview'
import SkillBooster from './pages/SkillBooster'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import Quiz from './pages/Quiz'
import UniversalDashboard from './pages/UniversalDashboard'
import RankerBoard from './pages/RankerBoard'
import Library from './pages/Library'
import EbookReader from './pages/EbookReader'
import ForgotPassword from './pages/ForgotPassword'
import AboutUs from './pages/AboutUs'
import ContactUs from './pages/ContactUs'
import Pricing from './pages/Pricing'
import Enterprise from './pages/Enterprise'
import Documentation from './pages/Documentation'
import Blog from './pages/Blog'
import Community from './pages/Community'
import HelpCenter from './pages/HelpCenter'
import Careers from './pages/Careers'
import Partners from './pages/Partners'
import { AuthProvider } from './context/AuthContext'

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col bg-background-dark text-text-main font-sans">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/library" element={<Library />} />
          <Route path="/read/:bookId" element={<EbookReader />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route path="/interview" element={<MockInterview />} />
          <Route path="/skill-booster" element={<SkillBooster />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/enterprise" element={<Enterprise />} />
          <Route path="/docs" element={<Documentation />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/community" element={<Community />} />
          <Route path="/help" element={<HelpCenter />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/universal-dashboard" element={<UniversalDashboard />} />
          <Route path="/ranker" element={<RankerBoard />} />
        </Routes>
      </main>
        <Footer />
      </div>
    </AuthProvider>
  )
}

export default App
