import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach((section) => {
      observer.observe(section);
    });

    const parallax = (e: MouseEvent) => {
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.querySelectorAll(".parallax-layer").forEach(function (move) {
          const el = move as HTMLElement;
          const moving_value = parseFloat(el.getAttribute("data-speed") || "0");
          const x = (e.clientX * moving_value) / 250;
          const y = (e.clientY * moving_value) / 250;
          el.style.transform = `translateX(${x}px) translateY(${y}px)`;
        });
      }
    };

    document.addEventListener("mousemove", parallax);

    return () => {
      observer.disconnect();
      document.removeEventListener("mousemove", parallax);
    };
  }, []);

  return (
    <div className="antialiased font-body-md text-body-md text-on-surface bg-background mesh-bg-landing min-h-screen">
      <style>{`
        .mesh-bg-landing {
            background-color: #0b0f19;
            background-image: 
                radial-gradient(circle at 15% 50%, rgba(82, 141, 255, 0.08) 0%, transparent 50%),
                radial-gradient(circle at 85% 30%, rgba(35, 218, 241, 0.05) 0%, transparent 50%),
                radial-gradient(circle at 50% 80%, rgba(138, 43, 226, 0.05) 0%, transparent 50%);
            background-attachment: fixed;
            background-size: 200% 200%;
            animation: mesh-shift 20s ease-in-out infinite alternate;
        }
        @keyframes mesh-shift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
        .reveal {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s ease-out;
        }
        .reveal.active {
            opacity: 1;
            transform: translateY(0);
        }
        .animate-core-pulse {
            animation: pulse-glow-strong 4s ease-in-out infinite;
        }
        .animate-float {
            animation: float-landing 6s ease-in-out infinite;
        }
        @keyframes float-landing {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
            100% { transform: translateY(0px); }
        }
        .status-live {
            animation: breathe-landing 3s infinite ease-in-out;
        }
        @keyframes breathe-landing {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); box-shadow: 0 0 20px rgba(35, 218, 241, 0.4); }
        }
        .animate-pulse-slow {
            animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @media (prefers-reduced-motion: reduce) {
            .reveal {
                opacity: 1;
                transform: none;
                transition: none;
            }
        }
      `}</style>
      
      <section className="reveal relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-32" id="hero">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-container rounded-full mix-blend-screen filter blur-[120px] opacity-10 animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-container rounded-full mix-blend-screen filter blur-[120px] opacity-10 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        </div>
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10 w-full flex flex-col items-center text-center">
          <div className="relative w-64 h-64 md:w-80 md:h-80 mb-12 animate-core-pulse glow-primary rounded-full animate-float">
            <div className="absolute inset-0 rounded-full border border-primary/20 scale-110"></div>
            <div className="absolute inset-0 rounded-full border border-tertiary/10 scale-125"></div>
            <img alt="HumanOS AI Core Logo" className="w-full h-full object-cover rounded-full shadow-[0_0_80px_rgba(175,198,255,0.15)] relative z-10" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOF_HTm4fB9mSbvZqjpt7kGCGvcnEx24Xr1tK1cckYSnQJjaQEENGcF4RU_7os4Gn8KIWwlVXWsCiVrXEQlJi2aZ27oLHkrjlUP3CJjW05SnCwLszojwsitroDfYyOhbPqmPrbOve44U1H62Xpuj7fpJ8EjXRcJUrhdETC5PUfeR0CZZxKBHT2NX-gxzuYHiTYFqTDndvDgJWZ1csKyLTO-7HsekpZVL0SamuFcYHpAYJeoMz_artOmkYJph9jRD1CrhO_Fkb-6Hg" />
          </div>
          <div className="max-w-4xl mx-auto space-y-stack-gap-md mb-12 parallax-layer" data-speed="0.05">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-surface-container/50 backdrop-blur-md mb-4">
              <span className="w-2 h-2 rounded-full bg-tertiary status-live"></span>
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">System Online</span>
            </div>
            <h1 className="font-display-lg text-display-lg text-primary md:text-[64px] md:leading-[1.05] tracking-tighter">
              Stop Managing Tasks.<br />
              <span className="text-on-surface">Start Operating Your Life.</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mt-6">
              HumanOS transforms goals into execution by continuously understanding your priorities, progress, and potential.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-stack-gap-md w-full sm:w-auto parallax-layer" data-speed="0.02">
            <button onClick={() => navigate('/dashboard')} className="w-full sm:w-auto px-8 py-4 rounded-lg bg-gradient-to-b from-primary to-primary-container text-on-primary font-label-md text-label-md hover:brightness-110 transition-all active:scale-95 shadow-[0_0_30px_rgba(82,141,255,0.2)] cursor-pointer">
              Launch HumanOS
            </button>
            <button className="w-full sm:w-auto px-8 py-4 rounded-lg border border-outline-variant bg-transparent text-on-surface font-label-md text-label-md hover:bg-white/5 hover:border-outline transition-all active:scale-95 flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-[20px]">play_circle</span>
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      <section className="reveal py-32 relative z-10" id="intelligence">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="text-center mb-20">
            <h2 className="font-headline-lg text-headline-lg text-on-surface md:font-display-lg md:text-display-lg">AI Goal Intelligence</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-4">Decompose impossible ambitions into executable nodes.</p>
          </div>
          <div className="relative w-full aspect-[4/3] md:aspect-[21/9] bg-surface-container-low/30 rounded-xl border border-white/5 overflow-hidden glass-panel p-8">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 parallax-layer" data-speed="-0.02">
              <div className="glass-card px-6 py-4 rounded-xl border-primary/30 glow-primary flex flex-col items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[32px]">psychology</span>
                <span className="font-headline-md text-headline-md text-primary whitespace-nowrap">Become AI Engineer</span>
                <div className="w-full h-1 bg-surface-variant rounded-full overflow-hidden mt-2">
                  <div className="h-full bg-primary w-[35%]"></div>
                </div>
              </div>
            </div>
            
            <div className="absolute top-[15%] left-[10%] z-10 hidden md:block parallax-layer" data-speed="0.04">
              <div className="glass-card p-4 rounded-lg flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center border border-white/10"><span className="material-symbols-outlined text-sm text-tertiary">school</span></div>
                <span className="font-label-md text-label-md text-on-surface">Learn AI</span>
              </div>
            </div>
            
            <div className="absolute top-[20%] right-[15%] z-10 hidden md:block parallax-layer" data-speed="0.06">
              <div className="glass-card p-4 rounded-lg flex items-center gap-3 border-tertiary/20 glow-tertiary animate-pulse">
                <div className="w-8 h-8 rounded-full bg-tertiary/10 flex items-center justify-center border border-tertiary/30"><span className="material-symbols-outlined text-sm text-tertiary">code</span></div>
                <span className="font-label-md text-label-md text-on-surface">Build Projects</span>
              </div>
            </div>
            
            <div className="absolute bottom-[20%] left-[20%] z-10 hidden md:block parallax-layer" data-speed="-0.03">
              <div className="glass-card p-4 rounded-lg flex items-center gap-3 opacity-50">
                <div className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center border border-white/10"><span className="material-symbols-outlined text-sm text-on-surface-variant">work</span></div>
                <span className="font-label-md text-label-md text-on-surface">Portfolio</span>
              </div>
            </div>
            
            <div className="absolute bottom-[15%] right-[25%] z-10 hidden md:block parallax-layer" data-speed="-0.05">
              <div className="glass-card p-4 rounded-lg flex items-center gap-3 opacity-30">
                <div className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center border border-white/10"><span className="material-symbols-outlined text-sm text-on-surface-variant">send</span></div>
                <span className="font-label-md text-label-md text-on-surface">Apply</span>
              </div>
            </div>
            
            <div className="absolute top-[60%] right-[5%] z-10 hidden md:block parallax-layer" data-speed="0.03">
              <div className="glass-card p-4 rounded-lg flex items-center gap-3 opacity-20">
                <div className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center border border-white/10"><span className="material-symbols-outlined text-sm text-on-surface-variant">forum</span></div>
                <span className="font-label-md text-label-md text-on-surface">Interview</span>
              </div>
            </div>
            
            <svg className="absolute inset-0 w-full h-full pointer-events-none hidden md:block z-0" style={{ opacity: 0.3 }}>
              <line stroke="#afc6ff" strokeDasharray="4 4" strokeWidth="1" x1="50%" x2="15%" y1="50%" y2="20%"></line>
              <line className="animate-pulse" stroke="#23daf1" strokeWidth="2" x1="50%" x2="80%" y1="50%" y2="25%"></line>
              <line stroke="#c2c6d6" strokeDasharray="4 4" strokeWidth="1" x1="50%" x2="25%" y1="50%" y2="75%"></line>
              <line stroke="#c2c6d6" strokeDasharray="2 6" strokeWidth="1" x1="50%" x2="70%" y1="50%" y2="80%"></line>
              <line stroke="#c2c6d6" strokeDasharray="2 6" strokeWidth="1" x1="50%" x2="90%" y1="50%" y2="60%"></line>
            </svg>
          </div>
        </div>
      </section>

      <section className="reveal py-32 bg-surface-container-lowest/50 relative z-10 border-y border-white/5" id="reality">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="text-center mb-20">
            <h2 className="font-headline-lg text-headline-lg text-on-surface md:font-display-lg md:text-display-lg">Reality Gap Analysis</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-4">Bridging the distance between current state and desired future.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter items-center">
            <div className="glass-card p-8 rounded-xl h-full flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
                <span className="material-symbols-outlined text-on-surface-variant">history</span>
                <h3 className="font-headline-md text-headline-md text-on-surface">Current State</h3>
              </div>
              <ul className="space-y-4 font-label-md text-label-md text-on-surface-variant">
                <li className="flex items-center justify-between">
                  <span>Knowledge Base</span>
                  <span className="font-code text-code text-primary">Scattered</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Execution Rate</span>
                  <span className="font-code text-code text-error">42%</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Focus Depth</span>
                  <span className="font-code text-code text-on-surface">Low</span>
                </li>
              </ul>
            </div>
            
            <div className="flex justify-center items-center py-12 md:py-0 relative">
              <div className="relative w-48 h-48 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" fill="none" r="45" stroke="rgba(255,255,255,0.05)" strokeWidth="2"></circle>
                  <circle className="transition-all duration-1000 ease-out animate-pulse" cx="50" cy="50" fill="none" r="45" stroke="#23daf1" strokeDasharray="283" strokeDashoffset="100" strokeWidth="2"></circle>
                </svg>
                <div className="text-center">
                  <span className="block font-display-lg text-display-lg text-tertiary">68<span className="text-2xl">%</span></span>
                  <span className="block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mt-1">Convergence</span>
                </div>
              </div>
            </div>
            
            <div className="glass-card p-8 rounded-xl h-full flex flex-col justify-center border-primary/20 glow-primary">
              <div className="flex items-center gap-3 mb-6 border-b border-primary/10 pb-4">
                <span className="material-symbols-outlined text-primary">rocket_launch</span>
                <h3 className="font-headline-md text-headline-md text-primary">Desired Future</h3>
              </div>
              <ul className="space-y-4 font-label-md text-label-md text-on-surface-variant">
                <li className="flex items-center justify-between">
                  <span>Knowledge Base</span>
                  <span className="font-code text-code text-tertiary">Unified</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Execution Rate</span>
                  <span className="font-code text-code text-tertiary">98%</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Focus Depth</span>
                  <span className="font-code text-code text-tertiary">Deep State</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="reveal py-32 relative z-10" id="memory">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="text-center mb-16">
            <h2 className="font-headline-lg text-headline-lg text-on-surface md:font-display-lg md:text-display-lg">Human Memory Layer</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-4">Everything interconnected. Your external brain continuously optimizing.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter auto-rows-[200px]">
            <div className="md:col-span-8 md:row-span-2 glass-panel rounded-2xl p-8 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-container/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-center gap-2 mb-auto">
                  <span className="material-symbols-outlined text-primary">hub</span>
                  <h3 className="font-headline-md text-headline-md text-on-surface">Neural Knowledge Graph</h3>
                </div>
                <div className="mt-8 flex-grow relative flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center relative z-20 glow-primary animate-pulse">
                    <span className="material-symbols-outlined text-primary">description</span>
                  </div>
                  <div className="absolute w-full h-full flex items-center justify-around z-10 opacity-60">
                    <div className="w-12 h-12 rounded-full bg-tertiary/10 border border-tertiary/30 flex items-center justify-center transform -translate-y-12">
                      <span className="material-symbols-outlined text-tertiary text-sm">folder</span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-secondary/10 border border-secondary/30 flex items-center justify-center transform translate-y-8">
                      <span className="material-symbols-outlined text-secondary text-sm">task</span>
                    </div>
                    <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center transform -translate-y-4">
                      <span className="material-symbols-outlined text-primary text-sm">lightbulb</span>
                    </div>
                  </div>
                  <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" style={{ opacity: 0.2 }}>
                    <line x1="30%" y1="30%" x2="50%" y2="50%" stroke="#afc6ff" strokeWidth="1" />
                    <line x1="50%" y1="50%" x2="70%" y2="40%" stroke="#afc6ff" strokeWidth="1" />
                    <line x1="50%" y1="50%" x2="40%" y2="70%" stroke="#afc6ff" strokeWidth="1" />
                  </svg>
                </div>
              </div>
            </div>
            
            <div className="md:col-span-4 md:row-span-1 glass-card rounded-2xl p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="material-symbols-outlined text-tertiary">memory</span>
                <span className="font-code text-code text-on-surface-variant bg-white/5 px-2 py-1 rounded">Auto-Tagging</span>
              </div>
              <div>
                <h4 className="font-headline-md text-headline-md text-on-surface mb-2">Context Aware</h4>
                <p className="font-label-md text-label-md text-on-surface-variant">Notes automatically link to related projects.</p>
              </div>
            </div>
            
            <div className="md:col-span-4 md:row-span-1 glass-card rounded-2xl p-6 flex flex-col justify-between bg-surface-container-high/50 border-t border-white/10">
              <div className="flex items-center justify-between">
                <span className="material-symbols-outlined text-secondary">insights</span>
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
              </div>
              <div>
                <h4 className="font-headline-md text-headline-md text-on-surface mb-2">Insight Generation</h4>
                <p className="font-label-md text-label-md text-on-surface-variant">AI surfaces connections you missed.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <footer className="py-12 border-t border-white/5 text-center bg-surface-container-lowest reveal" id="footer">
        <p className="font-label-md text-label-md text-on-surface-variant">© 2026 HumanOS Intelligence. System active.</p>
      </footer>
    </div>
  );
};
