import { Router } from "express";
import { upload } from "../middleware/upload.middleware.js";
import { processAssessment,extractQuestionsController,extractAnswersController } from "../controllers/assessment.controller.js";

const router = Router();

router.post(
  "/extract-questions",
  upload.single("questionPaper"),
  extractQuestionsController
);

router.post(
  "/extract-answers",
  upload.single("answerSheet"),
  extractAnswersController
);

router.post(
  "/process",
  upload.fields([
    {
      name: "questionPaper",
      maxCount: 1,
    },
    {
      name: "answerSheet",
      maxCount: 1,
    },
  ]),
  processAssessment
);

export default router;