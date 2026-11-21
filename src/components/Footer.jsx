import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-4 border-t border-border/80 bg-[#000103] relative">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div>
          <p className="text-sm font-dm-sans text-muted-foreground">
            © 2026 <span className="text-white font-medium">{personalInfo.name}</span>. All rights reserved.
          </p>
          <p className="text-xs font-mono text-muted-foreground/70 mt-1">
            Engineered with React, Tailwind CSS &amp; WebRTC Focus
          </p>
        </div>

        {/* Social Icons & Back To Top */}
        <div className="flex items-center gap-5">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted-foreground hover:text-primary transition-colors p-1"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted-foreground hover:text-primary transition-colors p-1"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            aria-label="Email"
            className="text-muted-foreground hover:text-primary transition-colors p-1"
          >
            <Mail className="w-4 h-4" />
          </a>

          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="ml-2 w-9 h-9 rounded-lg bg-white/5 hover:bg-primary text-muted-foreground hover:text-white border border-border/60 flex items-center justify-center transition-all cursor-pointer group"
          >
            <ArrowUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
