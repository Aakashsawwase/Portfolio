import React from 'react';
import { coreCompetencies } from '../data/portfolioData';
import { Binary, Layers, Database, Network } from 'lucide-react';

export default function CoreCompetencies() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'code':
        return <Binary className="w-6 h-6 text-primary" />;
      case 'layers':
        return <Layers className="w-6 h-6 text-secondary" />;
      case 'database':
        return <Database className="w-6 h-6 text-blue-400" />;
      case 'network':
        return <Network className="w-6 h-6 text-emerald-400" />;
      default:
        return <Binary className="w-6 h-6 text-primary" />;
    }
  };

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-space-grotesk gradient-text mb-4">
            Core CS Competencies
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground font-dm-sans">
            Computer science foundations &amp; systems knowledge
          </p>
        </div>

        {/* 4-Card Grid matching reference Section 8 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreCompetencies.map((comp, index) => (
            <div
              key={index}
              className="bg-card text-card-foreground flex flex-col items-center gap-4 rounded-xl border border-primary/20 hover:border-primary/50 py-8 px-5 shadow-sm glassmorphism transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(255,45,57,0.25)] text-center group"
            >
              <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                {getIcon(comp.icon)}
              </div>

              <h3 className="font-bold font-space-grotesk text-base text-foreground group-hover:text-primary transition-colors">
                {comp.title}
              </h3>

              <p className="text-xs text-muted-foreground font-dm-sans leading-relaxed">
                {comp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
