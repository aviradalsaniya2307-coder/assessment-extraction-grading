# AI Assessment Extraction & Answer Mapping

An AI-powered web application that allows teachers to upload a **question paper** and a **student's handwritten answer sheet**, automatically extract and map answers to questions, highlight the exact handwritten answer regions, and generate AI-assisted grading and feedback.

This project was developed for the **VedaAI Hiring Assignment – AI Assessment Extraction & Answer Mapping**.

## Live Demo

**Live URL:** `https://assessment-extraction-grading.vercel.app/`

**GitHub:** `https://github.com/aviradalsaniya2307-coder/assessment-extraction-grading`

## What it does

- Upload question papers and answer sheets as PDF or images
- Extract questions in their original order
- Preserve the original question numbers
- Treat sub-parts like `13(a)` and `13(b)` as separate questions
- Map handwritten answers to the correct questions
- Handle answers written in a different order
- Detect unanswered questions
- Detect answers that don't belong to any question
- Highlight the exact answer location on the answer sheet
- Support answers with regions across multiple pages
- Generate marks and feedback for each answer
- Show an overall assessment summary

## How it works

The basic flow is:

```text
Upload Question Paper + Answer Sheet
              ↓
       Extract Questions
              ↓
        Extract Answers
              ↓
         Map Answers
              ↓
      Grade & Generate Feedback
              ↓
       Show Assessment Result
```

The question paper and answer sheet are sent to the backend, where Gemini is used to understand the documents.

For each answer, I store its page and bounding box along with the extracted text. The frontend uses those coordinates to draw the highlight over the original answer sheet.

The bounding box format is:

```text
[ymin, xmin, ymax, xmax]
```

with coordinates normalized from `0` to `1000`.

## Handling edge cases

### Answers written out of order

The app does not assume that answers appear in the same order as the question paper.

For example, if the student answers:

```text
12
11
13(a)
13(b)
15
```

the answers are still mapped back to their correct questions.

### Unanswered questions

If a question exists in the question paper but no corresponding answer is found, it is shown as unanswered.

### Unmatched answers

Sometimes the answer sheet may contain an answer for a question that doesn't exist in the uploaded question paper.

For example, if the paper contains questions up to 21 but the student has also written an answer for question 24, that answer is treated as unmatched.

I highlight these regions in red. Hovering over the region shows:

> This answer doesn't match any question

### Multi-page answers

An answer can have more than one region, so a response can continue onto another page while remaining mapped to the same question.

## Grading

After mapping the answers, Gemini is also used to evaluate them.

For each question, the UI shows:

- Marks awarded
- Maximum marks
- Whether the question was answered
- AI-generated feedback

There is also an assessment summary showing the total score, percentage, answered/unanswered count, and overall feedback.

## Tech Stack

**Frontend**
- Next.js
- TypeScript
- Tailwind CSS
- React PDF
- Lucide React

**Backend**
- Node.js
- Express
- TypeScript
- Multer

**AI**
- Google Gemini API

## Project Structure

```text
assessment-extraction-grading/
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── public/
│
├── backend/
│   └── src/
│
├── .gitignore
└── README.md
```

## Running locally

Clone the repository:

```bash
git clone ADD_YOUR_GITHUB_URL
cd assessment-extraction-grading
```

### Backend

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

### Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create `.env.local` inside `frontend`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Then run:

```bash
npm run dev
```

Open `http://localhost:3000`.

## AI Model

I used the **Google Gemini API** because the task requires understanding both document text and handwritten images.

Gemini is used for:

- extracting questions
- reading handwritten answers
- mapping answers to questions
- finding answer regions
- grading
- generating feedback

I request structured output from the model so the backend can pass consistent question, answer, mapping, region, and grading data to the frontend.

## Assumptions

- Question numbers are reasonably visible in the uploaded files.
- The uploaded documents are clear enough for the model to read.
- Students usually mention a question number or provide enough context to identify the answer.
- AI grading is meant to help the teacher and may still need manual review.
- Authentication and persistent storage were not required for this assignment, so assessment data is kept in memory.

## Limitations

- Very unclear handwriting can affect extraction and mapping accuracy.
- Poor-quality or rotated scans can affect bounding-box accuracy.
- Answers with ambiguous or missing question numbers can be harder to map.
- AI-generated marks and feedback are not always perfect.
- Processing time depends on the size of the uploaded files and the AI API response time.
- Refreshing the assessment page may require processing the files again because there is no persistent database.

## Deployment

The frontend is deployed on **Vercel** and the backend is deployed separately.

**Frontend:** `https://assessment-extraction-grading.vercel.app/`

**Backend:** `https://assessment-extraction-grading.onrender.com/`