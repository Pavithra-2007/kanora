import { Schema, model } from 'mongoose';

const contentItemSchema = new Schema({
  id: { type: String, required: true },
  contentType: { type: String, enum: ['kana', 'phrase', 'vocabulary', 'grammar'], required: true },
  japaneseText: { type: String, required: true },
  reading: { type: String, required: true },
  romaji: { type: String, default: '' },
  englishMeaning: { type: String, required: true },
  exampleSentence: { type: String, default: '' },
  exampleReading: { type: String, default: '' },
  exampleTranslation: { type: String, default: '' },
  note: { type: String, default: '' },
  orderIndex: { type: Number, required: true },
}, { _id: false });

const exerciseSchema = new Schema({
  id: { type: String, required: true },
  type: { type: String, enum: ['mcq'], required: true },
  question: { type: String, required: true },
  options: { type: [String], required: true },
  answerIndex: { type: Number, required: true },
  explanation: { type: String, required: true },
  difficulty: { type: String, enum: ['easy', 'medium'], default: 'easy' },
  points: { type: Number, default: 10 },
}, { _id: false });

const referenceSchema = new Schema({
  id: { type: String, required: true },
  title: { type: String, required: true },
  publisher: { type: String, required: true },
  url: { type: String, required: true },
  usedFor: { type: String, required: true },
}, { _id: false });

const lessonSchema = new Schema({
  slug: { type: String, required: true, unique: true, index: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  level: { type: String, enum: ['N5', 'N4', 'N3', 'N2', 'N1'], required: true, index: true },
  category: { type: String, required: true },
  orderIndex: { type: Number, required: true, index: true },
  estimatedMinutes: { type: Number, required: true },
  learningObjectives: { type: [String], required: true },
  content: { type: [contentItemSchema], required: true },
  exercises: { type: [exerciseSchema], required: true },
  references: { type: [referenceSchema], required: true },
  published: { type: Boolean, default: true, index: true },
}, { timestamps: true, versionKey: false });

export const LessonModel = model('Lesson', lessonSchema);
