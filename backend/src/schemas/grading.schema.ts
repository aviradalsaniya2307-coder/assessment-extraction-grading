import { z } from "zod";

export const questionGradeSchema = z.object({
  questionId: z.string(),

  answerId: z.string().nullable(),

  status: z.enum([
    "graded",
    "unanswered",
    "not-gradable",
  ]),

  awardedMarks: z.number().min(0).nullable(),

  maxMarks: z.number().min(0).nullable(),

  isCorrect: z.boolean().nullable(),

  feedback: z.string().nullable(),
});

export const gradingSchema = z.object({
  grades: z.array(questionGradeSchema),

  summary: z.object({
    totalAwarded: z.number().min(0),
    totalPossible: z.number().min(0),

    percentage: z.number().min(0).max(100).nullable(),

    answeredCount: z.number().int().min(0),
    unansweredCount: z.number().int().min(0),

    overallFeedback: z.string(),
  }),
});

export type GradingResultSchema = z.infer<
  typeof gradingSchema
>;