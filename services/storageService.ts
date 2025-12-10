import { WordProgress, MasteryLevel } from '../types';

const STORAGE_KEY = 'memoria_progress_v1';

export const getProgress = (): Record<string, WordProgress> => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch (e) {
    console.error("Failed to load progress", e);
    return {};
  }
};

export const saveProgress = (term: string, performance: 'fail' | 'hard' | 'good' | 'easy') => {
  const allProgress = getProgress();
  const current = allProgress[term] || {
    term,
    level: MasteryLevel.New,
    nextReviewDate: Date.now(),
    lastReviewed: 0,
  };

  let newLevel = current.level;
  let nextReviewDays = 1;

  // Simple Spaced Repetition Logic
  switch (performance) {
    case 'fail':
      newLevel = MasteryLevel.Learning;
      nextReviewDays = 0; // Review immediately/today
      break;
    case 'hard':
      newLevel = MasteryLevel.Learning;
      nextReviewDays = 1;
      break;
    case 'good':
      newLevel = Math.min(newLevel + 1, MasteryLevel.Mastered);
      nextReviewDays = 3;
      break;
    case 'easy':
      newLevel = Math.min(newLevel + 2, MasteryLevel.Mastered);
      nextReviewDays = 7;
      break;
  }

  const updated: WordProgress = {
    term,
    level: newLevel,
    lastReviewed: Date.now(),
    nextReviewDate: Date.now() + (nextReviewDays * 24 * 60 * 60 * 1000),
  };

  allProgress[term] = updated;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(allProgress));
};

export const getStats = () => {
  const all = Object.values(getProgress());
  return {
    totalLearned: all.length,
    mastered: all.filter(w => w.level === MasteryLevel.Mastered).length,
    toReview: all.filter(w => w.nextReviewDate <= Date.now()).length
  };
};