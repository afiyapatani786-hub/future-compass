
export type AppStage = 'landing' | 'onboarding' | 'chat' | 'analysis' | 'results' | 'philosophy' | 'methodology' | 'pricing' | 'contact';

export interface UserData {
  name: string;
  age: string;
  currentStage: string;
  confusion: string;
  intent: string;
}

export type PersonalityType = 'Thinker' | 'Creator' | 'Builder' | 'Healer' | 'Visionary';

export interface RoadmapStep {
  title: string;
  tasks: string[];
}

export interface Direction {
  id: string;
  title: string;
  description: string;
  skills: string[];
  horizon: 'Short' | 'Medium' | 'Long';
  earningPotential: 'Low' | 'Medium' | 'High';
  risk: 'Low' | 'Moderate' | 'High';
  successProbability: string;
  roadmap: {
    thirtyDay: RoadmapStep;
    ninetyDay: RoadmapStep;
    sixMonth: RoadmapStep;
    habits: string[];
    resources: string[];
  };
}

export interface PersonalityProfile {
  primary: PersonalityType;
  secondary: PersonalityType;
  strengths: string[];
  riskTolerance: string;
  disciplineLevel: string;
  learningStyle: string;
  executionStyle: string;
}

export interface Message {
  id: string;
  role: 'ai' | 'user';
  text: string;
}
