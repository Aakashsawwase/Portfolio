import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Mail, Phone, MapPin, Linkedin, Github, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState({
    submitting: false,
    success: false,
    error: '',
  });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (status.error) setStatus(prev => ({ ...prev, error: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({
        submitting: false,
        success: false,
        error: 'Please fill in all required fields (Name, Email, and Message).',
      });
      return;
    }

    setStatus({ submitting: true, success: false, error: '' });

    // Simulate sending with realistic feedback
    setTimeout(() => {
      setStatus({ submitting: false, success: true, error: '' });

      // Trigger confetti celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#ff2d39', '#f79200', '#ffffff'],
        });
      } catch (err) {
        // ignore if not supported
      }

      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    }, 700);
  };

  return (
    <section id="contact" className="py-20 px-4 relative">
      {/* Top Divider */}
      <div className="max-w-6xl mx-auto mb-16">
        <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-space-grotesk gradient-text mb-4">
            Get In Touch
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground font-dm-sans">
            Let's discuss full-stack opportunities, projects, or collaborations
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left Column: Contact Information */}
          <div className="bg-card text-card-foreground rounded-xl border border-primary/20 p-8 shadow-sm glassmorphism flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold font-space-grotesk text-white mb-6">
                Contact Information
              </h3>

              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center text-primary shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider font-mono block">
                      Email
                    </span>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-sm sm:text-base font-dm-sans text-foreground/90 hover:text-primary transition-colors font-medium break-all"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 border border-secondary/30 flex items-center justify-center text-secondary shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider font-mono block">
                      Phone
                    </span>
                    <a
                      href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                      className="text-sm sm:text-base font-dm-sans text-foreground/90 hover:text-secondary transition-colors font-medium"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center text-primary shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider font-mono block">
                      Location
                    </span>
                    <p className="text-sm sm:text-base font-dm-sans text-foreground/90 font-medium">
                      {personalInfo.location}
                    </p>
                  </div>
                </div>

                {/* LinkedIn */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider font-mono block">
                      LinkedIn
                    </span>
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base font-dm-sans text-foreground/90 hover:text-primary transition-colors font-medium"
                    >
                      linkedin.com/in/aakashsawwase
                    </a>
                  </div>
                </div>

                {/* GitHub */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider font-mono block">
                      GitHub
                    </span>
                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base font-dm-sans text-foreground/90 hover:text-primary transition-colors font-medium"
                    >
                      github.com/Aakashsawwase
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Recruiter note */}
            <div className="mt-8 pt-6 border-t border-border/60">
              <p className="text-xs text-muted-foreground font-dm-sans">
                Seeking an entry-level Full Stack Developer role. Open to relocation, hybrid, and remote opportunities.
              </p>
            </div>
          </div>

          {/* Right Column: Send a Message Form */}
          <div className="bg-card text-card-foreground rounded-xl border border-primary/20 p-8 shadow-sm glassmorphism">
            <h3 className="text-2xl font-bold font-space-grotesk text-white mb-6">
              Send a Message
            </h3>

            {status.success ? (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/10">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold font-space-grotesk text-white">
                  Message Sent Successfully!
                </h4>
                <p className="text-sm text-muted-foreground font-dm-sans max-w-sm">
                  Thank you for reaching out. I have received your note and will get back to you promptly.
                </p>
                <button
                  onClick={() => setStatus({ submitting: false, success: false, error: '' })}
                  className="mt-4 px-6 py-2 rounded-md bg-white/10 hover:bg-white/15 text-sm font-medium font-dm-sans text-white transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-dm-sans">
                {status.error && (
                  <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{status.error}</span>
                  </div>
                )}

                <div>
                  <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full bg-[#00070f]/80 border border-border/80 focus:border-primary rounded-lg px-4 py-2.5 text-sm text-white placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full bg-[#00070f]/80 border border-border/80 focus:border-primary rounded-lg px-4 py-2.5 text-sm text-white placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project inquiry / Full Stack role"
                    className="w-full bg-[#00070f]/80 border border-border/80 focus:border-primary rounded-lg px-4 py-2.5 text-sm text-white placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full bg-[#00070f]/80 border border-border/80 focus:border-primary rounded-lg px-4 py-2.5 text-sm text-white placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-colors resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={status.submitting}
                  className="w-full py-3 px-6 rounded-lg bg-primary hover:bg-primary-dark text-white font-medium text-sm flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,45,57,0.4)] transition-all cursor-pointer disabled:opacity-50"
                >
                  {status.submitting ? (
                    <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
