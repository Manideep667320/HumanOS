import React, { useEffect, useState } from 'react';
import api from '../api';

export const Dashboard: React.FC = () => {
  const [goal, setGoal] = useState<any>(null);
  const [tasks, setTasks] = useState<any[]>([]);
  const [nextAction, setNextAction] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        // Fetch goals
        const goalsRes = await api.get('/goals/');
        const goalsList = goalsRes.data;
        
        if (goalsList && goalsList.length > 0) {
          const primaryGoal = goalsList[0];
          setGoal(primaryGoal);

          // Get tasks for this goal
          // Our backend GET /api/goals/ returns the goal with its tasks if it's structured that way
          // Wait, backend /api/goals/ returns list of GoalOut. Tasks might be nested or we need to fetch them.
          // For now let's assume subtasks are in primaryGoal.tasks or similar, or we just display what we have.
          
          try {
            const nextActionRes = await api.get(`/actions/next/${primaryGoal.id}`);
            setNextAction(nextActionRes.data);
          } catch (e) {
            console.error("Error fetching next action", e);
          }
        }
      } catch (e) {
        console.error("Error fetching dashboard data", e);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <main className="flex-1 md:ml-64 p-margin-mobile md:p-margin-desktop w-full max-w-container-max mx-auto flex flex-col gap-stack-gap-lg overflow-y-auto h-screen">
      <header className="flex flex-col gap-stack-gap-sm">
        <h2 className="font-headline-lg-mobile md:font-display-lg text-headline-lg-mobile md:text-display-lg text-on-surface">Good Evening.</h2>
        <div className="flex flex-wrap items-center gap-4 text-on-surface-variant font-body-md text-body-md">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[18px]">target</span>
            <span>Primary Goal: <span className="text-on-surface">{goal?.title || "No Active Goal"}</span></span>
          </div>
          <div className="w-1 h-1 rounded-full bg-white/20 hidden md:block"></div>
          <div className="flex items-center gap-2">
            <div className="relative w-6 h-6 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <circle className="stroke-surface-variant" cx="18" cy="18" fill="none" r="16" strokeWidth="3"></circle>
                <circle className="stroke-tertiary" cx="18" cy="18" fill="none" r="16" strokeDasharray="100" strokeDashoffset="57" strokeWidth="3" style={{ animation: 'fillProgress 1.5s ease-out forwards' }}></circle>
              </svg>
              <span className="absolute text-[8px] font-label-sm text-tertiary">43%</span>
            </div>
            <span>Progress</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-white/20 hidden md:block"></div>
          <div className="flex items-center gap-2 bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span className="font-label-sm text-label-sm text-primary">Current Focus: {nextAction?.selected_task?.title || "Waiting for intel"}</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter mt-8">
        <div className="lg:col-span-8 flex flex-col gap-stack-gap-md">
          <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Today's Priorities</h3>
          
          {loading ? (
            <div className="text-on-surface-variant">Syncing with Core...</div>
          ) : !nextAction ? (
             <div className="glass-panel rounded-xl p-6 text-on-surface-variant">
               No recommended actions at this time. Please run Compute.
             </div>
          ) : (
            <div className="glass-panel rounded-xl p-6 relative overflow-hidden group hover:border-primary/30 transition-all duration-300 hover:shadow-[0_0_40px_-10px_rgba(82,141,255,0.15)] hover:-translate-y-1">
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-500"></div>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h4 className="font-headline-md text-headline-md text-on-surface">{nextAction.selected_task?.title}</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-1">{nextAction.selected_task?.description || "High leverage task identified."}</p>
                </div>
                <div className="flex items-center gap-2 bg-surface-container-high px-3 py-1.5 rounded-lg border border-white/5">
                  <span className="font-label-md text-label-md text-tertiary">Highest Impact</span>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="flex flex-col gap-1">
                  <span className="font-code text-code text-on-surface-variant/70">Status</span>
                  <span className="font-label-md text-label-md text-on-surface text-lg">{nextAction.selected_task?.status}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-code text-code text-on-surface-variant/70">Effort</span>
                  <span className="font-label-md text-label-md text-on-surface text-lg">Focus Required</span>
                </div>
              </div>

              <div className="bg-surface-container-low rounded-lg p-4 border border-white/5 flex gap-4 items-start">
                <span className="material-symbols-outlined text-secondary mt-0.5">auto_awesome</span>
                <div>
                  <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider block mb-1">AI Recommendation</span>
                  <p className="font-body-md text-body-md text-on-surface-variant">{nextAction.reasoning || "Tackle this task to maximize progress toward your goal."}</p>
                </div>
              </div>
            </div>
          )}



        </div>

        <div className="lg:col-span-4 flex flex-col gap-stack-gap-md">
          <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Strategic Advisor</h3>
          <div className="glass-panel rounded-xl p-6 border-t-2 border-t-secondary ai-pulse flex flex-col gap-6">
            <div className="flex items-center gap-4 border-b border-white/5 pb-4">
              <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center relative">
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-tertiary animate-pulse shadow-[0_0_12px_rgba(35,218,241,0.8)] border-2 border-surface"></span>
                <span className="material-symbols-outlined text-on-secondary-container" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
              </div>
              <div>
                <h5 className="font-label-md text-label-md text-on-surface">Nexus Intelligence</h5>
                <p className="font-code text-code text-secondary">Analyzing Daily Trajectory</p>
              </div>
            </div>
            
            <div>
              <h6 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-2 flex items-center gap-2">
                  Daily Insight
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse shadow-[0_0_8px_rgba(201,191,255,0.6)]"></span>
              </h6>
              <p className="font-body-md text-body-md text-on-surface leading-relaxed">
                  {nextAction ? nextAction.reasoning : "You've been heavily focused on technical execution. Ensure you run Compute to stay on track."}
              </p>
            </div>

            <div className="bg-surface-container-low rounded-lg p-4 border border-white/5">
              <h6 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-3">Velocity Prediction</h6>
              <div className="flex items-end gap-3 mb-2">
                <span className="font-headline-lg text-headline-lg text-primary">On Track</span>
              </div>
              <div className="w-full bg-surface-variant rounded-full h-1.5 mt-2">
                <div className="bg-gradient-to-r from-primary to-tertiary h-1.5 rounded-full" style={{ width: '68%' }}></div>
              </div>
            </div>
            
            <button className="magnetic-btn w-full mt-2 bg-white/5 hover:bg-white/10 border border-white/10 text-on-surface font-label-md text-label-md py-3 rounded-lg transition-all active:scale-95 flex justify-center items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">tune</span>
              Calibrate Strategy
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};
