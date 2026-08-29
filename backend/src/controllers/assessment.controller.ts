import { Request, Response } from "express";
import { extractQuestions } from "../services/question.service.js";
import { extractAnswers } from "../services/answer.service.js";
import { mapAnswers } from "../services/mapping.service.js";
import { gradeAssessment } from "../services/grading.service.js";


export async function processAssessment(
  req: Request,
  res: Response
) {
  try {
    const files = req.files as {
      [fieldname: string]:
      Express.Multer.File[];
    };

    const questionPaper =
      files?.questionPaper?.[0];

    const answerSheet =
      files?.answerSheet?.[0];

    if (!questionPaper || !answerSheet) {
      return res.status(400).json({
        success: false,

        message:
          "Question paper and answer sheet are required.",
      });
    }

    // Run independent extraction in parallel
    // const [questionResult, answerResult] =
    //   await Promise.all([
    //     extractQuestions(questionPaper),

    //     extractAnswers(answerSheet),
    //   ]);

    const questionResult = await extractQuestions(questionPaper);
    const answerResult = await extractAnswers(answerSheet);

    // Mapping depends on extraction
    const mappingResult =
      await mapAnswers(
        questionResult.questions,
        answerResult.answers
      );

    let gradingResult = null;

    try {
      gradingResult =
        await gradeAssessment(
          questionResult.questions,
          answerResult.answers,
          mappingResult.mappings
        );
    } catch (gradingError) {
      console.error(
        "Grading failed:",
        gradingError
      );
    }

    return res.status(200).json({
      success: true,

      data: {
        questions:
          questionResult.questions,

        answers:
          answerResult.answers,

        mappings:
          mappingResult.mappings,

        unmatchedAnswers:
          mappingResult.unmatchedAnswers,

        unmatchedContent:
          answerResult.unmatchedContent,

        grading:
          gradingResult,
      },
    });
  } catch (error) {
    console.error(
      "Assessment processing failed:",
      error
    );

    return res.status(500).json({
      success: false,

      message:
        "Failed to process assessment.",
    });
  }
}


export async function extractQuestionsController(
  req: Request,
  res: Response
) {
  try {
    const questionPaper = req.file;

    if (!questionPaper) {
      return res.status(400).json({
        success: false,
        message: "Question paper is required.",
      });
    }

    const result = await extractQuestions(questionPaper);

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Question extraction failed:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to extract questions.",
    });
  }
}

export async function extractAnswersController(
  req: Request,
  res: Response
) {
  try {
    const answerSheet = req.file;

    if (!answerSheet) {
      return res.status(400).json({
        success: false,
        message: "Answer sheet is required.",
      });
    }

    const result = await extractAnswers(answerSheet);

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Answer extraction failed:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to extract student answers.",
    });
  }
}