import { ai } from "./gemini.service.js";
import {
    questionExtractionSchema,
    QuestionExtractionResult,
} from "../schemas/question.schema.js";

export async function extractQuestions(
    file: Express.Multer.File
): Promise<QuestionExtractionResult> {
    const prompt = `
You are an assessment question-paper extraction system.

Analyze the uploaded question paper and extract EVERY question.

Rules:

1. Preserve the original printed question numbering exactly.
   Examples:
   "1"
   "2"
   "11(a)"
   "11(b)"
   "Section A - 1"

2. Treat labelled sub-parts as separate questions.
   For example:
   11(a)
   11(b)
   must be returned as two different question objects.

3. Preserve the exact printed order of the questions.

4. Do not invent questions.

5. Ignore:
   - headers
   - footers
   - page numbers
   - instructions that are not questions

6. If marks are visible, extract them.
   Otherwise return null.

7. "page" must refer to the page where the question begins.

8. "order" must be sequential:
   1, 2, 3, 4...

9. Generate a stable simple id such as:
   q1
   q2
   q3a
   q3b

Return every question found in the paper.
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
                    questions: {
                        type: "array",

                        items: {
                            type: "object",

                            properties: {
                                id: {
                                    type: "string",
                                },

                                number: {
                                    type: "string",
                                },

                                text: {
                                    type: "string",
                                },

                                order: {
                                    type: "integer",
                                },

                                page: {
                                    type: "integer",
                                },

                                marks: {
                                    type: ["number", "null"],
                                },
                            },

                            required: [
                                "id",
                                "number",
                                "text",
                                "order",
                                "page",
                                "marks",
                            ],
                        },
                    },
                },

                required: ["questions"],
            },
        },
    });

    if (!response.text) {
        throw new Error("Gemini returned an empty response");
    }

    const parsed = JSON.parse(response.text);

    return questionExtractionSchema.parse(parsed);
}