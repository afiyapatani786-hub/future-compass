
import React, { useState } from 'react';
import { UserData } from '../types';

interface OnboardingProps {
  onComplete: (data: UserData) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [data, setData] = useState<UserData>({
    name: '',
    age: '',
    currentStage: 'Student',
    confusion: '',
    intent: 'Career clarity'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(data);
  };

  return (
    <div className="max-w-xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-serif">Welcome to Clarity</h2>
        <p className="text-slate-400 font-light">Before we begin the interview, tell us where you are standing.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-slate-500">Your Name (Optional)</label>
            <input 
              type="text" 
              value={data.name}
              onChange={e => setData({...data, name: e.target.value})}
              placeholder="How should I address you?"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-white/20 outline-none transition-all placeholder:text-slate-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-slate-500">Current Stage</label>
              <select 
                value={data.currentStage}
                onChange={e => setData({...data, currentStage: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-white/20 outline-none transition-all appearance-none"
              >
                <option value="Student">Student</option>
                <option value="Working">Working Professional</option>
                <option value="Exploring">Exploring / Gap Year</option>
                <option value="Founder">Founder / Entrepreneur</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-slate-500">Primary Goal</label>
              <select 
                value={data.intent}
                onChange={e => setData({...data, intent: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-white/20 outline-none transition-all appearance-none"
              >
                <option value="Career clarity">Career Clarity</option>
                <option value="Business ideas">New Business Ideas</option>
                <option value="Income growth">Income Optimization</option>
                <option value="Life discipline">Habits & Discipline</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-slate-500">Your Biggest Confusion</label>
            <textarea 
              value={data.confusion}
              onChange={e => setData({...data, confusion: e.target.value})}
              placeholder="e.g. I feel stuck in my current role and don't know my next move."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-white/20 outline-none transition-all placeholder:text-slate-600 min-h-[100px]"
            />
          </div>
        </div>

        <button 
          type="submit"
          className="w-full py-4 bg-white text-black font-medium rounded-xl hover:bg-slate-200 transition-colors"
        >
          Begin Mentor Interview
        </button>
      </form>
    </div>
  );
};

export default Onboarding;
