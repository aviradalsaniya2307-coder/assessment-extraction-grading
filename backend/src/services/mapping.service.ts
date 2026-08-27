import { normalizeQuestionNumber } from "../utils/question-number.js";
import { semanticMapAnswers } from "./semantic-mapping.service.js";

interface Question {
  id: string;
  number: string;
  text: string;
  order: number;
  page: number;
  marks?: number | null;
}

interface StudentAnswer {
  id: string;
  detectedQuestionNumber: string | null;
  text: string;
  confidence: number;
  regions: {
    page: number;
    box_2d: number[];
  }[];
}

interface Mapping {
  questionId: string;
  questionNumber: string;
  status: "answered" | "unanswered" | "uncertain";
  answerId: string | null;
  confidence: number | null;
  matchedBy: "question-number" | "ai-semantic" | "none";
}

export async function mapAnswers(
  questions: Question[],
  answers: StudentAnswer[]
) {
  const mappings: Mapping[] = [];

  const usedAnswerIds = new Set<string>();
  const mappedQuestionIds = new Set<string>();

  // Step 1: deterministic question-number mapping
  for (const question of questions) {
    const questionNumber =
      normalizeQuestionNumber(question.number);

    const matchingAnswer = answers.find((answer) => {
      if (usedAnswerIds.has(answer.id)) {
        return false;
      }

      return (
        normalizeQuestionNumber(
          answer.detectedQuestionNumber
        ) === questionNumber
      );
    });

    if (!matchingAnswer) {
      continue;
    }

    usedAnswerIds.add(matchingAnswer.id);
    mappedQuestionIds.add(question.id);

    mappings.push({
      questionId: question.id,
      questionNumber: question.number,
      status: "answered",
      answerId: matchingAnswer.id,
      confidence: matchingAnswer.confidence,
      matchedBy: "question-number",
    });
  }

  // Step 2: find remaining questions/answers
  const remainingQuestions = questions.filter(
    (question) =>
      !mappedQuestionIds.has(question.id)
  );

  const remainingAnswers = answers.filter(
    (answer) =>
      !usedAnswerIds.has(answer.id)
  );

  // Step 3: semantic mapping
  const semanticMappings =
    await semanticMapAnswers(
      remainingQuestions.map((question) => ({
        id: question.id,
        number: question.number,
        text: question.text,
      })),

      remainingAnswers.map((answer) => ({
        id: answer.id,
        text: answer.text,
      }))
    );

  for (const semantic of semanticMappings) {
    if (
      !semantic.questionId ||
      semantic.confidence < 0.75
    ) {
      continue;
    }

    if (
      mappedQuestionIds.has(
        semantic.questionId
      )
    ) {
      continue;
    }

    const question = questions.find(
      (q) => q.id === semantic.questionId
    );

    if (!question) {
      continue;
    }

    mappings.push({
      questionId: question.id,
      questionNumber: question.number,

      status:
        semantic.confidence >= 0.85
          ? "answered"
          : "uncertain",

      answerId: semantic.answerId,
      confidence: semantic.confidence,
      matchedBy: "ai-semantic",
    });

    usedAnswerIds.add(semantic.answerId);
    mappedQuestionIds.add(question.id);
  }

  // Step 4: unanswered questions
  for (const question of questions) {
    if (mappedQuestionIds.has(question.id)) {
      continue;
    }

    mappings.push({
      questionId: question.id,
      questionNumber: question.number,
      status: "unanswered",
      answerId: null,
      confidence: null,
      matchedBy: "none",
    });
  }

  // Preserve printed question order
  mappings.sort((a, b) => {
    const qA = questions.find(
      (q) => q.id === a.questionId
    );

    const qB = questions.find(
      (q) => q.id === b.questionId
    );

    return (qA?.order ?? 0) - (qB?.order ?? 0);
  });

  const unmatchedAnswers = answers
    .filter(
      (answer) =>
        !usedAnswerIds.has(answer.id)
    )
    .map((answer) => answer.id);

  return {
    mappings,
    unmatchedAnswers,
  };
}