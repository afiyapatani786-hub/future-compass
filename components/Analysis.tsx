
import React, { useState, useEffect } from 'react';
import { UserData, Message, PersonalityProfile, Direction, PersonalityType } from '../types';

interface AnalysisProps {
  userData: UserData;
  messages: Message[];
  onComplete: (p: PersonalityProfile, d: Direction[]) => void;
}

const Analysis: React.FC<AnalysisProps> = ({ userData, messages, onComplete }) => {
  const [step, setStep] = useState(0);
  const loadingSteps = [
    "Analyzing semantic patterns...",
    "Mapping core drivers...",
    "Correlating constraints with market opportunities...",
    "Synthesizing future trajectories...",
    "Generating personalized action roadmaps..."
  ];

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      if (current < loadingSteps.length - 1) {
        current++;
        setStep(current);
      } else {
        clearInterval(interval);
        // Mocking the generation of profile and directions
        generateResults();
      }
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  const generateResults = () => {
    // Basic logic to pick personality based on userData.intent
    const map: Record<string, PersonalityType> = {
      'Career clarity': 'Thinker',
      'Business ideas': 'Visionary',
      'Income growth': 'Builder',
      'Life discipline': 'Builder'
    };

    const primary = map[userData.intent] || 'Thinker';
    const profile: PersonalityProfile = {
      primary,
      secondary: 'Creator',
      strengths: ["Strategic Clarity", "Resource Optimization", "Resilient Implementation"],
      riskTolerance: "Moderate-High",
      disciplineLevel: "Developing",
      learningStyle: "Kinesthetic / Hands-on",
      executionStyle: "Iterative"
    };

    const directions: Direction[] = [
      {
        id: '1',
        title: primary === 'Visionary' ? "Venture Architect" : "Strategic Consultant",
        description: `Based on your desire for ${userData.intent} and your background as a ${userData.currentStage}, this path leverages your ability to see systems.`,
        skills: ["Market Analysis", "Operational Efficiency", "Public Communication"],
        horizon: 'Medium',
        earningPotential: 'High',
        risk: 'Moderate',
        successProbability: "74% (High Fit)",
        roadmap: {
          thirtyDay: { title: "Foundation", tasks: ["Audit current skill overlap", "Identify 3 key leverage points", "Daily knowledge deep-dive"] },
          ninetyDay: { title: "Implementation", tasks: ["Launch MVP or Portfolio site", "Secure first beta-partner", "Establish revenue baseline"] },
          sixMonth: { title: "Scaling", tasks: ["Automate core processes", "Build second-level network", "Phase out low-leverage tasks"] },
          habits: ["Morning Strategy Sprints", "Zero-Inbox Discipline", "Weekly Reflection"],
          resources: ["Industry-specific frameworks", "Systems thinking literature", "Foundational business theory"]
        }
      },
      {
        id: '2',
        title: primary === 'Visionary' ? "Specialized Creator" : "Niche Operations Expert",
        description: "A more conservative yet highly rewarding path that focuses on deep mastery rather than broad expansion.",
        skills: ["Technical Craft", "Client Management", "Personal Branding"],
        horizon: 'Short',
        earningPotential: 'Medium',
        risk: 'Low',
        successProbability: "88% (Safe Path)",
        roadmap: {
          thirtyDay: { title: "Mastery", tasks: ["Enroll in high-level certification", "Map out local competition", "Build referral engine"] },
          ninetyDay: { title: "Expansion", tasks: ["Standardize delivery model", "Increase rate by 15%", "Implement CRM"] },
          sixMonth: { title: "Sustainability", tasks: ["Transition to value-based pricing", "Hire part-time support", "Document everything"] },
          habits: ["Deep Work Blocks", "Daily Outbound Outreach", "Health-first Routine"],
          resources: ["Craft-specific mastery books", "Time management toolkits", "Negotiation training"]
        }
      }
    ];

    setTimeout(() => onComplete(profile, directions), 1000);
  };

  return (
    <div className="max-w-xl mx-auto pt-20 flex flex-col items-center justify-center space-y-12 animate-in fade-in duration-1000">
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 border-2 border-white/10 rounded-full"></div>
        <div className="absolute inset-0 border-t-2 border-blue-400 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
        </div>
      </div>
      
      <div className="text-center space-y-2">
        <h2 className="text-lg font-serif tracking-widest uppercase text-slate-400">Compass Analysis</h2>
        <p className="text-xl font-light text-slate-100 italic transition-all duration-500">
          {loadingSteps[step]}
        </p>
      </div>

      <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden max-w-xs">
        <div 
          className="h-full bg-blue-400 transition-all duration-500 ease-out" 
          style={{ width: `${((step + 1) / loadingSteps.length) * 100}%` }}
        ></div>
      </div>
    </div>
  );
};

export default Analysis;
