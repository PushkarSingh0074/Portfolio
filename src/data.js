import visionShot from "./assets/visionassist.png";
import harveyShot from "./assets/harvey.png";
import genesisShot from "./assets/genesis.png";
import preppilotShot from "./assets/preppilot.png";

// ---------------------------------------------------------------------------
// All portfolio content lives in this file. Empty links are hidden
// automatically, so the site never shows a broken button.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Pushkar Singh",
  role: "Data Scientist · Machine Learning Engineer",
  headline: "Building machine learning systems that run in the real world.",
  credential: "B.Tech, Computer Science & Data Science · Galgotias College of Engineering & Technology · Class of 2027",
  summary:
    "I build end-to-end machine learning systems — from choosing and training models to GPU-aware serving and the interface people actually use. My work spans computer vision, speech and LLM applications, shipped as working software rather than notebooks.",
  availability:
    "Open to Data Science, ML Engineering and Applied AI roles — internships now, full-time from 2027.",
  email: "hks20071979@gmail.com",
  github: "https://github.com/PushkarSingh0074",
  linkedin: "https://www.linkedin.com/in/pushkar-singh-048458285",
  resume: "Pushkar_Singh_Resume.pdf",
};

export const metrics = [
  { value: "5", label: "AI systems built and deployed, four with public live demos" },
  { value: "6", label: "Models orchestrated in one vision pipeline" },
  { value: "52", label: "Agent tools in Harvey, plus 83 native PC actions" },
  { value: "975", label: "Official GATE questions explained in PrepPilot" },
];

