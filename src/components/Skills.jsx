import React from 'react';
import { technicalSkills, toolsAndPlatforms } from '../data/portfolioData';

// Custom SVG Icons for Tech Stack
const TechIcon = ({ type }) => {
  switch (type) {
    case 'react':
      return (
        <svg className="w-10 h-10 text-[#61DAFB]" viewBox="0 0 115.3 100" fill="currentColor">
          <path d="M57.65 65.2c8.4 0 15.2-6.8 15.2-15.2s-6.8-15.2-15.2-15.2c-8.4 0-15.2 6.8-15.2 15.2s6.8 15.2 15.2 15.2z" />
          <path d="M57.65 0C25.8 0 0 22.4 0 50s25.8 50 57.65 50c31.85 0 57.65-22.4 57.65-50S89.5 0 57.65 0zm0 92.3c-27.6 0-50-18.9-50-42.3S30.05 7.7 57.65 7.7s50 18.9 50 42.3-22.4 42.3-50 42.3z" opacity=".2" />
          <ellipse cx="57.65" cy="50" rx="55" ry="21" fill="none" stroke="currentColor" strokeWidth="4.5" transform="rotate(30 57.65 50)" />
          <ellipse cx="57.65" cy="50" rx="55" ry="21" fill="none" stroke="currentColor" strokeWidth="4.5" transform="rotate(90 57.65 50)" />
          <ellipse cx="57.65" cy="50" rx="55" ry="21" fill="none" stroke="currentColor" strokeWidth="4.5" transform="rotate(150 57.65 50)" />
        </svg>
      );
    case 'javascript':
      return (
        <div className="w-10 h-10 bg-[#F7DF1E] text-black font-bold flex items-end justify-end p-1 rounded-md text-xs font-mono shadow-sm">
          JS
        </div>
      );
    case 'nodejs':
      return (
        <svg className="w-10 h-10 text-[#5FA04E]" viewBox="0 0 32 32" fill="currentColor">
          <path d="M16 2.5L3 10v15l13 7.5 13-7.5V10L16 2.5zm0 3.2l10.2 5.9-4.2 2.4-6-3.5v-4.8zm-1.8 1.1v4.7L8.2 15 4 12.6l10.2-5.8zm-10.2 8l4.2 2.4v4.9l-4.2-2.4V14.8zm6 5.8l4.2 2.4v4.8l-4.2-2.4v-4.8zm7.8 7.2v-4.8l4.2-2.4v4.8l-4.2 2.4zm6-5.8l-4.2-2.4v-4.9l4.2 2.4v4.9z" />
        </svg>
      );
    case 'express':
      return (
        <div className="w-10 h-10 rounded-md bg-white/10 flex items-center justify-center font-bold text-sm tracking-wider text-white border border-white/20">
          ex
        </div>
      );
    case 'mongodb':
      return (
        <svg className="w-10 h-10 text-[#47A248]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C12 2 7 7.5 7 14c0 3.3 2.2 6.5 5 7.8 2.8-1.3 5-4.5 5-7.8 0-6.5-5-12-5-12zm.2 18.2c-.1.1-.3.1-.4 0-1.8-1.2-3.3-3.6-3.3-6.2 0-3.9 2.5-7.9 3.5-9.6 1 1.7 3.5 5.7 3.5 9.6 0 2.6-1.5 5-3.3 6.2z" />
        </svg>
      );
    case 'fastapi':
      return (
        <div className="w-10 h-10 rounded-full bg-[#009688] text-white flex items-center justify-center font-bold text-xs shadow-md">
          ⚡API
        </div>
      );
    case 'html5':
      return (
        <svg className="w-10 h-10 text-[#E34F26]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M1.5 0h21l-1.9 21.5L12 24l-8.6-2.5L1.5 0zm17.5 4.5H5l.4 4.5h12.8l-.5 5.5-5.7 1.6-5.7-1.6-.3-3.5H3.2l.6 6 8.2 2.3 8.2-2.3 1-12.5z" />
        </svg>
      );
    case 'css3':
      return (
        <svg className="w-10 h-10 text-[#1572B6]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M1.5 0h21l-1.9 21.5L12 24l-8.6-2.5L1.5 0zm17.5 4.5H5l.4 4.5h12.8l-.5 5.5-5.7 1.6-5.7-1.6-.3-3.5H3.2l.6 6 8.2 2.3 8.2-2.3 1-12.5z" />
        </svg>
      );
    case 'bootstrap':
      return (
        <div className="w-10 h-10 bg-[#7952B3] text-white font-extrabold flex items-center justify-center rounded-lg text-lg shadow-md">
          B
        </div>
      );
    case 'mysql':
      return (
        <div className="w-10 h-10 rounded-md bg-[#00758F]/20 border border-[#00758F] text-[#00758F] font-bold flex items-center justify-center text-xs">
          SQL
        </div>
      );
    case 'git':
      return (
        <svg className="w-10 h-10 text-[#F05032]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M21.6 10.9L13.1 2.4a1.8 1.8 0 00-2.5 0L8.2 4.8l3.1 3.1a2.1 2.1 0 012.7 2.7l3 3a2.1 2.1 0 11-1.3 1.2l-2.8-2.8v5.1a2.1 2.1 0 11-1.8 0v-5.2a2.1 2.1 0 01-1.2-1.3L6.8 7.5 2.4 11.9a1.8 1.8 0 000 2.5l8.5 8.5c.7.7 1.8.7 2.5 0l8.2-8.2a1.8 1.8 0 000-2.5z" />
        </svg>
      );
    case 'github':
      return (
        <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case 'vscode':
      return (
        <div className="w-10 h-10 bg-[#007ACC]/20 border border-[#007ACC] text-[#007ACC] font-mono font-bold flex items-center justify-center rounded-lg text-sm">
          VS
        </div>
      );
    case 'api':
      return (
        <div className="w-10 h-10 rounded-lg bg-orange-500/20 border border-orange-500/60 text-orange-400 font-bold flex items-center justify-center text-xs">
          REST
        </div>
      );
    case 'firebase':
    case 'firebasedb':
      return (
        <svg className="w-10 h-10 text-[#FFCA28]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M4.5 17.8L6.4 5.9c.1-.4.5-.6.9-.4l2.5 4.6-9.8 7.7zm14.7-.2L16.4 2.3c-.2-.4-.7-.5-1-.2l-5.6 10.6 9.4 5.1zm-8.3-4.1l-2.6-5c-.2-.4-.7-.4-.9 0L3.8 17.5l7.1-4zm-8.4 6.2l7.8 4.4c.5.3 1.1.3 1.6 0l7.8-4.4-8.6-16.1L2.5 19.7z" />
        </svg>
      );
    case 'cpu':
      return (
        <div className="w-10 h-10 rounded-lg bg-red-600/20 border border-red-500 text-red-400 font-bold flex items-center justify-center text-xs">
          ESP32
        </div>
      );
    default:
      return (
        <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-primary font-bold text-xs border border-primary/30">
          DEV
        </div>
      );
  }
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 bg-muted/20 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-space-grotesk gradient-text mb-4">
            Skills &amp; Tools
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground font-dm-sans">
            Technologies I work with
          </p>
        </div>

        <div className="space-y-16">
          {/* 1. Technical Skills */}
          <div>
            <h3 className="text-2xl font-bold font-space-grotesk mb-8 text-center text-white flex items-center justify-center gap-3">
              <span className="w-8 h-px bg-primary/60"></span>
              <span>Technical Skills</span>
              <span className="w-8 h-px bg-primary/60"></span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
              {technicalSkills.map(skill => (
                <div
                  key={skill.name}
                  className="bg-card text-card-foreground flex flex-col items-center justify-center gap-3 rounded-xl border border-primary/20 py-6 px-4 shadow-sm glassmorphism hover:border-primary/60 hover:-translate-y-1.5 hover:shadow-[0_0_25px_rgba(255,45,57,0.3)] transition-all duration-300 group cursor-default"
                >
                  <div className="transition-transform duration-300 group-hover:scale-110">
                    <TechIcon type={skill.icon} />
                  </div>
                  <span className="font-space-grotesk font-semibold text-sm text-foreground/90 group-hover:text-primary transition-colors text-center">
                    {skill.name}
                  </span>
                  <span className="text-[10px] text-muted-foreground font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/5 border border-white/5">
                    {skill.category}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Tools & Platforms */}
          <div>
            <h3 className="text-2xl font-bold font-space-grotesk mb-8 text-center text-white flex items-center justify-center gap-3">
              <span className="w-8 h-px bg-secondary/60"></span>
              <span>Tools &amp; Platforms</span>
              <span className="w-8 h-px bg-secondary/60"></span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
              {toolsAndPlatforms.map(tool => (
                <div
                  key={tool.name}
                  className="bg-card text-card-foreground flex flex-col items-center justify-center gap-3 rounded-xl border border-primary/20 py-6 px-4 shadow-sm glassmorphism hover:border-secondary/60 hover:-translate-y-1.5 hover:shadow-[0_0_25px_rgba(247,146,0,0.25)] transition-all duration-300 group cursor-default"
                >
                  <div className="transition-transform duration-300 group-hover:scale-110">
                    <TechIcon type={tool.icon} />
                  </div>
                  <span className="font-space-grotesk font-semibold text-sm text-foreground/90 group-hover:text-secondary transition-colors text-center">
                    {tool.name}
                  </span>
                  <span className="text-[10px] text-muted-foreground font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/5 border border-white/5">
                    {tool.category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
