# SyllabIQ

> **AI-Powered Outcome-Based Education (OBE) & Assessment Platform**

SyllabIQ is a modern web platform designed to help educational
institutions manage course syllabi, Course Outcomes (COs), question
banks, AI-generated quizzes, student assessments, analytics, and
personalized learning roadmaps from a single dashboard.

The project combines **React + TypeScript + Vite** on the frontend with
an **Express + Google Gemini API** backend for AI-powered features.

------------------------------------------------------------------------

## ✨ Key Features

### 🔐 Role-Based Authentication

SyllabIQ provides role-oriented access for:

-   **Student** --- attempt quizzes, view results, track progress, and
    follow AI study roadmaps.
-   **Teacher** --- manage syllabi, Course Outcomes, question banks,
    quizzes, and assessments.
-   **Administrator** --- access analytics, security/audit information,
    and administrative tools.

> **Current implementation note:** authentication is currently a
> demo/local role-switching system using seeded users and
> `localStorage`. It is suitable for project demonstrations but should
> be replaced with real server-side authentication before production
> deployment.

### 📚 AI Syllabus & Outcome Management

-   Add/upload raw syllabus content.
-   Extract structured syllabus information using AI.
-   Organize content into:
    -   Subjects
    -   Units
    -   Topics
    -   Subtopics
    -   Course Outcomes (CO1--CO6)
-   Associate topics with Bloom's Taxonomy levels.
-   Manage CO target attainment.

### 📝 OBE Question Bank

-   Create and manage questions.
-   Supports multiple question formats such as:
    -   MCQ
    -   True/False
    -   Coding
    -   Case Study
-   Map questions to Course Outcomes.
-   Assign difficulty levels and Bloom's Taxonomy levels.
-   Add marks, explanations, hints, and tags.
-   Search and filter questions.
-   Duplicate questions.
-   Maintain question version history.
-   Export the question bank as JSON.

### 🤖 AI Quiz Generator

Generate contextual assessment questions using syllabus information.

Configurable parameters include:

-   Subject
-   Unit
-   Topic
-   Bloom's Taxonomy level
-   Difficulty
-   Question type
-   Number of questions

Generated questions can be reviewed before publishing.

### 🎯 Quiz Center

Students can:

-   View available quizzes.
-   Attempt assessments.
-   Answer different question types.
-   Track quiz progress.
-   Submit attempts.
-   View results and feedback.

Quiz configuration supports features such as:

-   Time limits
-   Question shuffling
-   Option shuffling
-   Negative marking
-   Resume support
-   Instant explanations
-   Passing score

### 📊 Analytics Dashboard

Provides outcome-oriented learning and assessment insights, including:

-   Student performance
-   Quiz results
-   Course Outcome attainment
-   Topic-level performance
-   Learning progress

### 🗺️ Personalized AI Learning Roadmap

Generate adaptive:

-   7-day plans
-   14-day plans
-   30-day plans

Roadmaps are designed around weak topics and learning goals, with daily
tasks and progress tracking.

### 🧠 AI Learning Tools

The project includes an AI tools area with functionality such as:

-   AI answer explanations
-   AI-generated feedback
-   OCR-based quiz processing
-   YouTube-based quiz generation

### 🏆 Leaderboard

Students can compare assessment performance through a leaderboard
interface.

### 📄 OBE Reports

Generate/export outcome-based assessment reports and learning
information.

### 🔔 Notifications & Command Palette

-   Notification drawer
-   Mark-all-as-read functionality
-   Command palette for quick navigation

### 🌙 Modern UI

-   Responsive interface
-   Light/Dark theme support
-   Tailwind CSS styling
-   Lucide icons
-   Motion/animation support
-   Recharts-based data visualization

------------------------------------------------------------------------

## 🏗️ Technology Stack

### Frontend

  Technology     Purpose
  -------------- ------------------------------------
  React 19       UI development
  TypeScript     Type-safe development
  Vite           Frontend development/build tooling
  Tailwind CSS   Styling
  Lucide React   Icons
  Motion         UI animations
  Recharts       Charts and analytics
  jsPDF          PDF/report generation

### Backend

  Technology          Purpose
  ------------------- ---------------------------
  Node.js             Runtime
  Express.js          API server
  TypeScript          Server-side development
  Google Gemini API   AI-powered functionality
  dotenv              Environment configuration
  esbuild             Server bundling

------------------------------------------------------------------------

## 📁 Project Structure

