import React, { useEffect } from 'react';
import { X, ExternalLink, Github, Check, Layers, Code, Radio } from 'lucide-react';

export default function DetailModal({ item, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative z-10 w-full max-w-2xl bg-[#00070f] border border-primary/30 rounded-2xl shadow-2xl overflow-hidden glassmorphism max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-border/80 bg-white/[0.02]">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-mono uppercase tracking-wider text-primary font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20">
                {item.badge || 'Project Architecture'}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-space-grotesk text-white">
              {item.title}
            </h3>
            {item.tagline && (
              <p className="text-xs sm:text-sm font-mono text-muted-foreground mt-1">
                {item.tagline}
              </p>
            )}
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-white transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-primary" />
              <span>Project Overview</span>
            </h4>
            <p className="text-sm sm:text-base text-foreground/90 font-dm-sans leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Detailed Resume Specs */}
          {item.details && item.details.length > 0 && (
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5 text-secondary" />
                <span>Engineered Features &amp; Implementation Details</span>
              </h4>
              <div className="space-y-3">
                {item.details.map((detail, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-start gap-3"
                  >
                    <div className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </div>
                    <p className="text-xs sm:text-sm text-foreground/85 font-dm-sans leading-relaxed">
                      {detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack */}
          {item.technologies && (
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">
                Technologies &amp; Libraries
              </h4>
              <div className="flex flex-wrap gap-2">
                {item.technologies.map(tech => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-3 py-1 rounded-md bg-white/5 text-primary border border-primary/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-5 border-t border-border/80 bg-white/[0.01] flex items-center justify-end gap-3">
          {item.github && (
            <a
              href={item.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg border border-primary/40 hover:border-primary text-white hover:text-primary bg-white/5 text-xs sm:text-sm font-medium font-dm-sans flex items-center gap-2 transition-all"
            >
              <Github className="w-4 h-4" />
              <span>View Repository</span>
            </a>
          )}
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-dark text-white text-xs sm:text-sm font-medium font-dm-sans transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
