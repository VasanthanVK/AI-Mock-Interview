# AI-Powered Interview Preparation Platform

An AI-powered interview preparation platform designed to help candidates improve their interview skills through domain-specific questions, voice-based responses, speech-to-text transcription, and AI-generated feedback.

## 🚀 Overview

Preparing for technical interviews can be challenging without proper guidance and feedback. This platform provides an interactive environment where candidates can practise technical interviews, record their answers, and receive AI-powered evaluations.

The application uses Google's Gemini API to generate interview questions and evaluate candidate responses, helping users identify strengths and areas for improvement.

## ✨ Key Features

- **AI Question Generation:** Generates domain-specific interview questions based on selected technical roles.
- **Voice-Based Interviews:** Allows candidates to record their answers using their microphone.
- **Speech-to-Text Conversion:** Converts spoken responses into text for evaluation.
- **AI-Powered Feedback:** Provides intelligent feedback on submitted interview answers.
- **Performance Evaluation:** Helps candidates understand their performance and identify improvement areas.
- **Authentication:** Secure user authentication using Clerk.
- **Database Integration:** Stores application data using Neon PostgreSQL.
- **Responsive UI:** Provides a user-friendly interface across different screen sizes.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js 15, React 19 |
| Styling | Tailwind CSS 4 |
| Authentication | Clerk |
| Database | Neon PostgreSQL |
| ORM | Drizzle ORM |
| AI Integration | Google Gemini API |
| Voice Recording | React Webcam |
| Speech Recognition | React Hook Speech to Text |
| UI Components | Radix UI |
| Icons | Lucide React |
| Notifications | Sonner |

## 📂 Project Structure

```text
project-root/
│
├── app/                  # Next.js application routes
├── components/           # Reusable UI components
│   └── ui/               # UI component library
├── lib/                  # Shared libraries and configurations
├── public/               # Static assets
├── utils/                # Utility functions
│
├── drizzle.config.js     # Drizzle ORM configuration
├── middleware.js         # Middleware configuration
├── next.config.mjs       # Next.js configuration
├── package.json          # Project dependencies
├── .env.local            # Environment variables
└── README.md
```

## ⚙️ Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git
- Clerk account
- Neon PostgreSQL database
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/VasanthanVK/AI-POWERED-INTERVIEW-PREPARATION-PLATFORM-.git

cd Skills-Development-Using-AI-Drive
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory.

Add the required environment variables:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

# Neon PostgreSQL
DATABASE_URL=

# Google Gemini API
GEMINI_API_KEY=
```

Use the exact environment variable names expected by your application source code.

**Important:** Never upload API keys, database credentials, or secret tokens to GitHub.

### 4. Database Setup

Push the database schema using Drizzle ORM:

```bash
npm run db:push
```

To access Drizzle Studio:

```bash
npm run db:studio
```

### 5. Run the Development Server

```bash
npm run dev
```

Open the following URL in your browser:

```text
http://localhost:3000
```

The application will automatically reload when you modify the source files.

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs the configured lint command |
| `npm run db:push` | Pushes database schema |
| `npm run db:studio` | Opens Drizzle Studio |

## 🔄 Application Workflow

1. User signs in through Clerk authentication.
2. Selects an interview domain or technical role.
3. Generates relevant interview questions.
4. Records answers using the voice-based interface.
5. Converts voice responses into text.
6. Submits answers for AI-powered evaluation.
7. Receives feedback and performance assessments.
8. Identifies areas for further improvement.

## 🚀 Deployment

This Next.js application can be deployed using Vercel.

Deployment steps:

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Configure the required environment variables.
4. Connect the Neon PostgreSQL database.
5. Deploy the application.

Documentation: https://nextjs.org/docs/app/building-your-application/deploying

## 👨‍💻 Author

**Vasanthan P**

- GitHub: https://github.com/VasanthanVK
- LinkedIn: https://www.linkedin.com/in/vasanthan-p/

---

⭐ If you find this project useful, consider giving it a star!
