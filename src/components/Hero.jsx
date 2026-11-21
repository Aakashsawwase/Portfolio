import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Briefcase, Download, Github, Linkedin, Mail, ChevronDown } from 'lucide-react';

function FlipLetter({ char }) {
  if (char === ' ') {
    return <span className="inline-block w-3 sm:w-4">&nbsp;</span>;
  }
  return (
    <span className="flip-char-container group/char">
      <span className="flip-char-inner">
        <span className="flip-char-item text-white transition-colors duration-200 group-hover/char:text-primary">
          {char}
        </span>
        <span className="flip-char-item text-primary transition-colors duration-200">
          {char}
        </span>
      </span>
    </span>
  );
}

function FlipWord({ word }) {
  return (
    <span className="inline-flex flex-nowrap">
      {word.split('').map((char, index) => (
        <FlipLetter key={index} char={char} />
      ))}
    </span>
  );
}

export default function Hero() {
  const line1 = 'AAKASH SAWWASE';
  const line2 = 'FULL STACK DEVELOPER';

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center cyber-grid overflow-hidden pt-20 pb-16 px-4"
    >
      {/* Background Gradients and Glowing Orbs matching reference site */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/20 via-background to-red-950/30"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(220,38,38,0.12),transparent_55%)]"></div>
        
        {/* Animated glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-80 sm:w-96 h-80 sm:h-96 bg-red-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 sm:w-80 h-72 sm:h-80 bg-orange-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-600/5 rounded-full blur-[120px] pointer-events-none"></div>
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Interactive Flip Titles */}
        <div className="mb-6 flex flex-col items-center gap-1 sm:gap-2">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold font-space-grotesk tracking-tight select-none">
            {line1.split(' ').map((w, idx) => (
              <React.Fragment key={idx}>
                <FlipWord word={w} />
                {idx < line1.split(' ').length - 1 && <span className="inline-block w-3 sm:w-4" />}
              </React.Fragment>
            ))}
          </h1>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-space-grotesk tracking-tight text-white/95 select-none">
            {line2.split(' ').map((w, idx) => (
              <React.Fragment key={idx}>
                <FlipWord word={w} />
                {idx < line2.split(' ').length - 1 && <span className="inline-block w-2 sm:w-3" />}
              </React.Fragment>
            ))}
          </h2>
        </div>

        {/* Tagline Paragraph matching reference tone */}
        <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-dm-sans max-w-2xl mx-auto mb-10 leading-relaxed px-2">
          Transforming ideas into powerful web applications with cutting-edge technologies.
          Passionate about creating seamless user experiences and robust backend solutions.
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 text-sm font-medium transition-all shadow-xs h-11 rounded-md px-7 bg-primary hover:bg-primary-dark text-white animate-pulse-glow font-dm-sans cursor-pointer group"
          >
            <Briefcase className="w-4 h-4 transition-transform group-hover:scale-110" />
            <span>Hire Me</span>
          </a>

          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Aakash_Sawwase_Resume.pdf"
            className="inline-flex items-center justify-center gap-2 text-sm font-medium transition-all border border-primary/50 hover:border-primary text-primary hover:bg-primary/10 h-11 rounded-md px-7 font-dm-sans cursor-pointer group bg-transparent"
          >
            <Download className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
            <span>Resume</span>
          </a>
        </div>

        {/* Social Icons Bar */}
        <div className="flex items-center justify-center gap-6 mb-16 text-muted-foreground">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="p-2 rounded-full hover:text-primary hover:scale-110 transition-all duration-200"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="p-2 rounded-full hover:text-primary hover:scale-110 transition-all duration-200"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            aria-label="Email Me"
            className="p-2 rounded-full hover:text-primary hover:scale-110 transition-all duration-200"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>

        {/* Animated Mouse Scroll Indicator */}
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors cursor-pointer group pt-4"
          aria-label="Scroll to About section"
        >
          <div className="w-6 h-10 rounded-full border-2 border-primary/60 flex items-start justify-center p-1.5 group-hover:border-primary transition-colors shadow-[0_0_10px_rgba(255,45,57,0.3)]">
            <div className="w-1.5 h-2.5 rounded-full bg-primary animate-bounce"></div>
          </div>
          <span className="text-[11px] uppercase tracking-widest font-mono text-muted-foreground/80 group-hover:text-primary transition-colors">
            Scroll
          </span>
        </a>
      </div>
    </section>
  );
}
