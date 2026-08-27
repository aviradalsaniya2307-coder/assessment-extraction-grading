export type MappingStatus =
  | "answered"
  | "unanswered"
  | "uncertain";

export interface QuestionAnswerMapping {
  questionId: string;
  questionNumber: string;

  status: MappingStatus;

  answerId: string | null;

  confidence: number | null;

  matchedBy:
    | "question-number"
    | "ai-semantic"
    | "none";
}

export interface MappingResult {
  mappings: QuestionAnswerMapping[];

  unmatchedAnswers: string[];
}