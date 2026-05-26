import { Link } from 'react-router-dom';
import { Phone, Mail, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-bg-card border-t border-glass-border pt-20 pb-8 mt-16">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-16 mb-16">
          <div className="lg:col-span-2 max-w-[300px]">
            <a href="#" className="font-heading text-2xl font-extrabold flex items-center gap-2 mb-6 text-text-main">
              <span className="w-3 h-3 bg-accent-gradient rounded-full shadow-[0_0_10px_#00E5FF] inline-block"></span>
              ILMS
            </a>
            <p className="text-text-muted mb-8 leading-relaxed">
              Empowering the next generation of learners with artificial intelligence and personalized pathways.
            </p>
            <div className="flex gap-4">
              <a href="tel:+919720271675" title="Call Us" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-text-muted transition-all duration-200 hover:bg-green-400 hover:text-white hover:-translate-y-1">
                <Phone className="w-5 h-5" />
              </a>
              <a href="mailto:hello@ilms.academy" title="Email Us" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-text-muted transition-all duration-200 hover:bg-accent-blue hover:text-white hover:-translate-y-1">
                <Mail className="w-5 h-5" />
              </a>
              <a href="https://wa.me/919720271675" target="_blank" rel="noreferrer" title="WhatsApp Us" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-text-muted transition-all duration-200 hover:bg-[#25D366] hover:text-white hover:-translate-y-1">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6 text-text-main font-heading">Product</h4>
            <ul className="flex flex-col gap-4">
              <li><Link to="/#features" className="text-text-muted hover:text-accent-secondary transition-colors">Features</Link></li>
              <li><Link to="/courses" className="text-text-muted hover:text-accent-secondary transition-colors">Courses</Link></li>
              <li><Link to="/pricing" className="text-text-muted hover:text-accent-secondary transition-colors">Pricing</Link></li>
              <li><Link to="/enterprise" className="text-text-muted hover:text-accent-secondary transition-colors">Enterprise</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6 text-text-main font-heading">Resources</h4>
            <ul className="flex flex-col gap-4">
              <li><Link to="/docs" className="text-text-muted hover:text-accent-secondary transition-colors">Documentation</Link></li>
              <li><Link to="/blog" className="text-text-muted hover:text-accent-secondary transition-colors">Blog</Link></li>
              <li><Link to="/community" className="text-text-muted hover:text-accent-secondary transition-colors">Community</Link></li>
              <li><Link to="/help" className="text-text-muted hover:text-accent-secondary transition-colors">Help Center</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6 text-text-main font-heading">Company</h4>
            <ul className="flex flex-col gap-4">
              <li><Link to="/about" className="text-text-muted hover:text-accent-secondary transition-colors">About Us</Link></li>
              <li><Link to="/careers" className="text-text-muted hover:text-accent-secondary transition-colors">Careers</Link></li>
              <li><Link to="/partners" className="text-text-muted hover:text-accent-secondary transition-colors">Partners</Link></li>
              <li><Link to="/contact" className="text-text-muted hover:text-accent-secondary transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-text-muted text-sm">
          <p>&copy; {new Date().getFullYear()} ILMS. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-accent-secondary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent-secondary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
