# AI Assessment Extraction & Answer Mapping

An AI-powered web application that allows teachers to upload a **question paper** and a **student's handwritten answer sheet**, automatically extract and map answers to questions, highlight the exact handwritten answer regions, and generate AI-assisted grading and feedback.

This project was developed for the **VedaAI Hiring Assignment – AI Assessment Extraction & Answer Mapping**.

## Live Demo

**Live URL:**  
https://assessment-extraction-grading.vercel.app/

**GitHub:**  
https://github.com/aviradalsaniya2307-coder/assessment-extraction-grading

---

## What it does

The application takes two inputs:

- A question paper
- A student's handwritten answer sheet

It then processes both documents and builds a complete assessment result.

Main features include:

- Upload question papers and answer sheets as PDF or images
- Extract questions in their original printed order
- Preserve the original question numbers
- Treat sub-parts such as `13(a)` and `13(b)` as separate questions
- Read handwritten answers using AI
- Map answers to the correct question even if they are written out of order
- Detect unanswered questions
- Detect answers that do not match any question in the uploaded paper
- Highlight the exact handwritten answer region on the original answer sheet
- Support answers with regions across multiple PDF pages
- Generate marks for each question
- Generate AI feedback for each answer
- Show an overall assessment summary
- Detect invalid or unrelated uploaded documents instead of generating a meaningless result

---

## How it works

The overall processing flow is:

```text
Upload Question Paper + Answer Sheet
                ↓
        Extract Questions
                ↓
         Extract Answers
                ↓
       Validate Documents
                ↓
          Map Answers
                ↓
    Grade & Generate Feedback
                ↓
       Show Assessment Result
```

The question paper and answer sheet are sent to the backend, where Gemini is used to understand both printed and handwritten content.

For each detected answer, the backend sends:

- Extracted answer text
- Mapped question
- Page number
- Bounding box coordinates

The frontend then uses those coordinates to draw the highlight directly over the original answer sheet.

The bounding box format is:

```text
[ymin, xmin, ymax, xmax]
```

Coordinates are normalized from `0` to `1000`.

---

## Answer Mapping

The application does not depend only on the physical order of answers in the answer sheet.

It uses the extracted question number and answer context to map each answer back to the correct question.

For example, if the question paper contains:

```text
11
12
13(a)
13(b)
14
15
```

but the student answers in this order:

```text
12
11
13(a)
13(b)
15
```

the application still maps the answers to their correct questions.

The order in which the student writes the answers does not change the mapping.

---

## Handling Unanswered Questions

An important case is when a question exists in the question paper but the student has not answered it.

The application keeps that question in the result instead of removing it.

It is shown as:

```text
No student answer provided
```

with zero awarded marks.

This allows the final result to represent the complete question paper, not only the questions that the student attempted.

The assessment summary also includes the number of answered and unanswered questions.

---

## Handling Unmatched Answers

The application also handles the opposite case: the student writes an answer that does not correspond to any question in the uploaded question paper.

For example:

```text
Question paper: Q1 - Q21

Answer sheet also contains: Q24
```

Since Q24 does not exist in the question paper, it is treated as an **unmatched answer**.

Instead of silently ignoring it, the application:

- Keeps the extracted answer
- Stores its answer region
- Highlights the region in red
- Shows a message when the user interacts with the highlight

The message is:

> This answer doesn't match any question

This makes unmatched content visible to the teacher instead of losing it during processing.

---

## Exact Answer Highlighting

Each mapped answer contains one or more answer regions.

Example:

```json
{
  "questionNumber": "18",
  "regions": [
    {
      "page": 2,
      "box_2d": [820, 150, 990, 900]
    }
  ]
}
```

The frontend converts these normalized coordinates into percentage-based positions and draws the highlight over the original answer sheet.

Matched answers are highlighted in green.

Unmatched answers are highlighted in red.

This makes it possible for the teacher to verify where the answer was detected instead of only seeing extracted text.

---

## Multi-page Answers

An answer is not restricted to a single bounding box.

Each answer can contain multiple regions:

```json
{
  "questionNumber": "18",
  "regions": [
    {
      "page": 2,
      "box_2d": [820, 150, 990, 900]
    },
    {
      "page": 3,
      "box_2d": [20, 150, 210, 900]
    }
  ]
}
```

This allows an answer that starts on one PDF page and continues onto another page to remain mapped to the same question.

---

## Invalid Document Handling

The application validates the extracted content before continuing to answer mapping and grading.

A user may accidentally upload:

- A certificate
- A marksheet
- An unrelated PDF
- A document containing no questions
- A document containing no recognizable answers

Without validation, an unrelated document could produce an empty result such as:

