const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:5000";

export async function processAssessment(
  questionPaper: File,
  answerSheet: File
) {
  const formData = new FormData();

  formData.append(
    "questionPaper",
    questionPaper
  );

  formData.append(
    "answerSheet",
    answerSheet
  );

  let response: Response;

  try {
    response = await fetch(
      `${API_URL}/api/assessment/process`,
      {
        method: "POST",
        body: formData,
      }
    );
  } catch {
    throw new Error(
      "Unable to connect to the server. Please check your connection and try again."
    );
  }

  let data: any = null;

  try {
    data = await response.json();
  } catch {
    // Response was not valid JSON.
  }

  if (!response.ok) {
    switch (response.status) {
      case 429:
        throw new Error(
          "Too many requests. Please wait a moment and try again."
        );

      case 503:
        throw new Error(
          "The AI service is temporarily busy. Please try again in a few seconds."
        );

      case 413:
        throw new Error(
          "The uploaded file is too large. Please upload files smaller than 10MB."
        );

      case 422:
        throw new Error(
          data?.message ??
          "The uploaded documents could not be recognized as a valid assessment."
        );

      case 500:
        throw new Error(
          data?.message ??
          "Something went wrong while processing the assessment. Please try again."
        );

      default:
        throw new Error(
          data?.error?.message ??
          data?.message ??
          "Assessment processing failed."
        );
    }
  }

  if (!data?.success) {
    throw new Error(
      data?.message ??
      "Assessment processing failed."
    );
  }

  return data;
}