export const projects = [
  {
    id: "visionassist",
    logo: "vision",
    title: "VisionAssist AI",
    tagline: "A voice-first assistant that reads text, finds objects and describes scenes for blind and low-vision users.",
    domain: "Computer Vision · Deep Learning · Speech",
    year: "2026",
    accent: "#6366f1",
    summary:
      "Driven by speech, with every result read aloud, on phone or computer. Two engines are chosen at sign-in: free cloud vision models, or its own trained models on an NVIDIA L4 GPU, which keep photos on the server and take over automatically when every cloud provider is busy.",
    keyStack: ["PyTorch", "EfficientNet-B3", "Florence-2", "YOLOv8", "PaddleOCR", "FastAPI", "Cloud Run L4 GPU"],
    image: visionShot,
    imageAlt: "VisionAssist AI dashboard with image workspace and model status",
    problem:
      "Most vision apps need you to see the screen to use them. VisionAssist is driven by speech: take or choose a photo, say what you need, and listen to the answer, with follow-up questions by voice.",
    approach: [
      "An image router (EfficientNet-B3) that I trained on 120,000 images from ten public datasets sorts each photo into 6 types (document, photo, screen, chart, medical, mixed), so each gets only the models it needs.",
      "Documents: PaddleOCR and DocLayout-YOLO read the text, and a document classifier names one of 16 types. It averages my BiLSTM + attention model (0.35) with a TF-IDF baseline (0.65); below 60% confidence it names no type and just reads the text.",
      "Photos: YOLOv8n counts objects (\"2 chairs and 1 laptop\") and Florence-2 writes a description. A mixed image counts as a document only with 20+ words of text the classifier recognises.",
      "Advanced AI mode tries Qwen on Groq, then Gemini Flash-Lite, then OpenRouter free models, each with its own breaker and rate limits, and falls back to the trained models.",
      "Over 35 natural voice commands with fuzzy matching; one speech controller so only one voice (Piper, on the server) ever speaks.",
    ],
    engineering: [
      "Measured, not assumed: on 3,989 held-out RVL-CDIP texts the TF-IDF baseline (80.8%) beat my BiLSTM (78.7%), so the app now combines both: 82.5% accuracy, macro F1 0.82, calibration error 0.018 vs 0.112.",
      "Image router: 99.51% on 12,000 test images in the Kaggle training run (with flip averaging, not re-measured; the live app uses a single pass).",
      "Hardware-adaptive loading: lazy loading and eviction on GPUs under 6 GB; the L4 in production keeps all models resident; Florence-2 in FP16.",
      "No API keys in the browser: a Vercel function signs in to Google Cloud with Workload Identity Federation, AI keys sit in Secret Manager, and uploads are deleted after an hour.",
      "Installable React 18 + TypeScript PWA with batch jobs and spoken progress; 53 backend and 29 frontend tests pass.",
    ],
    pipeline: ["Photo + voice", "Engine choice", "Image router (6 types)", "OCR · classifier | Florence-2 · YOLOv8n", "Fusion + safeguards", "Spoken answer"],
    stack: {
      "Trained models": ["EfficientNet-B3", "BiLSTM + Attention", "TF-IDF + logistic regression"],
      "Vision / speech": ["PaddleOCR", "DocLayout-YOLO", "YOLOv8n", "Florence-2", "Piper TTS"],
      "Cloud models": ["Groq (Qwen)", "Gemini Flash-Lite", "OpenRouter"],
      "ML / Compute": ["PyTorch", "scikit-learn", "CUDA"],
      Backend: ["Python", "FastAPI"],
      Frontend: ["React 18", "TypeScript", "Tailwind CSS", "Web Speech API"],
      Infra: ["Cloud Run (L4 GPU)", "Vercel", "Secret Manager"],
    },
    status: [
      ["live", "Running on Cloud Run with an L4 GPU; the demo link is shared on request because the GPU is paid."],
      ["live", "The live service still uses the BiLSTM classifier alone (78.7%)."],
      ["not", "Merged but not yet deployed: the combined classifier (82.5%), the 20-word rule, one account per provider and a fix that stops follow-up questions sending the photo to a cloud model in trained-model mode."],
      ["not", "Not yet tested with blind or low-vision users."],
    ],
    links: {
      live: "",
      code: "https://github.com/PushkarSingh0074/Vision-Assist-AI",
      codeLabel: "Showcase",
      note: "Source private · code and demo available on request",
    },
  },
  {
    id: "harvey",
    logo: "harvey",
    title: "Harvey",
    tagline: "A personal AI assistant across the cloud, the PC and the phone, with Cora as its assistant.",
    domain: "AI Agents · Speech · Cloud + Devices",
    year: "2026",
    accent: "#d4a017",
    summary:
      "One assistant on every device: a cloud agent on Cloudflare's edge that talks, plays music, sets reminders, reads mail, tracks exams and controls the PC and phone, with approvals before any risky action. One switch moves it to a fully offline engine on the PC that syncs back when it is switched off. Its sub-agent Cora runs study and interview practice. Runs entirely on free tiers, at ₹0.",
    keyStack: ["Cloudflare Workers", "Durable Objects", "React", "Tauri (Rust)", "Android", "Groq · Gemini"],
    image: harveyShot,
    imageAlt: "Harvey's Command Center with the hologram, approvals, devices and the daily brief",
    problem:
      "Assistants live in one place: a chat tab, a phone or a PC app. None of them follows you across devices, acts on your own computer safely, or runs without a paid subscription.",
    approach: [
      "A cloud brain (a Durable Object) runs the agent loop and keeps live WebSocket links to the PC and phone, so one Harvey answers from any device, plus a browser Control Center and a Telegram bot.",
      "52 agent tools and 83 native PC actions; only the tools a request needs are sent to the model, and simple requests are answered by code in about a second with no model call.",
      "A model router spreads work across 4 free providers (one account each) with lanes, health scores, cooldowns and fallback; only Groq and Workers AI ever see private data.",
      "Cora, a separate sub-agent for study and interview practice, is supervised by Harvey through a private service-binding entrance with no public URL.",
      "An Offline switch runs a local engine (Qwen3 0.6B, Parakeet, Kokoro) with memories, reminders and chat synced both ways.",
    ],
    engineering: [
      "Risk levels decided by code, approval cards for sending or risky actions, an untrusted-content rule against prompt injection, TOTP device trust, signed phone requests and encrypted data at rest.",
      "Voice: Whisper large-v3 in about 0.5 s, a neural voice and barge-in; Insert is the talk key on the PC. The hologram shows every state, including a gold-and-rose music state.",
      "Measured on the live system: median answer 3.4 s (main lane) and 4.1 s (fast lane, with tools).",
      "Tests with scripted model replies: 422 Vitest tests pass, 40/40 tool tasks right, 20/20 injection attacks in pages, mail and messages blocked.",
      "Grew out of v1, a local-first Python assistant (141 capabilities, 3,974 pytest test functions) that now runs as the offline engine; command recovery took misheard commands from 84% to 100% on a 354-case corpus.",
    ],
    pipeline: ["Voice / text", "Shortcuts", "Lane + tools", "Model router", "Agent loop", "Approval gate", "PC · phone · web", "Voice reply"],
    stack: {
      Cloud: ["Cloudflare Workers", "Durable Objects", "D1", "KV", "Workers AI", "TypeScript"],
      Models: ["Groq (gpt-oss, Whisper large-v3)", "Gemini", "OpenRouter", "Llama 3.3 on Workers AI"],
      Apps: ["React", "Vite", "Tauri 2 (Rust)", "Android (Kotlin)"],
      "Offline engine": ["Python", "llama.cpp · Qwen3", "Parakeet", "Kokoro TTS", "Silero VAD", "openWakeWord"],
    },
    status: [
      ["live", "Public demo: the real app with every tab, 10 minutes and 50 requests a visit, no sign-up; private tabs show sample data."],
      ["live", "Cora's demo is also public: an interview, a coach and a report card."],
      ["not", "The full Harvey is single-owner and not public; source is private."],
    ],
    links: {
      live: "https://harvey-demo.cora-worker.workers.dev",
      code: "https://github.com/PushkarSingh0074/Harvey",
      codeLabel: "Showcase",
      note: "Source private · available on request",
    },
    sub: {
      name: "Cora",
      role: "Harvey's sub-agent",
      text: "Runs study and interview practice: spoken mock interviews with a live coach and a strict report card, and is the assistant on phones. Harvey supervises it over a private link.",
      live: "https://cora-demo.cora-worker.workers.dev",
      code: "https://github.com/PushkarSingh0074/Cora",
      problem:
        "A student preparing for exams and placements juggles study plans, mock interviews, mail and reminders. Paid assistants cost money every month, and free chatbots forget everything, can't act and stop when one provider is busy.",
      approach: [
        "A spoken mock interview that first asks the role and level, then one question about your background, then mixes resume, technical and behavioural questions: one at a time, follow-ups on vague answers, and a live coach that rates each answer 1 to 5 with one tip.",
        "A strict report card: pace, filler words and stutters measured in code; content, clarity, structure and confidence scored under a rubric where average is 5 out of 10.",
        "Study help for any exam (UPSC, SSC, NEET, JEE, GATE): simple explanations, one-question-at-a-time quizzes and dated study plans.",
        "48 agent tools: daily brief, music shared with Harvey, reminders, notes, Gmail and Calendar, and website health checks, by voice or text.",
      ],
      engineering: [
        "Cloud brain on Cloudflare (Workers, Durable Objects, D1) with a web app, PC tray app, Android app with widget and bubble, and a Telegram bot.",
        "A model router across 6 free providers (Groq, Cerebras, Workers AI, Gemini, OpenRouter, GitHub Models); private text only ever goes to Groq, Cerebras or Workers AI, checked by a test.",
        "373 Vitest tests pass. On 30 test transcripts the report card averaged 8.2 strong, 5.7 average and 3.3 weak, with no overlap (not yet compared with a person's scores).",
        "Accessibility: text size 85–160%, high contrast, reduce motion, a dyslexia-friendly font and colour-blind-safe status colours.",
      ],
      pipeline: ["Voice / text", "Instant answers", "Lane + tools", "Model router", "Agent loop", "Approval gate", "Reply + voice"],
      stack: {
        Cloud: ["Cloudflare Workers", "Durable Objects", "D1", "KV"],
        Models: ["Groq (gpt-oss, Whisper)", "Cerebras", "Gemini", "OpenRouter", "GitHub Models", "Workers AI"],
        Apps: ["React", "Tauri 2 (Rust)", "Android (Kotlin)", "Telegram"],
      },
    },
  },
  {
    id: "genesis",
    logo: "genesis",
    title: "Genesis Prep AI",
    tagline: "AI interview practice by voice or text, with resume analysis and scored reports.",
    domain: "LLM Applications · Full-stack",
    year: "2026",
    accent: "#06b6d4",
    summary:
      "Generates company-specific interview questions with Gemini, runs voice or text interviews, and turns the answers into a scored report with strengths, gaps and a hiring verdict. Upload a PDF resume for an ATS score and an interview round built from it; a dashboard tracks readiness over time.",
    keyStack: ["Gemini 3.5 Flash-Lite", "Web Speech API", "React", "Node.js", "MongoDB"],
    image: genesisShot,
    imageAlt: "Genesis Prep AI interview dashboard",
    problem:
      "Candidates rarely get realistic interview practice with specific, measurable feedback. Static question lists don't adapt to the company, role or level they are preparing for.",
    approach: [
      "Gemini generates company-specific questions across technical and mixed tracks at multiple difficulty levels.",
      "Answers are scored on technical depth, communication, confidence and problem solving, returning strengths, gaps and a hiring verdict.",
      "Voice mode with browser speech recognition and an AI interviewer voice; words per minute, filler words and long pauses are counted in code and shown apart from the AI scores.",
      "PDF resume upload with an ATS score, skill gaps and a resume-based interview round; the dashboard tracks average and best score, streak and an interview-readiness score.",
    ],
    engineering: [
      "REST API on Node.js and Express with JWT sessions, bcrypt, per-user rate limits and daily caps on AI actions.",
      "Answers and resume text are treated as untrusted data in prompts; scores are clamped and the overall score is calculated in code.",
      "Tests with Node's test runner, supertest, an in-memory MongoDB and a mocked Gemini run on GitHub Actions on every push.",
      "A grader evaluation grades 40 answer pairs 3 times to measure score stability; 34 of the 40 reference scores were written by an AI, so agreement is weak evidence until a person scores them.",
    ],
    pipeline: ["Role + company", "Question generation", "Voice / text answer", "LLM evaluation", "Scored report", "Dashboard"],
    stack: {
      LLM: ["Gemini 3.5 Flash-Lite", "@google/genai", "Structured output"],
      Backend: ["Node.js", "Express", "MongoDB Atlas", "JWT"],
      Frontend: ["React", "Vite", "Tailwind CSS", "Web Speech API"],
      Infra: ["Render", "GitHub Actions"],
    },
    status: [
      ["live", "Live on Render's free tier; the server sleeps when idle, so the first load can take about a minute."],
      ["live", "Source code is public."],
    ],
    links: {
      live: "https://genesis-prep-ai-2.onrender.com",
      code: "https://github.com/PushkarSingh0074/genesis-prep-ai",
    },
  },
  {
    id: "preppilot",
    logo: "preppilot",
    title: "PrepPilot",
    tagline: "Free exam prep in Hindi and English, with an AI tutor that cites its sources.",
    domain: "LLM Applications · RAG · Full-stack",
    year: "2026",
    accent: "#5a62e4",
    summary:
      "A phone-first study app with past papers, notes, mock tests, a study plan and an AI tutor, starting with GATE CS and GATE DA: all 975 official questions from 2019–2026 explained. Ask a doubt and the answer shows the page it came from; if the notes don't cover it, it says so.",
    keyStack: ["RAG", "pgvector", "multilingual-e5", "FastAPI", "Next.js", "Supabase"],
    image: preppilotShot,
    imageAlt: "PrepPilot home page with the AI tutor citing the notes page it used",
    problem:
      "Students preparing for India's big exams juggle scattered PDFs, paid coaching and AI chatbots that sound sure but make things up. PrepPilot puts the official papers, notes and a tutor in one free place, and the tutor shows the page each fact came from.",
    approach: [
      "Hybrid search: each doubt is matched by keywords and by meaning (multilingual-e5-small, ONNX, on the server) and the two lists are merged; with no strong match the tutor says \"not in your notes\" instead of guessing.",
      "Only the matched pages go to gpt-oss-120b on Groq with the rule \"answer only from these sources\"; notes are treated as data, answers are cleaned, and every citation links to its page.",
      "Measured on the 77 live GATE CS and DA notes: right note in the top 5 for 98% of 86 questions (100% of 40 new ones), 95% correct answers on 80, a cited page that holds the fact 94% of the time, and 25 of 25 uncovered topics answered \"not in your notes\".",
      "Study tools: exam-screen mock tests with negative marking, past papers as timed tests, most-asked topics, a notes library, a day-by-day planner, mistake log, flashcards, a daily current-affairs quiz and questions from your own uploads.",
    ],
    engineering: [
      "AI gateway: a student's own Gemini key first, then Groq (does not train on data), then OpenRouter free models only for the typed question with emails and phone numbers removed; if all are busy, the matching notes, never an error page.",
      "Supabase Postgres + pgvector with row-level security, private file storage with short-lived links and Google sign-in; JEE and NEET students, many under 18, are never sent to Gemini.",
      "FastAPI on Render's free tier and Next.js on Netlify; GitHub Actions runs daily jobs and a weekly encrypted backup; 736 automated server tests pass before each release.",
    ],
    pipeline: ["Doubt", "Keyword + meaning search", "Strong match?", "Cited pages → gpt-oss-120b", "Cleaned answer", "Links to source pages"],
    stack: {
      "AI / Search": ["RAG", "multilingual-e5-small (ONNX)", "pgvector", "Groq (gpt-oss-120b)", "Gemini", "OpenRouter"],
      Backend: ["Python", "FastAPI", "PostgreSQL"],
      Frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      Infra: ["Netlify", "Render", "Supabase", "GitHub Actions"],
    },
    status: [
      ["live", "Live at mypreppilot.in in Hindi and English. Notes, a 10-question GATE mock and past papers work without sign-in."],
      ["not", "The 95% correct-answer figure is an automatic check, not yet reviewed by a person; only the GATE CS and DA notes have been tested."],
      ["not", "UPPSC Prelims papers join in the January release."],
    ],
    links: {
      live: "https://mypreppilot.in",
      code: "https://github.com/PushkarSingh0074/preppilot",
      codeLabel: "Project page",
      note: "Source private · available on request",
    },
  },
];

