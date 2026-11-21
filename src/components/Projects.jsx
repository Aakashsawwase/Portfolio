import React, { useState } from 'react';
import { projects } from '../data/portfolioData';
import { Github, ExternalLink, Video, Compass, Radio, Users, Sparkles, Check, ArrowRight } from 'lucide-react';

export default function Projects({ onSelectProject }) {
  return (
    <section id="featured-projects" className="py-20 px-4 relative">
      {/* Top Gradient Divider Line */}
      <div className="max-w-6xl mx-auto mb-16">
        <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-space-grotesk gradient-text mb-4">
            Featured Projects
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground font-dm-sans">
            Engineered full-stack and real-time WebRTC platforms
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {projects.map((project, index) => {
            const isZoom = project.id === 'zoom-clone';

            return (
              <div
                key={project.id}
                className="bg-card text-card-foreground flex flex-col rounded-xl border border-primary/20 hover:border-primary/50 shadow-lg glassmorphism transition-all duration-300 group overflow-hidden"
              >
                {/* Visual Header / Simulated App Banner */}
                <div className={`relative h-52 sm:h-56 bg-gradient-to-br ${project.color} p-6 flex flex-col justify-between overflow-hidden border-b border-primary/10`}>
                  {/* Subtle Grid Pattern Overlay */}
                  <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none"></div>

                  {/* Top Bar inside banner */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-black/60 border border-primary/30 text-white backdrop-blur-md">
                      <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                      {project.badge}
                    </span>

                    <div className="flex items-center gap-2">
                      {isZoom ? (
                        <div className="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-400/40 flex items-center justify-center text-blue-400">
                          <Video className="w-4 h-4" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-lg bg-orange-500/20 border border-orange-400/40 flex items-center justify-center text-orange-400">
                          <Compass className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Center Visual Mockup */}
                  <div className="relative z-10 text-center py-2">
                    <div className="inline-block px-4 py-2 rounded-xl bg-black/70 border border-white/10 backdrop-blur-md shadow-2xl">
                      <div className="flex items-center gap-3">
                        {isZoom ? (
                          <>
                            <div className="flex -space-x-2">
                              <div className="w-7 h-7 rounded-full bg-red-500 flex items-center justify-center text-[10px] font-bold text-white border-2 border-black">
                                AS
                              </div>
                              <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center text-[10px] font-bold text-white border-2 border-black">
                                U1
                              </div>
                              <div className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center text-[10px] font-bold text-white border-2 border-black">
                                U2
                              </div>
                            </div>
                            <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                              <Radio className="w-3.5 h-3.5 animate-pulse" />
                              WebRTC Mesh Active
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="text-xs font-mono text-secondary flex items-center gap-1">
                              <Compass className="w-3.5 h-3.5" />
                              MVC CRUD Architecture
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Bottom tagline in banner */}
                  <div className="relative z-10">
                    <p className="text-xs font-mono text-white/80 truncate">
                      {project.tagline}
                    </p>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold font-space-grotesk text-white group-hover:text-primary transition-colors mb-3">
                      {project.title}
                    </h3>

                    <p className="text-sm text-muted-foreground font-dm-sans leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Resume Key Feature Highlights */}
                    <div className="space-y-2 mb-6">
                      {project.details.slice(0, 2).map((detail, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-foreground/80 font-dm-sans">
                          <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.technologies.map(tech => (
                        <span
                          key={tech}
                          className="text-xs font-mono px-2.5 py-1 rounded-md bg-muted/80 text-foreground/85 border border-primary/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 pt-4 border-t border-border/60">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md border border-primary/40 hover:border-primary text-white hover:text-primary bg-white/5 hover:bg-white/10 transition-all font-dm-sans text-xs sm:text-sm font-medium"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub Repo</span>
                    </a>

                    <button
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-md bg-primary hover:bg-primary-dark text-white font-dm-sans text-xs sm:text-sm font-medium shadow-[0_0_15px_rgba(255,45,57,0.3)] transition-all cursor-pointer"
                    >
                      <span>Full Specs</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
