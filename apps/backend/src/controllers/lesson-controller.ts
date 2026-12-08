import { Router, type Request, type Response } from 'express';
import { z } from 'zod';

import { LessonModel } from '../models/Lesson.js';
import { ApiError } from '../utils/errors.js';

const querySchema = z.object({
  level: z.enum(['N5', 'N4', 'N3', 'N2', 'N1']).default('N5'),
});

export const lessonRouter = Router();

lessonRouter.get('/', async (req: Request, res: Response) => {
  const parsed = querySchema.safeParse(req.query);
  if (!parsed.success) throw new ApiError(400, 'INVALID_LEVEL', 'Choose a JLPT level from N5 to N1.');

  const lessons = await LessonModel.find({ level: parsed.data.level, published: true })
    .select('slug title description level category orderIndex estimatedMinutes learningObjectives')
    .sort({ orderIndex: 1 })
    .lean();
  res.json({ lessons });
});

lessonRouter.get('/:slug', async (req: Request, res: Response) => {
  const lesson = await LessonModel.findOne({ slug: req.params.slug, published: true }).lean();
  if (!lesson) throw new ApiError(404, 'LESSON_NOT_FOUND', 'We could not find that lesson.');
  res.json({ lesson });
});
