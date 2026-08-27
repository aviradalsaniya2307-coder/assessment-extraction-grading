import { z } from "zod";

export const questionSchema = z.object({
  id: z.string(),
  number: z.string(),
  text: z.string(),
  order: z.number().int(),
  page: z.number().int(),
  marks: z.number().nullable(),
});

export const questionExtractionSchema = z.object({
  questions: z.array(questionSchema),
});

export type QuestionExtractionResult = z.infer<
  typeof questionExtractionSchema
>;