# VedaAI Assessment Extraction & Answer Mapping

A web application that extracts questions from question papers,
extracts handwritten student answers, maps answers to their
corresponding questions, highlights the exact answer region,
and provides AI-assisted grading and feedback.

## Tech Stack

Frontend:
- Next.js
- React
- TypeScript
- Tailwind CSS
- React PDF / PDF.js

Backend:
- Node.js
- Express.js
- TypeScript
- Multer

AI:
- Google Gemini API

Deployment:
- Vercel
- Render

## Features

- PDF / PNG / JPG / JPEG / WEBP upload
- Question extraction
- Sub-question extraction
- Handwritten answer extraction
- Out-of-order answer mapping
- Unanswered question detection
- Answer-region highlighting
- Multi-page PDF support
- AI grading and feedback
- Assessment summary
- Responsive UI

## Local Setup

### Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
FRONTEND_URL=http://localhost:3000
```

Start the API:

```bash
npm run dev
```

### Frontend

In a second terminal:

```bash
cd frontend
npm install
```

The frontend uses `http://localhost:5000` by default. To use another backend URL, create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Approach

The frontend sends the question paper and answer sheet to the backend as multipart form data. The backend extracts questions and handwritten answers in parallel, validates both results with Zod schemas, and keeps answer regions as normalized bounding boxes so they can be highlighted in the viewer.

Answer mapping uses a two-step strategy. It first normalizes and matches written question numbers, then sends only unmatched questions and answers for semantic matching. Matches below the confidence threshold are left unmatched, and the final mapping is restored to the printed question order. Grading runs after mapping and sanitizes awarded marks before calculating the summary.

## AI Model / API

The backend uses the Google Gemini API through the `@google/genai` SDK. All extraction, semantic mapping, and grading requests currently use the `gemini-3.5-flash-lite` model with structured JSON responses. The API key is read from `GEMINI_API_KEY` and must remain server-side.

## Assumptions / Limitations

- Results depend on the quality, orientation, and legibility of the uploaded documents, especially handwritten answers.
- Bounding boxes and transcriptions are model-generated and may require manual review.
- Answers with missing or unclear question numbers rely on semantic matching; low-confidence matches are intentionally not forced.
- Grading is an AI-assisted estimate. The application does not receive or infer an official marking scheme, so it should not replace teacher review.
- If question marks are not visible, the app cannot calculate a marks-based percentage for those questions.
- Gemini quotas, latency, model availability, and API errors can affect processing.
- Uploaded files and assessment results are held in application memory and are not persisted by the backend.
- The backend accepts the supported PDF and image uploads, subject to the configured 10 MB frontend limit.