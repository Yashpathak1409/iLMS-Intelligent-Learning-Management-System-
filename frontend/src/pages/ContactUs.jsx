import { useState } from 'react';
import { Mail, MessageCircle, Phone, Send, Loader, CheckCircle } from 'lucide-react';

const ContactUs = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 relative overflow-hidden">
      {/* Background Blurs */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-accent-blue/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent-purple/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob animation-delay-2000 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-heading font-extrabold mb-6">Get in Touch</h1>
          <p className="text-xl text-text-muted">
            Have questions about ILMS? Want to discuss a partnership? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="glass-panel p-8 rounded-2xl border border-glass-border flex items-start gap-4 hover:border-accent-blue/30 transition-colors">
              <div className="w-12 h-12 rounded-full bg-accent-blue/10 flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6 text-accent-blue" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Email Us</h3>
                <p className="text-text-muted text-sm mb-2">Our friendly team is here to help.</p>
                <a href="mailto:hello@ilms.academy" className="text-accent-blue font-semibold hover:underline">hello@ilms.academy</a>
              </div>
            </div>

            <div className="glass-panel p-8 rounded-2xl border border-glass-border flex items-start gap-4 hover:border-[#25D366]/30 transition-colors">
              <div className="w-12 h-12 rounded-full bg-[#25D366]/10 flex items-center justify-center shrink-0">
                <MessageCircle className="w-6 h-6 text-[#25D366]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">WhatsApp</h3>
                <p className="text-text-muted text-sm mb-2">Message us directly on WhatsApp.</p>
                <a href="https://wa.me/919720271675" target="_blank" rel="noreferrer" className="text-[#25D366] font-semibold hover:underline">+91 9720271675</a>
              </div>
            </div>

            <div className="glass-panel p-8 rounded-2xl border border-glass-border flex items-start gap-4 hover:border-green-400/30 transition-colors">
              <div className="w-12 h-12 rounded-full bg-green-400/10 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Call Us</h3>
                <p className="text-text-muted text-sm mb-2">Mon-Fri from 8am to 5pm.</p>
                <a href="tel:+919720271675" className="text-green-400 font-semibold hover:underline">+91 9720271675</a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="glass-panel p-8 md:p-10 rounded-3xl border border-glass-border">
              <h2 className="text-2xl font-bold mb-6 font-heading text-white">Send us a message</h2>
              
              {success ? (
                <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-8 text-center animate-fade-in">
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-text-muted">Thanks for reaching out. We've received your message and will get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-semibold text-text-muted">Full Name</label>
                      <input 
                        type="text" 
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-text-muted/50 focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-semibold text-text-muted">Email Address</label>
                      <input 
                        type="email" 
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-text-muted/50 focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-semibold text-text-muted">Subject</label>
                    <input 
                      type="text" 
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-text-muted/50 focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-semibold text-text-muted">Message</label>
                    <textarea 
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-text-muted/50 focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all resize-none"
                      placeholder="Tell us more about your inquiry..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={loading}
                    className="btn btn-primary w-full py-4 flex items-center justify-center gap-2 group"
                  >
                    {loading ? (
                      <Loader className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactUs;
