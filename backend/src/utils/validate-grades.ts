import type {
  QuestionGrade,
} from "../types/grading.types.js";

export function sanitizeGrades(
  grades: QuestionGrade[]
): QuestionGrade[] {
  return grades.map((grade) => {
    if (
      grade.awardedMarks === null ||
      grade.maxMarks === null
    ) {
      return grade;
    }

    return {
      ...grade,

      awardedMarks: Math.max(
        0,
        Math.min(
          grade.awardedMarks,
          grade.maxMarks
        )
      ),
    };
  });
}