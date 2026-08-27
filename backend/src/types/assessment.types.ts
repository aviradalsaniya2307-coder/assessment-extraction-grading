export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Question {
  id: string;

  number: string;

  text: string;

  order: number;

  page: number;

  marks?: number;
}

export interface AnswerRegion {
  page: number;

  boundingBox: BoundingBox;
}

export interface StudentAnswer {
  id: string;

  detectedQuestionNumber: string | null;

  text: string;

  regions: AnswerRegion[];

  confidence: number;
}

export type MappingStatus =
  | "answered"
  | "unanswered"
  | "uncertain";

export interface QuestionAnswerMapping {
  questionId: string;

  status: MappingStatus;

  answerId: string | null;

  confidence: number | null;
}