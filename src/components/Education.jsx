import React from 'react';
import { educationData } from '../data/portfolioData';
import { GraduationCap, Calendar, MapPin, BookOpen, Award } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="py-20 px-4 relative">
      {/* Top Divider */}
      <div className="max-w-6xl mx-auto mb-16">
        <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-space-grotesk gradient-text mb-4">
            Education
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground font-dm-sans">
            Academic foundation &amp; core computer science coursework
          </p>
        </div>

        {/* Timeline Structure matching reference */}
        <div className="relative pl-4 sm:pl-0">
          {/* Vertical Gradient Timeline Line */}
          <div className="absolute left-6 sm:left-6 top-4 bottom-4 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary hidden sm:block"></div>

          <div className="space-y-12">
            {educationData.map((edu, index) => (
              <div key={index} className="relative flex flex-col sm:flex-row items-start group">
                {/* Node Icon */}
                <div className="relative z-10 hidden sm:flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/25 mr-6 shrink-0 transition-transform duration-300 group-hover:scale-110">
                  <GraduationCap className="w-6 h-6" />
                </div>

                {/* Education Card */}
                <div className="flex-1 bg-card text-card-foreground rounded-xl border border-primary/20 hover:border-primary/50 p-6 sm:p-8 shadow-sm glassmorphism transition-all duration-300 w-full">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold font-space-grotesk text-white group-hover:text-primary transition-colors">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-semibold font-dm-sans text-secondary">
                        {edu.institution}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-primary" />
                        {edu.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-secondary" />
                        {edu.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-foreground/85 font-dm-sans leading-relaxed mb-6">
                    {edu.description}
                  </p>

                  {/* Core CS Coursework */}
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-mono text-muted-foreground mb-3 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-primary" />
                      <span>Core Computer Science Disciplines</span>
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {edu.coursework.map((course, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 p-2.5 rounded-lg bg-black/40 border border-primary/15 text-xs sm:text-sm text-foreground/90 font-dm-sans"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                          <span>{course}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
