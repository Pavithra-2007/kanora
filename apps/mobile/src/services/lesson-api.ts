import { apiClient } from './auth-api';

export type LessonSummary = {
  slug: string;
  title: string;
  description: string;
  level: string;
  category: string;
  orderIndex: number;
  estimatedMinutes: number;
  learningObjectives: string[];
};

export type LessonContentItem = {
  id: string;
  contentType: 'kana' | 'phrase' | 'vocabulary' | 'grammar';
  japaneseText: string;
  reading: string;
  romaji: string;
  englishMeaning: string;
  exampleSentence: string;
  exampleReading: string;
  exampleTranslation: string;
  note: string;
  orderIndex: number;
};

export type LessonExercise = {
  id: string;
  type: 'mcq';
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  difficulty: string;
  points: number;
};

export type LessonReference = {
  id: string;
  title: string;
  publisher: string;
  url: string;
  usedFor: string;
};

export type LessonDetail = LessonSummary & {
  content: LessonContentItem[];
  exercises: LessonExercise[];
  references: LessonReference[];
};

export async function fetchLessons(level = 'N5') {
  const { data } = await apiClient.get<{ lessons: LessonSummary[] }>('/lessons', { params: { level } });
  return data.lessons;
}

export async function fetchLesson(slug: string) {
  const { data } = await apiClient.get<{ lesson: LessonDetail }>(`/lessons/${encodeURIComponent(slug)}`);
  return data.lesson;
}
