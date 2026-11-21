import React from 'react';
import { certifications } from '../data/portfolioData';
import { Award, CheckCircle, ExternalLink, ShieldCheck } from 'lucide-react';

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 px-4 bg-muted/20 relative">
      {/* Top Divider */}
      <div className="max-w-6xl mx-auto mb-16">
        <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-space-grotesk gradient-text mb-4">
            Certifications
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground font-dm-sans">
            Verified professional credential &amp; industry training
          </p>
        </div>

        {/* Certifications Cards */}
        <div className="max-w-2xl mx-auto">
          {certifications.map(cert => (
            <div
              key={cert.id}
              className="bg-card text-card-foreground rounded-xl border border-primary/20 hover:border-primary/50 p-8 shadow-lg glassmorphism transition-all duration-300 group hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(255,45,57,0.25)]"
            >
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary text-white flex items-center justify-center shrink-0 shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform">
                  <Award className="w-7 h-7" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <h3 className="text-xl sm:text-2xl font-bold font-space-grotesk text-white group-hover:text-primary transition-colors">
                      {cert.title}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 w-fit">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verified
                    </span>
                  </div>

                  <p className="text-sm font-semibold font-dm-sans text-secondary mb-3">
                    Issuer: {cert.issuer}
                  </p>

                  <p className="text-sm text-foreground/85 font-dm-sans leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
