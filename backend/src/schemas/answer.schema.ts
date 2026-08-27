import { z } from "zod";

export const answerRegionSchema = z.object({
  page: z.number().int().positive(),

  box_2d: z
    .array(z.number().int().min(0).max(1000))
    .length(4),
});

export const studentAnswerSchema = z.object({
  id: z.string(),

  detectedQuestionNumber: z.string().nullable(),

  text: z.string(),

  regions: z.array(answerRegionSchema),

  confidence: z.number().min(0).max(1),
});

export const answerExtractionSchema = z.object({
  answers: z.array(studentAnswerSchema),

  unmatchedContent: z.array(
    z.object({
      text: z.string(),
      page: z.number().int().positive(),

      box_2d: z
        .array(z.number().int().min(0).max(1000))
        .length(4),
    })
  ),
});

export type AnswerExtractionResult = z.infer<
  typeof answerExtractionSchema
>;