export const skills = [
  {
    group: "Machine Learning",
    items: ["PyTorch", "Deep learning", "Sequence models (BiLSTM, attention)", "Transformers", "Model evaluation"],
  },
  {
    group: "Computer Vision",
    items: ["Object detection (YOLOv8)", "Vision-language models", "OCR & document AI", "Image classification"],
  },
  {
    group: "Speech & LLMs",
    items: ["Speech-to-text (Whisper)", "Neural TTS", "Speaker verification", "Local LLMs (llama.cpp)", "RAG (pgvector)", "Gemini API", "Prompt design"],
  },
  {
    group: "Languages & Data",
    items: ["Python", "C", "Dataset preprocessing & augmentation", "librosa (audio features)", "SQLite", "MongoDB", "PostgreSQL"],
  },
  {
    group: "ML Engineering",
    items: ["FastAPI", "REST APIs", "CUDA / GPU memory management", "Kaggle GPU training", "Google Cloud Run", "Git, Git LFS & Linux", "pytest"],
  },
  {
    group: "Software",
    items: ["TypeScript", "JavaScript", "React", "Next.js", "Node.js", "Express"],
  },
];

export const education = {
  degree: "Bachelor of Technology — Computer Science & Data Science",
  school: "Galgotias College of Engineering & Technology",
  period: "2023 — 2027",
  status: "Final (fourth) year · Graduating 2027",
  cgpa: "6.8 / 10",
  showCgpa: false, // set to true to display CGPA on the site
  alongside: [
    "Preparing for GATE CSE to strengthen core computer science fundamentals",
    "Designing and training CNN models on Kaggle GPU infrastructure",
    "Self-directed focus on computer vision, deep learning and ML systems",
  ],
  coursework: [
    "Machine Learning",
    "Artificial Intelligence",
    "Data Structures & Algorithms",
    "Database Systems",
    "Operating Systems",
    "Computer Networks",
  ],
};