```json
{
  "questions": [],
  "answers": [],
  "mappings": []
}
```

and eventually display a meaningless assessment such as `0 / 0`.

To avoid this, the backend checks the extraction result before continuing with the assessment pipeline.

If no valid questions are detected, the request is rejected with a validation response.

If both uploaded documents appear unrelated to an assessment, the user receives a clear error message and is asked to upload a valid question paper and answer sheet.

This prevents invalid documents from reaching the assessment result screen.

---

## AI Grading and Feedback

After answer mapping, Gemini evaluates each mapped answer.

For every question, the UI can show:

- Marks awarded
- Maximum marks
- Answered/unanswered status
- AI-generated feedback

A teacher can expand a question to read the feedback for that specific answer.

An incorrect answer can still be correctly mapped to the question it belongs to.

For example, if a student clearly labels an answer as Q15 but writes incorrect content, the application keeps it mapped to Q15 and gives the appropriate marks and feedback rather than treating it as an unmatched answer.

This keeps **answer mapping** and **answer correctness** as separate concepts.

---

## Assessment Summary

The result screen includes an assessment summary so the teacher can understand the student's overall performance without checking every question individually.

The summary includes:

- Total marks awarded
- Total possible marks
- Percentage
- Answered question count
- Unanswered question count
- Overall AI-generated feedback

This provides both question-level and assessment-level feedback in the same interface.

---

## Responsive Interface

The application supports both desktop and mobile layouts.

On desktop, the questions and answer sheet are displayed side-by-side:

```text
Questions | Answer Sheet
```

On mobile, the interface switches to tabs:

```text
Questions | Answer Sheet
```

This allows the teacher to move between the extracted questions and highlighted answer sheet without overcrowding the screen.

The PDF viewer also uses a smaller default zoom on mobile while keeping zoom and page navigation controls available.

---

## Error Handling

The application handles common processing and API errors and provides clear feedback to the user.

Examples include:

- Invalid assessment documents
- Files that are too large
- Temporary AI service unavailability
- Backend/network connection errors
- Unexpected processing failures

Errors are shown through toast notifications so the teacher receives immediate feedback instead of being taken to an invalid assessment result.

---

## Tech Stack

### Frontend

- Next.js
- TypeScript
- Tailwind CSS
- React PDF
- Lucide React
- Sonner

### Backend

- Node.js
- Express
- TypeScript
- Multer

### AI

- Google Gemini API

---

## Project Structure

```text
assessment-extraction-grading/
├── frontend/
│   ├── app/
│   ├── components/
│   ├── context/
│   ├── lib/
│   └── public/
│
├── backend/
│   └── src/
│
├── .gitignore
└── README.md
```

---

## Running Locally

Clone the repository:

```bash
git clone https://github.com/aviradalsaniya2307-coder/assessment-extraction-grading.git

cd assessment-extraction-grading
```

### Backend

Move into the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside `backend`:

```env
GEMINI_API_KEY=your_gemini_api_key
FRONTEND_URL=http://localhost:3000
```

Then run:

```bash
npm run dev
```

The backend will run on:

```text
http://localhost:5000
```

### Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env.local` file inside `frontend`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Then run:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## AI Model

I used the **Google Gemini API** because this task requires understanding both document text and handwritten content.

Gemini is used for:

- Extracting questions
- Reading handwritten answers
- Identifying answer regions
- Mapping answers to questions
- Grading answers
- Generating question-level feedback
- Generating overall assessment feedback

I request structured output from the model so the backend can work with consistent question, answer, mapping, region, and grading objects.

---

## Assumptions

- Question numbers are reasonably visible in the uploaded files.
- Uploaded documents are clear enough for the model to read.
- Students usually mention a question number or provide enough context for the answer to be identified.
- A wrong answer can still be mapped to a question if the intended question is clear.
- AI grading is intended to assist the teacher and may still require manual review.
- Authentication and persistent storage were not required for this assignment.
- Assessment data is therefore kept in application memory.

---

## Limitations

- Very unclear handwriting can affect extraction accuracy.
- Poor-quality or rotated scans can affect bounding-box accuracy.
- Answers with ambiguous or missing question numbers can be harder to map.
- AI-generated marks and feedback may not always match a teacher's judgement.
- Processing time depends on document size and Gemini API response time.
- Temporary AI service availability can affect processing.
- Assessment state is stored in memory, so refreshing the result page may require uploading and processing the files again.
- Uploaded files must stay within the deployment platform's request size limits.

---

## Deployment

Both the frontend and backend are deployed on **Vercel**.

**Frontend:**  
https://assessment-extraction-grading.vercel.app/

**Backend:**  
https://assessment-extraction-grading-3muu.vercel.app/