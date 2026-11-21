import React from 'react';
import { experienceData } from '../data/portfolioData';
import { Users2, HeartHandshake, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 bg-muted/20 relative">
      {/* Top Divider */}
      <div className="max-w-6xl mx-auto mb-16">
        <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-space-grotesk gradient-text mb-4">
            Experience &amp; Leadership
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground font-dm-sans">
            Practical development coordination &amp; certified peer counseling
          </p>
        </div>

        {/* Timeline Structure matching reference */}
        <div className="relative pl-4 sm:pl-0">
          {/* Vertical Gradient Timeline Line */}
          <div className="absolute left-6 sm:left-6 top-4 bottom-4 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary hidden sm:block"></div>

          <div className="space-y-12">
            {experienceData.map((exp, index) => {
              const isLead = index === 0;

              return (
                <div key={index} className="relative flex flex-col sm:flex-row items-start group">
                  {/* Timeline Node Icon */}
                  <div
                    className={`relative z-10 hidden sm:flex items-center justify-center w-12 h-12 rounded-xl shadow-lg mr-6 shrink-0 transition-transform duration-300 group-hover:scale-110 ${
                      isLead
                        ? 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-blue-500/20'
                        : 'bg-gradient-to-br from-orange-500 to-amber-600 text-white shadow-orange-500/20'
                    }`}
                  >
                    {isLead ? <Users2 className="w-5 h-5" /> : <HeartHandshake className="w-5 h-5" />}
                  </div>

                  {/* Card Content */}
                  <div className="flex-1 bg-card text-card-foreground rounded-xl border border-primary/20 hover:border-primary/50 p-6 sm:p-8 shadow-sm glassmorphism transition-all duration-300 w-full">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold font-space-grotesk text-white group-hover:text-primary transition-colors">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-semibold font-dm-sans text-secondary">
                          {exp.organization}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-primary" />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-secondary" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-foreground/85 font-dm-sans leading-relaxed mb-4">
                      {exp.description}
                    </p>

                    <div className="space-y-2 pt-2 border-t border-border/60">
                      {exp.highlights.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground font-dm-sans">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
