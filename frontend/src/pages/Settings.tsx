import React, { useState } from 'react';
import api from '../api';

export const Settings: React.FC = () => {
  const [goalTitle, setGoalTitle] = useState('');
  const [goalDescription, setGoalDescription] = useState('');
  const [userProfile, setUserProfile] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [gapResult, setGapResult] = useState<any>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await api.post('/analysis/parse-resume', formData);
      setUserProfile((prev) => prev ? prev + '\n\n' + res.data.text : res.data.text);
    } catch (e) {
      console.error("Failed to parse PDF", e);
      alert("Failed to parse PDF. Please ensure it is a valid PDF document.");
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const handleCreateGoalAndAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalTitle || !userProfile) return;

    setIsAnalyzing(true);
    setGapResult(null);
    try {
      // 1. Create the Goal
      const goalRes = await api.post('/goals/', {
        title: goalTitle,
        description: goalDescription,
        status: "active"
      });
      const goalId = goalRes.data.id;

      // 2. Run Reality Gap Analysis
      const gapRes = await api.post('/analysis/gap', {
        goal_id: goalId,
        user_profile: {
          background: userProfile,
          skills: []
        }
      });
      
      setGapResult(gapRes.data);
    } catch (e) {
      console.error("Setup failed", e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <main className="flex-1 p-margin-mobile md:p-margin-desktop w-full max-w-container-max mx-auto flex flex-col gap-stack-gap-lg md:ml-64 overflow-y-auto h-screen">
      <header className="flex flex-col gap-stack-gap-sm mb-4">
        <h2 className="font-headline-lg-mobile md:font-display-lg text-headline-lg-mobile md:text-display-lg text-on-surface flex items-center gap-3">
          <span className="material-symbols-outlined text-4xl text-on-surface-variant">settings</span>
          System Initialization
        </h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          Define your target trajectory and current state to calibrate the OS.
        </p>
      </header>

      <div className="glass-panel rounded-2xl p-8 border border-white/10 max-w-3xl">
        <form onSubmit={handleCreateGoalAndAnalyze} className="flex flex-col gap-6">
          <div>
            <label className="block font-label-md text-label-md text-on-surface mb-2">Primary Goal</label>
            <input 
              required
              type="text" 
              value={goalTitle}
              onChange={(e) => setGoalTitle(e.target.value)}
              placeholder="e.g. Become a Senior AI Engineer"
              className="w-full bg-surface-container-low border border-white/10 rounded-xl p-4 text-on-surface focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-label-md text-label-md text-on-surface mb-2">Goal Details / Context</label>
            <textarea 
              value={goalDescription}
              onChange={(e) => setGoalDescription(e.target.value)}
              placeholder="Why this goal? What's the timeline?"
              className="w-full bg-surface-container-low border border-white/10 rounded-xl p-4 text-on-surface focus:border-primary focus:outline-none min-h-[100px]"
            />
          </div>

          <div className="border-t border-white/10 pt-6">
            <div className="flex justify-between items-start mb-3">
              <div>
                <label className="block font-label-md text-label-md text-on-surface mb-1">Current Reality (User Profile)</label>
                <p className="text-sm text-on-surface-variant">Paste your resume, skills, or current status here so the AI can calculate your Reality Gap.</p>
              </div>
              <div>
                <input 
                  type="file" 
                  id="resume-upload" 
                  accept=".pdf,application/pdf" 
                  className="hidden" 
                  onChange={handleFileUpload} 
                />
                <label 
                  htmlFor="resume-upload" 
                  className={`cursor-pointer bg-surface-container-high hover:bg-surface-bright text-on-surface border border-white/10 px-4 py-2 rounded-lg font-label-md flex items-center gap-2 transition-colors whitespace-nowrap ${isUploading ? 'opacity-50 pointer-events-none' : ''}`}
                >
                  {isUploading ? <span className="material-symbols-outlined animate-spin text-[18px]">sync</span> : <span className="material-symbols-outlined text-[18px]">upload_file</span>}
                  {isUploading ? 'Parsing...' : 'Upload PDF'}
                </label>
              </div>
            </div>
            <textarea 
              required
              value={userProfile}
              onChange={(e) => setUserProfile(e.target.value)}
              placeholder="I am currently a frontend developer with 3 years of React experience. I know basic Python but no machine learning..."
              className="w-full bg-surface-container-low border border-white/10 rounded-xl p-4 text-on-surface focus:border-primary focus:outline-none min-h-[150px]"
            />
          </div>

          <button 
            type="submit"
            disabled={isAnalyzing}
            className="w-full bg-primary text-on-primary font-label-md text-label-md py-4 rounded-xl disabled:opacity-50 hover:bg-primary/90 transition-colors flex justify-center items-center gap-2 mt-4"
          >
            {isAnalyzing ? (
              <><span className="material-symbols-outlined animate-spin">sync</span> Calibrating Reality Gap...</>
            ) : (
              <><span className="material-symbols-outlined">analytics</span> Initialize Goal & Analyze Gap</>
            )}
          </button>
        </form>
      </div>

      {gapResult && (
        <div className="bg-surface-container-high border border-white/10 rounded-xl p-6 mt-6 max-w-3xl">
          <h3 className="font-headline-md text-headline-md text-on-surface mb-4">Reality Gap Analysis</h3>
          <div className="flex items-center gap-4 mb-6">
             <div className="w-16 h-16 rounded-full border-4 border-error flex items-center justify-center font-display-lg text-error">
               {gapResult.gap_score}
             </div>
             <div>
               <p className="font-label-md text-on-surface">Gap Score (1-100)</p>
               <p className="text-sm text-on-surface-variant">Higher score = larger gap.</p>
             </div>
          </div>
          <div className="space-y-4">
             <div>
               <h4 className="font-label-md text-tertiary">Missing Skills</h4>
               <ul className="list-disc pl-5 text-on-surface-variant">
                 {gapResult.missing_skills?.map((s: string, i: number) => <li key={i}>{s}</li>)}
               </ul>
             </div>
             <div>
               <h4 className="font-label-md text-secondary">AI Recommendation</h4>
               <p className="text-on-surface-variant">{gapResult.recommendation}</p>
             </div>
          </div>
        </div>
      )}
    </main>
  );
};