``` text
SyllabIQ/
├── assets/
│   └── .aistudio/
├── src/
│   ├── components/
│   │   ├── admin/
│   │   ├── aiTools/
│   │   ├── analytics/
│   │   ├── auth/
│   │   ├── common/
│   │   ├── landing/
│   │   ├── leaderboard/
│   │   ├── questionBank/
│   │   ├── quizGenerator/
│   │   ├── quizRunner/
│   │   ├── reports/
│   │   ├── roadmap/
│   │   └── syllabus/
│   ├── context/
│   │   ├── AuthContext.tsx
│   │   └── ThemeContext.tsx
│   ├── data/
│   │   └── mockData.ts
│   ├── services/
│   │   └── api.ts
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── types.ts
├── .env.example
├── index.html
├── package.json
├── server.ts
├── tsconfig.json
├── vite.config.ts
└── README.md
```

------------------------------------------------------------------------

## 🔄 Application Workflow

``` text
                 ┌──────────────────┐
                 │   SyllabIQ Login │
                 └────────┬─────────┘
                          │
             ┌────────────┼────────────┐
             ▼            ▼            ▼
          Student       Teacher       Admin
             │            │            │
             │            ▼            ▼
             │      Syllabus + COs   Analytics
             │            │          + Security
             │            ▼
             │      Question Bank
             │            │
             │            ▼
             │      AI Quiz Generator
             │            │
             └────────────┤
                          ▼
                     Quiz Center
                          │
                          ▼
                    Quiz Attempt
                          │
                          ▼
                  AI Feedback/Analysis
                          │
                          ▼
                Personalized Roadmap
                          │
                          ▼
                  Learning Progress
```

------------------------------------------------------------------------

## 🤖 AI Architecture

SyllabIQ uses a server-side Express layer to communicate with the Google
Gemini API.

Frontend requests are sent to API endpoints such as:

``` text
POST /api/ai/extract-syllabus
POST /api/ai/generate-quiz
POST /api/ai/generate-feedback
POST /api/ai/generate-roadmap
POST /api/ai/explain-answer
POST /api/ai/ocr-quiz
POST /api/ai/youtube-quiz
GET  /api/health
```

The frontend communicates with these endpoints through:

``` text
src/services/api.ts
```

The server implementation is located in:

``` text
server.ts
```

If the Gemini API is unavailable, several client/server operations
include fallback/demo data so that the project can still be
demonstrated.

------------------------------------------------------------------------

## 🚀 Getting Started

### 1. Clone the repository

``` bash
git clone <your-repository-url>
cd SyllabIQ
```

### 2. Install dependencies

Using npm:

``` bash
npm install
```

Or using Bun:

``` bash
bun install
```

### 3. Configure environment variables

Create a `.env` file based on `.env.example`.

``` env
GEMINI_API_KEY=your_gemini_api_key
```

Never commit your real API key to GitHub.

### 4. Start the development server

``` bash
npm run dev
```

The application runs on:

``` text
http://localhost:3000
```

The Express server hosts the Vite development middleware and API routes.

------------------------------------------------------------------------

## 📦 Available Scripts

  -----------------------------------------------------------------------
  Command                             Description
  ----------------------------------- -----------------------------------
  `npm run dev`                       Starts the development server

  `npm run build`                     Builds the frontend and bundles the
                                      server

  `npm run start`                     Starts the production server from
                                      `dist/server.cjs`

  `npm run lint`                      Runs TypeScript type checking

  `npm run clean`                     Removes generated build files
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 🔑 Demo Roles

The project contains seeded demonstration accounts.

  Role            Demo User            Example Email
  --------------- -------------------- ------------------------------------
  Administrator   Dr. Evelyn Carter    `admin@syllabiq.edu`
  Teacher         Prof. Marcus Vance   `marcus.vance@syllabiq.edu`
  Student         Alex Rivera          `alex.rivera@student.syllabiq.edu`

The login page currently selects a demo user based on the selected role.
The password field is part of the UI but the current demo implementation
does not perform real password verification.

------------------------------------------------------------------------

## 💾 Data Model

Core entities include:

``` text
User
 ├── Role
 ├── Department
 └── Profile

Syllabus
 ├── Subject
 ├── Units
 │    ├── Topics
 │    │    └── Subtopics
 │    └── Bloom Levels
 └── Course Outcomes

Question
 ├── Question Type
 ├── Difficulty
 ├── Bloom Level
 ├── CO Mapping
 ├── Options
 ├── Explanation
 └── Version History

Quiz
 ├── Questions
 ├── Settings
 ├── Marks
 └── Publication Status

Quiz Attempt
 ├── Responses
 ├── Score
 ├── Percentage
 └── AI Feedback

Study Roadmap
 ├── Duration
 ├── Daily Tasks
 └── Progress
```

------------------------------------------------------------------------

## 🎓 OBE Support

