export interface Word {
  term: string;
  pronunciation: string;
  definition: string;
  exampleSentence: string;
  exampleTranslation: string; // Helpful for context
}

export enum MasteryLevel {
  New = 0,
  Learning = 1,
  Reviewing = 2,
  Mastered = 3,
}

export interface WordProgress {
  term: string;
  level: MasteryLevel;
  nextReviewDate: number; // Timestamp
  lastReviewed: number; // Timestamp
}

export type Topic = '托福 (TOEFL)' | '雅思 (IELTS)' | '研究生考试英语' | '日常对话' | '旅游出行' | '科技互联网' | '学术英语';

export interface AppState {
  currentView: 'dashboard' | 'learning';
  selectedTopic: Topic | null;
}