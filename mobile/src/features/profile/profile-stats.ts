import type { KanaUnitProgress } from '@/store/kana-progress-store';

type Completion = { completed: boolean; completedAt?: string };

function localDayKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function calculateLearningStats(progress: Record<string, Completion & Partial<KanaUnitProgress>>, now = new Date()) {
  const completed = Object.values(progress).filter((unit) => unit.completed);
  const validDates = completed
    .map((unit) => unit.completedAt ? new Date(unit.completedAt) : null)
    .filter((date): date is Date => date !== null && !Number.isNaN(date.getTime()));
  const completedDayKeys = new Set(validDates.map(localDayKey));
  const todayKey = localDayKey(now);
  const todayProgress = completed.filter((unit) => unit.completedAt && localDayKey(new Date(unit.completedAt)) === todayKey).length;
  const sevenDaysAgo = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6);
  const weeklyProgress = completed.filter((unit) => {
    if (!unit.completedAt) return false;
    const date = new Date(unit.completedAt);
    return !Number.isNaN(date.getTime()) && date >= sevenDaysAgo && date <= now;
  }).length;

  let streak = 0;
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!completedDayKeys.has(todayKey)) cursor.setDate(cursor.getDate() - 1);
  while (completedDayKeys.has(localDayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  const correct = Object.values(progress).reduce((total, unit) => total + (unit.correctAnswers ?? 0), 0);
  const incorrect = Object.values(progress).reduce((total, unit) => total + (unit.incorrectAnswers ?? 0), 0);
  const answered = correct + incorrect;

  return {
    completedUnits: completed.length,
    totalUnits: Object.keys(progress).length,
    todayProgress,
    weeklyProgress,
    streak,
    correctAnswers: correct,
    incorrectAnswers: incorrect,
    accuracy: answered ? Math.round((correct / answered) * 100) : null,
  };
}