A major goal of SyllabIQ is to connect assessment with Outcome-Based
Education.

The platform can associate:

``` text
Syllabus
   ↓
Unit
   ↓
Topic
   ↓
Course Outcome
   ↓
Bloom's Taxonomy
   ↓
Question
   ↓
Quiz
   ↓
Student Attempt
   ↓
CO Attainment
   ↓
AI Feedback
   ↓
Learning Roadmap
```

This creates a continuous learning and assessment loop instead of
treating quizzes as isolated tests.

------------------------------------------------------------------------

## 🧪 Fallback / Demo Mode

The project contains seeded mock data in:

``` text
src/data/mockData.ts
```

This allows the UI to demonstrate core functionality even when AI
services are unavailable.

The API service layer also contains fallback responses for several AI
operations.

For a production system, these fallbacks should be replaced or
complemented with proper database-backed persistence and robust error
handling.

------------------------------------------------------------------------

## 🔒 Security Considerations

The current project is primarily a college/project demonstration.

Before production use, consider implementing:

-   Real authentication
-   Password hashing
-   JWT/session-based authentication
-   Server-side role-based authorization
-   Database persistence
-   Input validation
-   Rate limiting
-   Secure HTTP headers
-   API key protection
-   Audit logging
-   CSRF protection where applicable
-   File upload validation
-   Secure CORS configuration
-   Production error handling

**Important:** Never expose `GEMINI_API_KEY` in frontend code.

------------------------------------------------------------------------

## 🛠️ Recommended Production Improvements

For a production-ready version, the following architecture is
recommended:

``` text
React / Next.js Frontend
          │
          ▼
Authentication Layer
          │
          ▼
REST / API Layer
          │
     ┌────┴────┐
     ▼         ▼
 Database    AI Service
     │         │
     ▼         ▼
 Analytics   Gemini
```

Recommended additions:

1.  PostgreSQL/MySQL database.
2.  Real authentication and authorization.
3.  Persistent user, syllabus, question, quiz, and attempt data.
4.  Object storage for syllabus/PDF uploads.
5.  Background jobs for large AI/OCR operations.
6.  Automated testing.
7.  CI/CD pipeline.
8.  Production monitoring and logging.
9.  API rate limiting.
10. Institution-level multi-tenancy.

------------------------------------------------------------------------

## 📱 Responsive Design

SyllabIQ is designed for:

-   Desktop
-   Laptop
-   Tablet
-   Mobile/responsive layouts

The interface uses responsive Tailwind CSS utility classes throughout
the application.

------------------------------------------------------------------------

## 🧑‍💻 Development Guidelines

When extending the project:

-   Keep reusable UI components inside `src/components/`.
-   Keep API communication inside `src/services/api.ts`.
-   Keep global state/context logic inside `src/context/`.
-   Keep shared TypeScript definitions inside `src/types.ts`.
-   Keep demo seed data inside `src/data/mockData.ts`.
-   Keep AI/server endpoints inside `server.ts`.
-   Avoid exposing API secrets in frontend code.

------------------------------------------------------------------------

## 📌 Current Project Status

**Project Type:** Academic / Major Project Prototype\
**Platform:** Web Application\
**Domain:** Education Technology + Artificial Intelligence + OBE\
**Frontend:** React + TypeScript + Vite\
**Backend:** Express + Node.js\
**AI:** Google Gemini API\
**Data:** Seeded in-memory/mock data in the current implementation

------------------------------------------------------------------------

## 🌟 Why SyllabIQ?

Traditional learning systems often separate syllabus management,
assessment, performance analytics, and personalized learning.

SyllabIQ connects these components into one workflow:

> **Syllabus → Outcomes → Questions → Quiz → Assessment → Analytics → AI
> Feedback → Personalized Learning**

This makes the platform especially suitable for demonstrating
**AI-assisted Outcome-Based Education** in an academic environment.

------------------------------------------------------------------------

## 📄 License

This project is intended for academic and educational use. Add the
appropriate license file if the project is distributed publicly.

------------------------------------------------------------------------

## 👥 Contributors

Add your project team here:

``` text
Student 1:Jitendra Gaherwar
Student 2: Nikhil Hans
Student 3:Twinkal Dhekwar
Student 4: Manav Biranware

Guide: Surbhi maam

College: Priyadarshini college of engineering nagpur
```

------------------------------------------------------------------------

## 🙌 Acknowledgements

-   React
-   TypeScript
-   Vite
-   Tailwind CSS
-   Express.js
-   Google Gemini
-   Lucide React
-   Recharts
-   jsPDF

------------------------------------------------------------------------

## ⭐ Support

If you find the project useful, consider giving the repository a ⭐ on
GitHub.
