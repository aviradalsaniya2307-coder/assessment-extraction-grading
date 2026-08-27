import { ai } from "./gemini.service.js";

interface Question {
  id: string;
  number: string;
  text: string;
}

interface StudentAnswer {
  id: string;
  text: string;
}

export async function semanticMapAnswers(
  questions: Question[],
  answers: StudentAnswer[]
) {
  if (!answers.length || !questions.length) {
    return [];
  }

  const prompt = `
You are mapping student examination answers
to questions from a question paper.

Questions:
${JSON.stringify(questions, null, 2)}

Unmatched student answers:
${JSON.stringify(answers, null, 2)}

For every student answer:

1. Determine whether the answer clearly corresponds
   to one of the provided questions.

2. Use semantic meaning, not page order.

3. Never assume answers are written in question order.

4. Do not force a match.

5. If no question clearly matches,
   return questionId as null.

6. confidence must be between 0 and 1.

7. Only return high confidence when the answer content
   clearly relates to the question.

Return one mapping entry for every student answer.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",

    contents: prompt,

    config: {
      responseMimeType: "application/json",

      responseSchema: {
        type: "object",

        properties: {
          mappings: {
            type: "array",

            items: {
              type: "object",

              properties: {
                answerId: {
                  type: "string",
                },

                questionId: {
                  type: ["string", "null"],
                },

                confidence: {
                  type: "number",
                },
              },

              required: [
                "answerId",
                "questionId",
                "confidence",
              ],
            },
          },
        },

        required: ["mappings"],
      },
    },
  });

  if (!response.text) {
    throw new Error(
      "Gemini returned empty semantic mapping"
    );
  }

  return JSON.parse(response.text).mappings;
}