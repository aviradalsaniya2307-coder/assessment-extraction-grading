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

  const response = await fetch(
    `${API_URL}/api/assessment/process`,
    {
      method: "POST",
      body: formData,
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data?.error?.message ??
        data?.message ??
        "Assessment processing failed"
    );
  }

  return data;
}