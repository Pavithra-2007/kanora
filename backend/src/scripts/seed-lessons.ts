import { connectDatabase } from '../config/database.js';
import { n5Lessons } from '../content/n5-lessons.js';
import { LessonModel } from '../models/Lesson.js';

try {
  await connectDatabase();
  for (const lesson of n5Lessons) {
    await LessonModel.updateOne(
      { slug: lesson.slug },
      { $set: { ...lesson, published: true } },
      { upsert: true, runValidators: true },
    );
  }
  console.info(`Published ${n5Lessons.length} KANORA N5 starter lessons.`);
} catch (error) {
  console.error('Could not seed the KANORA lessons.', error instanceof Error ? error.name : 'UnknownError');
  process.exitCode = 1;
} finally {
  const mongoose = await import('mongoose');
  await mongoose.default.disconnect();
}
