import React from 'react';
import { leadershipAndActivities } from '../data/portfolioData';
import { Trophy, Compass, HeartHandshake, GitBranch, Sparkles } from 'lucide-react';

export default function Leadership() {
  return (
    <section id="contributions" className="py-20 px-4 relative">
      {/* Top Divider */}
      <div className="max-w-6xl mx-auto mb-16">
        <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-space-grotesk gradient-text mb-4">
            Leadership &amp; Activities
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground font-dm-sans">
            Initiatives, team coordination &amp; community mentorship
          </p>
        </div>

        {/* Timeline Structure */}
        <div className="relative pl-4 sm:pl-0">
          <div className="absolute left-6 sm:left-6 top-4 bottom-4 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary hidden sm:block"></div>

          <div className="space-y-10">
            {leadershipAndActivities.map((item, index) => {
              const isLead = index === 0;
              const isCounsel = index === 1;

              return (
                <div key={index} className="relative flex flex-col sm:flex-row items-start group">
                  <div
                    className={`relative z-10 hidden sm:flex items-center justify-center w-12 h-12 rounded-xl shadow-lg mr-6 shrink-0 transition-transform duration-300 group-hover:scale-110 ${
                      isLead
                        ? 'bg-gradient-to-br from-amber-500 to-red-600 text-white shadow-amber-500/20'
                        : isCounsel
                        ? 'bg-gradient-to-br from-pink-500 to-rose-600 text-white shadow-rose-500/20'
                        : 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-emerald-500/20'
                    }`}
                  >
                    {isLead ? (
                      <Trophy className="w-5 h-5" />
                    ) : isCounsel ? (
                      <HeartHandshake className="w-5 h-5" />
                    ) : (
                      <GitBranch className="w-5 h-5" />
                    )}
                  </div>

                  <div className="flex-1 bg-card text-card-foreground rounded-xl border border-primary/20 hover:border-primary/50 p-6 sm:p-7 shadow-sm glassmorphism transition-all duration-300 w-full">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                      <h3 className="text-lg sm:text-xl font-bold font-space-grotesk text-white group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30 w-fit">
                        {item.category}
                      </span>
                    </div>

                    <p className="text-xs font-semibold font-dm-sans text-secondary mb-3">
                      {item.organization}
                    </p>

                    <p className="text-sm text-foreground/85 font-dm-sans leading-relaxed">
                      {item.description}
                    </p>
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
