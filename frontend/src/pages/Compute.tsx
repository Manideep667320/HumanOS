import React, { useState, useEffect } from 'react';
import api from '../api';

export const Compute: React.FC = () => {
  const [goals, setGoals] = useState<any[]>([]);
  const [selectedGoalId, setSelectedGoalId] = useState<number | null>(null);
  const [isComputing, setIsComputing] = useState(false);
  const [computeResult, setComputeResult] = useState<any>(null);

  useEffect(() => {
    const fetchGoals = async () => {
      try {
        const res = await api.get('/goals/');
        setGoals(res.data);
        if (res.data.length > 0) {
          setSelectedGoalId(res.data[0].id);
        }
      } catch (e) {
        console.error("Error fetching goals", e);
      }
    };
    fetchGoals();
  }, []);

  const handleCompute = async () => {
    if (!selectedGoalId) return;
    setIsComputing(true);
    setComputeResult(null);
    try {
      const res = await api.post(`/planner/generate/${selectedGoalId}`);
      setComputeResult(res.data);
    } catch (e) {
      console.error("Compute error", e);
      setComputeResult({ error: "Failed to generate roadmap. Ensure Ollama is running." });
    } finally {
      setIsComputing(false);
    }
  };

  return (
    <main className="flex-1 p-margin-mobile md:p-margin-desktop w-full max-w-container-max mx-auto flex flex-col gap-stack-gap-lg md:ml-64 relative z-10 overflow-y-auto h-screen">
      <header className="flex flex-col gap-stack-gap-sm mb-4">
        <h2 className="font-display-lg text-display-lg text-on-surface flex items-center gap-4">
          <span className="material-symbols-outlined text-4xl text-primary animate-pulse">memory</span>
          Compute Core
        </h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          Engage the Gemma 4 reasoning engine to construct your roadmap.
        </p>
      </header>

      <div className="glass-panel rounded-2xl p-8 border border-white/10 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-2xl">
          <label className="block font-label-md text-label-md text-on-surface mb-2">Select Target Goal</label>
          <select 
            className="w-full bg-surface-container border border-white/10 rounded-xl p-4 text-on-surface font-body-md focus:border-primary focus:outline-none mb-6"
            value={selectedGoalId || ''}
            onChange={(e) => setSelectedGoalId(Number(e.target.value))}
          >
            <option value="" disabled>Select a goal...</option>
            {goals.map(g => (
              <option key={g.id} value={g.id}>{g.title}</option>
            ))}
          </select>

          <button 
            onClick={handleCompute}
            disabled={isComputing || !selectedGoalId}
            className="magnetic-btn w-full bg-gradient-to-r from-primary-container to-secondary-container text-on-primary-container font-label-md text-label-md py-4 rounded-xl shadow-[0_0_30px_rgba(82,141,255,0.2)] hover:shadow-[0_0_50px_rgba(82,141,255,0.4)] disabled:opacity-50 disabled:cursor-not-allowed transition-all relative overflow-hidden"
          >
            {isComputing ? (
              <span className="flex items-center justify-center gap-2">
                <span className="material-symbols-outlined animate-spin">sync</span>
                Synthesizing Tasks...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">auto_awesome</span>
                Initiate Life Planner
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Results Terminal */}
      {computeResult && (
        <div className="bg-[#090e18] border border-white/10 rounded-xl p-6 font-code text-code mt-4 h-96 overflow-y-auto">
          <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-4">
            <span className="w-3 h-3 rounded-full bg-error"></span>
            <span className="w-3 h-3 rounded-full bg-tertiary"></span>
            <span className="w-3 h-3 rounded-full bg-primary"></span>
            <span className="ml-4 text-on-surface-variant/60">bash - humans_os_compute_node</span>
          </div>
          <pre className="text-primary whitespace-pre-wrap">
            {JSON.stringify(computeResult, null, 2)}
          </pre>
        </div>
      )}
    </main>
  );
};
