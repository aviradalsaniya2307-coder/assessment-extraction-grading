import { ai } from "./gemini.service.js";
import { gradingSchema } from "../schemas/grading.schema.js";
import { calculateGradingSummary } from "../utils/grading-summary.js";
import { sanitizeGrades } from "../utils/validate-grades.js";

interface Question {
  id: string;
  number: string;
  text: string;
  marks?: number | null;
}

interface Answer {
  id: string;
  text: string;
}

interface Mapping {
  questionId: string;
  questionNumber: string;

  status:
  | "answered"
  | "unanswered"
  | "uncertain";

  answerId: string | null;
}

export async function gradeAssessment(
  questions: Question[],
  answers: Answer[],
  mappings: Mapping[]
) {
  const gradingInput = questions.map((question) => {
    const mapping = mappings.find(
      (item) => item.questionId === question.id
    );

    const answer = mapping?.answerId
      ? answers.find(
        (item) => item.id === mapping.answerId
      )
      : null;

    return {
      questionId: question.id,
      questionNumber: question.number,
      question: question.text,

      maxMarks: question.marks ?? null,

      mappingStatus:
        mapping?.status ?? "unanswered",

      answerId: answer?.id ?? null,

      studentAnswer:
        answer?.text ?? null,
    };
  });

  const prompt = `
You are grading a student's exam answers.

Grade only using the information provided.

Assessment data:

${JSON.stringify(gradingInput, null, 2)}

Rules:

1. Grade each question independently.

2. If there is no student answer:
   status = "unanswered"
   awardedMarks = 0
   isCorrect = false

3. If maxMarks is available:
   awardedMarks must be between 0 and maxMarks.

4. If maxMarks is NOT available:
   awardedMarks = null
   maxMarks = null

   You may still provide:
   - isCorrect
   - feedback

5. Do not invent an official marking scheme.

6. Evaluate whether the student's answer reasonably
   addresses the question.

7. For partially correct answers, award partial marks
   when marks are available.

8. Keep feedback concise and useful to a teacher/student.

9. Do not punish minor handwriting/transcription errors
   unless they change the meaning.

10. If the answer cannot reasonably be graded from the
    available information:
    status = "not-gradable"

11. totalPossible must only include questions where
    maxMarks is known.

12. totalAwarded must only sum awarded marks where
    marks are available.

13. Calculate percentage only when totalPossible > 0.

14. Preserve every questionId exactly.

Return a grade entry for every question.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",

    contents: prompt,

    config: {
      responseMimeType: "application/json",

      responseSchema: {
        type: "object",

        properties: {
          grades: {
            type: "array",

            items: {
              type: "object",

              properties: {
                questionId: {
                  type: "string",
                },

                answerId: {
                  type: ["string", "null"],
                },

                status: {
                  type: "string",
                  enum: [
                    "graded",
                    "unanswered",
                    "not-gradable",
                  ],
                },

                awardedMarks: {
                  type: ["number", "null"],
                },

                maxMarks: {
                  type: ["number", "null"],
                },

                isCorrect: {
                  type: ["boolean", "null"],
                },

                feedback: {
                  type: ["string", "null"],
                },
              },

              required: [
                "questionId",
                "answerId",
                "status",
                "awardedMarks",
                "maxMarks",
                "isCorrect",
                "feedback",
              ],
            },
          },

          summary: {
            type: "object",

            properties: {
              totalAwarded: {
                type: "number",
              },

              totalPossible: {
                type: "number",
              },

              percentage: {
                type: ["number", "null"],
              },

              answeredCount: {
                type: "integer",
              },

              unansweredCount: {
                type: "integer",
              },

              overallFeedback: {
                type: "string",
              },
            },

            required: [
              "totalAwarded",
              "totalPossible",
              "percentage",
              "answeredCount",
              "unansweredCount",
              "overallFeedback",
            ],
          },
        },

        required: ["grades", "summary"],
      },
    },
  });

  if (!response.text) {
    throw new Error(
      "Gemini returned empty grading result"
    );
  }

  const parsed = gradingSchema.parse(
    JSON.parse(response.text)
  );

  const grades = sanitizeGrades(
    parsed.grades
  );
  const summary = calculateGradingSummary(
    grades,
    parsed.summary.overallFeedback
  );

  return {
    grades,
    summary,
  };
}