# AI Resume Analyzer

AI Resume Analyzer is a frontend-focused portfolio project that reviews a PDF resume, extracts its content in the browser, and generates structured feedback with AI. The app is designed to feel practical and recruiter-aware rather than generic, with targeted role analysis, ATS feedback, and a clear improvement roadmap.

## Live Demo

Live project: [https://ai-resume-analyzer-xi-eight.vercel.app/](https://ai-resume-analyzer-xi-eight.vercel.app/)

## Overview

This project helps users upload a resume and receive:

- an overall resume quality score
- strengths and improvement areas
- ATS compatibility signals
- recommended keywords
- role-specific feedback for a target job
- a recruiter-style snapshot summary
- a prioritized resume upgrade roadmap

The goal of the project is to showcase strong frontend product thinking, polished UI execution, and useful AI-assisted workflows in a single application.

## Standout Features

### 1. Role Match Intelligence
Users can enter a target role, target company, and hiring priorities before uploading a resume. The app uses that context to produce role-aware feedback instead of giving only generic resume suggestions.

### 2. Recruiter Snapshot
The app generates a concise recruiter-facing summary that highlights shortlist potential, proof points, and watchouts. It also includes a copy action for quickly reusing the brief.

### 3. Upgrade Roadmap
Instead of only listing problems, the app translates feedback into a three-step roadmap with impact and effort labels so users can improve their resume more strategically.

## Core Functionality

- Upload and parse PDF resumes directly in the browser
- Extract text using `pdfjs-dist`
- Analyze resume content with AI through the Puter JavaScript SDK
- Surface structured feedback in a clean, modern UI
- Show ATS checklist signals based on extracted resume text
- Display performance metrics for formatting, content quality, keyword usage, ATS compatibility, and quantified results

## Tech Stack

- React 19
- Vite
- Tailwind CSS 4
- PDF.js (`pdfjs-dist`)
- ESLint
- Puter AI client script for browser-side AI access

## Project Structure

```text
src/
  components/
    AnalysisResults.jsx
    AppHeader.jsx
    LoadingState.jsx
    UploadSection.jsx
  App.jsx
  index.css
  main.jsx
constants.js
```

## How It Works

1. The user enters a target role, optional target company, and key hiring priorities.
2. The user uploads a PDF resume.
3. The app extracts text from the PDF in the browser.
4. The extracted content is sent to the AI analysis prompt.
5. The UI renders structured insights including score, ATS checks, keywords, recruiter snapshot, and roadmap.

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local Vite URL shown in the terminal.

## Available Scripts

- `npm run dev` starts the development server
- `npm run build` creates a production build
- `npm run preview` previews the production build locally
- `npm run lint` runs ESLint

## AI Integration Note

This project relies on the Puter browser script loaded in [`index.html`](./index.html):

```html
<script src="https://js.puter.com/v2/"></script>
```

The application checks for `window.puter.ai.chat` before enabling resume upload. If the Puter script is unavailable, AI-powered analysis will not start.

## Why This Project Matters

This is not just a resume checker. It is a product-oriented frontend project that demonstrates:

- component-driven UI architecture
- browser-based file processing
- AI prompt design for structured outputs
- thoughtful UX for recruiter and hiring-manager use cases
- polished presentation of complex data

For a frontend engineer portfolio, it shows both implementation skills and product sense.

## Future Improvements

- drag-and-drop resume upload
- side-by-side resume revision suggestions
- downloadable recruiter report
- job description paste support for deeper role matching
- history of previous resume analyses

## License

This project is for learning, experimentation, and portfolio use.
