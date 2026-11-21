import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { MapPin, GraduationCap, Code, Sparkles, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 px-4 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto">
        {/* Section Header matching reference */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-space-grotesk gradient-text mb-4">
            About Me
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground font-dm-sans">
            Need a Creative Product? I can Help You!
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Glassmorphic Card */}
          <div className="space-y-6">
            <div className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border border-primary/20 py-8 px-6 sm:px-8 shadow-sm glassmorphism hover:border-primary/40 transition-all duration-300">
              <p className="text-base sm:text-lg text-foreground/90 font-dm-sans leading-relaxed">
                Hi! I'm <span className="font-semibold text-white">Aakash Sawwase</span>, and I'm a passionate{' '}
                <span className="text-primary font-semibold">Full Stack Developer</span> with hands-on experience building end-to-end web applications using JavaScript, React.js, Node.js, Express.js, MongoDB, and FastAPI.
              </p>

              <p className="text-sm sm:text-base text-muted-foreground font-dm-sans leading-relaxed">
                I have engineered production-ready applications including a server-rendered listing platform (<span className="text-white font-medium">WanderLust</span>) and a real-time WebRTC multi-user video conferencing system (<span className="text-white font-medium">ZoomClone</span>) with custom Socket.io signaling, hardware device selection, client-side call recording, and RESTful APIs.
              </p>

              <p className="text-sm sm:text-base text-muted-foreground font-dm-sans leading-relaxed">
                Alongside solo development, I have led project teams and competition initiatives, coordinating tasks and delivering working products on schedule. Additionally, having completed a 100-hour peer counselling training program at GHRCEM, I bring strong communication, active-listening, and empathetic team leadership skills to every project.
              </p>

              {/* Quick Info Grid */}
              <div className="pt-4 border-t border-border/80 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-dm-sans">
                <div className="flex items-center gap-2 text-foreground/85">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  <span>Pune, Maharashtra, India</span>
                </div>
                <div className="flex items-center gap-2 text-foreground/85">
                  <GraduationCap className="w-4 h-4 text-secondary shrink-0" />
                  <span>B.Tech in E&TC (2023 – 2027)</span>
                </div>
                <div className="flex items-center gap-2 text-foreground/85">
                  <Code className="w-4 h-4 text-primary shrink-0" />
                  <span>Full Stack & WebRTC Specialist</span>
                </div>
                <div className="flex items-center gap-2 text-foreground/85">
                  <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                  <span>Available for Full Stack Roles</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Glowing Circular Profile Picture */}
          <div className="flex justify-center">
            <div className="relative group">
              {/* Outer Fiery Glowing Ring */}
              <div className="w-72 h-72 sm:w-80 sm:h-80 md:w-88 md:h-88 rounded-full bg-gradient-to-tr from-primary via-orange-500 to-yellow-400 p-1.5 shadow-[0_0_55px_rgba(255,45,57,0.45)] group-hover:shadow-[0_0_75px_rgba(255,45,57,0.7)] transition-all duration-500 flex items-center justify-center animate-pulse-glow">
                {/* Profile Photo */}
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-[#000205] bg-[#00070f]">
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#010d16]/90 border border-primary/40 backdrop-blur-md px-4 py-1.5 rounded-full shadow-lg flex items-center gap-2 text-xs font-mono text-white whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-primary animate-ping"></span>
                <span>Open for Developer Roles</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
