export interface QuestionGrade {
  questionId: string;
  answerId: string | null;

  status: "graded" | "unanswered" | "not-gradable";

  awardedMarks: number | null;
  maxMarks: number | null;

  isCorrect: boolean | null;

  feedback: string | null;
}

export interface GradingSummary {
  totalAwarded: number;
  totalPossible: number;

  percentage: number | null;

  answeredCount: number;
  unansweredCount: number;

  overallFeedback: string;
}

export interface GradingResult {
  grades: QuestionGrade[];
  summary: GradingSummary;
}