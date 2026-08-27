import type {
  QuestionGrade,
  GradingSummary,
} from "../types/grading.types.js";

export function calculateGradingSummary(
  grades: QuestionGrade[],
  overallFeedback: string
): GradingSummary {
  let totalAwarded = 0;
  let totalPossible = 0;

  let answeredCount = 0;
  let unansweredCount = 0;

  for (const grade of grades) {
    if (grade.status === "unanswered") {
      unansweredCount++;
    } else {
      answeredCount++;
    }

    if (
      grade.awardedMarks !== null &&
      grade.maxMarks !== null
    ) {
      totalAwarded += grade.awardedMarks;
      totalPossible += grade.maxMarks;
    }
  }

  const percentage =
    totalPossible > 0
      ? Number(
          (
            (totalAwarded / totalPossible) *
            100
          ).toFixed(2)
        )
      : null;

  return {
    totalAwarded,
    totalPossible,
    percentage,
    answeredCount,
    unansweredCount,
    overallFeedback,
  };
}