
import { PersonalityType, Direction } from './types';

export const INTERVIEW_QUESTIONS = [
  {
    stage: 'Self Reflection',
    question: "Think back to a moment where you felt truly effective and in your element. What were you doing?",
  },
  {
    stage: 'Skills & Strengths',
    question: "On a scale of 1-10, how comfortable are you with ambiguity and making decisions with incomplete information?",
  },
  {
    stage: 'Reality Check',
    question: "If all your basic financial needs were met for 2 years, what problem in the world would you try to solve first?",
  },
  {
    stage: 'Constraints',
    question: "What is currently your biggest non-negotiable? (e.g., location, time freedom, social impact)",
  },
  {
    stage: 'The Future',
    question: "When you look 10 years ahead, do you see yourself managing people, building systems, or creating original work?",
  }
];

export const PERSONALITY_TRAITS: Record<PersonalityType, { description: string, strengths: string[] }> = {
  Thinker: {
    description: "You excel at synthesis and logic. You see patterns others miss.",
    strengths: ["Strategic Planning", "Complex Analysis", "Objective Decision Making"]
  },
  Creator: {
    description: "You are driven by the need to bring original ideas into the world.",
    strengths: ["Innovation", "Communication", "Aesthetic Intelligence"]
  },
  Builder: {
    description: "You thrive on implementation. You turn abstract ideas into concrete systems.",
    strengths: ["Operations", "Persistence", "Structural Thinking"]
  },
  Healer: {
    description: "Your focus is on the human element, empathy, and growth of others.",
    strengths: ["Emotional Intelligence", "Counseling", "Community Building"]
  },
  Visionary: {
    description: "You see the 'What If' and can inspire others toward a shared future.",
    strengths: ["Future-Casting", "Public Speaking", "Risk Management"]
  }
};
