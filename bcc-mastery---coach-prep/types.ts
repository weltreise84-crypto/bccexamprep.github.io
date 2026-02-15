
export interface Question {
  id: string;
  category: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  connectingQuestion?: string; // New field for reflective follow-ups
}

export interface Flashcard {
  id: string;
  category: string;
  front: string;
  back: string;
}

export interface CoachingScenario {
  id: string;
  category: string;
  title: string;
  vignette: string;
  keyCompetencies: string[];
  expertResolution: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum AppTab {
  DASHBOARD = 'dashboard',
  SCENARIOS = 'scenarios',
  QUIZ = 'quiz',
  FLASHCARDS = 'flashcards',
  AI_COACH = 'ai_coach'
}

export const BCC_CATEGORIES = [
  "Screening and Orientation",
  "Research and Evaluation",
  "Coaching Skills",
  "Ethics and Professional Responsibility",
  "Work Environment & Life Dynamics"
];
