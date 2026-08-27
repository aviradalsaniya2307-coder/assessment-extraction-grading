export interface Question {
  id: string;
  number: string;
  text: string;
  order: number;
  page: number;
  marks: number | null;
}

export interface AnswerRegion {
  /*
   * Page numbers start from 1.
   *
   * For JPG / PNG / WEBP:
   * page should normally be 1.
   */
  page: number;

  /*
   * Gemini normalized bounding box:
   *
   * [yMin, xMin, yMax, xMax]
   *
   * All values:
   * 0 → 1000
   */
  box_2d: [
    number,
    number,
    number,
    number
  ];
}

export interface StudentAnswer {
  id: string;

  detectedQuestionNumber:
    | string
    | null;

  text: string;

  confidence: number;

  regions: AnswerRegion[];
}

export interface Mapping {
  questionId: string;

  questionNumber: string;

  status:
    | "answered"
    | "unanswered"
    | "uncertain";

  answerId: string | null;

  confidence: number | null;

  matchedBy:
    | "question-number"
    | "ai-semantic"
    | "none";
}

export interface QuestionGrade {
  questionId: string;

  answerId: string | null;

  status:
    | "graded"
    | "unanswered"
    | "not-gradable";

  awardedMarks: number | null;

  maxMarks: number | null;

  isCorrect: boolean | null;

  feedback: string | null;
}

export interface GradingResult {
  grades: QuestionGrade[];

  summary: {
    totalAwarded: number;
    totalPossible: number;

    percentage: number | null;

    answeredCount: number;
    unansweredCount: number;

    overallFeedback: string;
  };
}

export interface AssessmentData {
  questions: Question[];

  answers: StudentAnswer[];

  mappings: Mapping[];

  unmatchedAnswers: string[];

  unmatchedContent: unknown[];

  grading: GradingResult | null;
}