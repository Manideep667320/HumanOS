import React, { useState } from 'react';
import api from '../api';

export const NeuralLink: React.FC = () => {
  const [reflectionContent, setReflectionContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastReflections, setLastReflections] = useState<any[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reflectionContent.trim()) return;
    
    setIsSubmitting(true);
    try {
      const res = await api.post('/reflections/daily', {
        content: reflectionContent,
      });
      setLastReflections([res.data, ...lastReflections]);
      setReflectionContent('');
    } catch (e) {
      console.error("Error saving reflection", e);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex-1 flex h-screen relative bg-[#090b10] md:ml-64 overflow-y-auto">
      <div className="absolute inset-0 z-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(35, 218, 241, 0.03) 0%, rgba(14, 19, 29, 0) 60%)' }}></div>
      
      {/* Neural Graph Canvas (Interactive Area) */}
      <div className="flex-1 relative overflow-hidden flex items-center justify-center" id="graph-canvas">
        <div className="absolute top-8 left-8 z-20 flex gap-4">
          <div className="bg-surface/60 backdrop-blur-md border border-white/10 rounded-full px-4 py-2 flex items-center gap-3 shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
            <span className="w-2 h-2 rounded-full bg-tertiary shadow-[0_0_8px_#23daf1]"></span>
            <span className="font-code text-code text-on-surface">Layer: Memory Alpha</span>
          </div>
        </div>

        {/* Form Overlay in Center */}
        <div className="relative z-30 w-full max-w-lg glass-panel rounded-2xl p-8 border border-white/10 shadow-2xl">
           <h2 className="font-headline-md text-headline-md text-on-surface mb-2">Daily Reflection</h2>
           <p className="font-body-md text-body-md text-on-surface-variant mb-6">Log your progress and blockers to synchronize the memory layer.</p>
           
           <form onSubmit={handleSubmit} className="flex flex-col gap-4">
             <textarea 
               className="w-full bg-surface-container-low border border-white/10 rounded-xl p-4 text-on-surface font-body-md text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary min-h-[120px]"
               placeholder="What did you accomplish today? Any blockers?"
               value={reflectionContent}
               onChange={(e) => setReflectionContent(e.target.value)}
             />
             <button 
               type="submit" 
               disabled={isSubmitting || !reflectionContent.trim()}
               className="w-full bg-primary text-on-primary font-label-md text-label-md py-3 rounded-xl disabled:opacity-50 hover:bg-primary/90 transition-colors"
             >
               {isSubmitting ? "Syncing..." : "Sync to Memory"}
             </button>
           </form>

           {lastReflections.length > 0 && (
             <div className="mt-6 border-t border-white/10 pt-4">
               <h3 className="font-label-md text-label-md text-primary mb-2">Recent Syncs</h3>
               {lastReflections.map((ref, idx) => (
                 <div key={idx} className="bg-surface-container-lowest p-3 rounded-lg border border-white/5 mt-2">
                   <p className="font-body-md text-body-md text-on-surface text-sm">{ref.content}</p>
                 </div>
               ))}
             </div>
           )}
        </div>

        {/* Simulated Background Nodes */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none opacity-30">
          <div className="absolute top-[15%] left-[70%] w-12 h-12 rounded-full bg-surface border border-tertiary/40 flex items-center justify-center shadow-[0_0_15px_rgba(35,218,241,0.1)] glow-pulse"></div>
          <div className="absolute top-[60%] left-[85%] w-10 h-10 rounded-full bg-surface border border-primary/30 flex items-center justify-center shadow-[0_0_15px_rgba(175,198,255,0.1)] glow-pulse"></div>
          <div className="absolute top-[20%] left-[20%] w-16 h-16 rounded-full bg-surface border border-secondary-container/50 flex items-center justify-center shadow-[0_0_25px_rgba(71,32,202,0.2)] glow-pulse"></div>
        </div>
      </div>

      {/* Metrics & Info Sidebar (Right) */}
      <aside className="hidden xl:flex w-[340px] bg-surface/40 backdrop-blur-2xl border-l border-white/5 h-full flex-col z-30 shadow-[-20px_0_40px_rgba(0,0,0,0.2)]">
        <div className="p-gutter border-b border-white/5">
          <h2 className="font-headline-md text-headline-md text-on-surface">Graph Telemetry</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">Real-time analysis of memory layer.</p>
        </div>
        
        <div className="flex-1 overflow-y-auto p-gutter flex flex-col gap-stack-gap-lg">
          <div className="bg-surface-container-low rounded-xl p-4 border border-white/5 shadow-inner">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-label-md text-label-md text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-tertiary text-[18px]">verified_user</span>
                Link Integrity
              </h3>
              <span className="font-code text-code text-tertiary">99.8%</span>
            </div>
            <div className="h-1.5 w-full bg-surface-bright rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-tertiary-container to-tertiary w-[99.8%] shadow-[0_0_10px_#23daf1]"></div>
            </div>
            <p className="font-label-sm text-label-sm text-on-surface-variant mt-3 text-right">Optimal state maintained</p>
          </div>

          <div className="bg-surface-container-low rounded-xl p-4 border border-white/5 relative overflow-hidden">
             <div className="absolute -right-10 -top-10 w-32 h-32 bg-secondary-container/10 rounded-full blur-2xl"></div>
             <h3 className="font-label-md text-label-md text-on-surface flex items-center gap-2 mb-6 relative z-10">
               <span className="material-symbols-outlined text-secondary text-[18px]">scatter_plot</span>
               Knowledge Density
             </h3>
             <div className="flex items-end gap-4 relative z-10">
               <div className="flex-1 flex flex-col gap-2">
                 <div className="flex justify-between items-end">
                   <span className="font-label-sm text-label-sm text-on-surface-variant">Core Memory</span>
                   <span className="font-code text-code text-on-surface">Vectors Synced</span>
                 </div>
                 <div className="h-1 w-full bg-surface-bright rounded-full"><div className="h-full bg-secondary-container w-[80%] rounded-full"></div></div>
               </div>
             </div>
          </div>
        </div>
      </aside>
    </main>
  );
};
