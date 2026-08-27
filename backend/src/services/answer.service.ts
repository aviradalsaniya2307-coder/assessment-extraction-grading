import { ai } from "./gemini.service.js";
import {
  answerExtractionSchema,
  AnswerExtractionResult,
} from "../schemas/answer.schema.js";

export async function extractAnswers(
  file: Express.Multer.File
): Promise<AnswerExtractionResult> {
  const prompt = `
You are analyzing a student's handwritten examination answer sheet.

Your job is to identify every distinct answer written by the student.

For each answer:

1. Detect the question number written or implied by the student.
   Examples:
   "1"
   "Q2"
   "2(a)"
   "11 b"
   "Ans 5"

2. Normalize obvious formatting variations:
   "11 a" -> "11(a)"
   "Q5" -> "5"
   "Ans 3(b)" -> "3(b)"

3. Transcribe the student's handwritten answer as accurately as possible.

4. Return every physical handwritten region belonging to that answer.

5. Bounding boxes MUST use:
   [ymin, xmin, ymax, xmax]

6. Bounding-box coordinates MUST be normalized from 0 to 1000.

7. Include the page number for every region.

8. If one answer continues onto another page,
   return multiple regions for the SAME answer.

9. Do NOT merge answers to different questions.

10. Students may answer questions out of order.
    Never assume page order equals question order.

11. If handwriting cannot confidently be connected to a question,
    set detectedQuestionNumber to null.

12. If there is content that does not belong to any identifiable answer,
    return it inside unmatchedContent.

13. The bounding box should cover ONLY the actual answer area,
    not the entire page.

14. Do not include:
    - printed headers
    - page numbers
    - teacher annotations
    - margins
    - blank space

15. confidence must be between 0 and 1 and represent confidence in the
    question-number association.

Important:
The exact physical answer region is critical because these coordinates
will be used to highlight the student's answer in the UI.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",

    contents: [
      {
        role: "user",

        parts: [
          {
            text: prompt,
          },

          {
            inlineData: {
              mimeType: file.mimetype,
              data: file.buffer.toString("base64"),
            },
          },
        ],
      },
    ],

    config: {
      responseMimeType: "application/json",

      responseSchema: {
        type: "object",

        properties: {
          answers: {
            type: "array",

            items: {
              type: "object",

              properties: {
                id: {
                  type: "string",
                },

                detectedQuestionNumber: {
                  type: ["string", "null"],
                },

                text: {
                  type: "string",
                },

                confidence: {
                  type: "number",
                },

                regions: {
                  type: "array",

                  items: {
                    type: "object",

                    properties: {
                      page: {
                        type: "integer",
                      },

                      box_2d: {
                        type: "array",
                        items: {
                          type: "integer",
                        },
                        minItems: 4,
                        maxItems: 4,
                      },
                    },

                    required: ["page", "box_2d"],
                  },
                },
              },

              required: [
                "id",
                "detectedQuestionNumber",
                "text",
                "confidence",
                "regions",
              ],
            },
          },

          unmatchedContent: {
            type: "array",

            items: {
              type: "object",

              properties: {
                text: {
                  type: "string",
                },

                page: {
                  type: "integer",
                },

                box_2d: {
                  type: "array",
                  items: {
                    type: "integer",
                  },
                  minItems: 4,
                  maxItems: 4,
                },
              },

              required: ["text", "page", "box_2d"],
            },
          },
        },

        required: ["answers", "unmatchedContent"],
      },
    },
  });

  if (!response.text) {
    throw new Error("Gemini returned an empty answer extraction");
  }

  const parsed = JSON.parse(response.text);

  return answerExtractionSchema.parse(parsed);
}