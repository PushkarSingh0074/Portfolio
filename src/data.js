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
  { value: "4", label: "End-to-end AI systems built and deployed" },
  { value: "6", label: "Models orchestrated in one vision pipeline" },
  { value: "45", label: "Agent tools across cloud, PC and phone" },
  { value: "3,700+", label: "Automated tests across the agent codebase" },
];

export const projects = [
  {
    id: "visionassist",
    logo: "vision",
    title: "VisionAssist AI",
    tagline: "Multi-model computer vision platform that sees, reads and speaks.",
    domain: "Computer Vision · Deep Learning · Speech",
    year: "2026",
    accent: "#6366f1",
    summary:
      "Routes every image through a trained gatekeeper model to the right specialist — OCR with a custom BiLSTM classifier, a vision-language model or object detection — then fuses the results into one spoken answer. GPU-served on Cloud Run.",
    keyStack: ["PyTorch", "Florence-2", "YOLOv8", "PaddleOCR", "FastAPI", "Cloud Run GPU"],
    image: visionShot,
    imageAlt: "VisionAssist AI dashboard with image workspace and model status",
    problem:
      "Vision tools are usually single-purpose — a scanner only reads text, a detector only draws boxes. A user who doesn't know what kind of image they have must pick the right tool first, which is a real barrier for visually impaired or hands-busy users.",
    approach: [
      "Trained a Universal Gatekeeper classifier that routes every image (document, natural scene, screenshot, chart, medical) before any heavy model runs.",
      "Document route: PaddleOCR text extraction, layout analysis and a custom BiLSTM + attention classifier for document type (invoice, resume, ID, medical).",
      "Visual route: Florence-2 vision-language model for captions and scene description, with YOLOv8 object detection summarised in natural language.",
      "A fusion engine merges all model outputs into one coherent result, narrated with Piper neural TTS in a fully voice-driven UI.",
    ],
    engineering: [
      "Hardware-adaptive model container detects VRAM at startup — lazy-loads and evicts models on <6 GB GPUs, keeps everything resident on an NVIDIA L4.",
      "FP16 autocast and TF32 on CUDA; warm-up latency regression traced and fixed.",
      "GPU backend on Google Cloud Run with readiness health checks; model weights versioned with Git LFS.",
    ],
    pipeline: ["Image", "Gatekeeper", "OCR · BiLSTM | Florence-2 | YOLOv8", "Fusion engine", "Neural TTS"],
    stack: {
      Models: ["Florence-2", "YOLOv8", "PaddleOCR", "BiLSTM + Attention", "Piper TTS"],
      "ML / Compute": ["PyTorch", "PaddlePaddle", "CUDA"],
      Backend: ["Python", "FastAPI"],
      Frontend: ["React", "TypeScript"],
      Infra: ["Cloud Run (L4 GPU)", "Vercel", "Git LFS"],
    },
    links: {
      live: "",
      code: "",
      note: "Private repository · walkthrough available on request",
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
      "One assistant on every device: a cloud agent on Cloudflare's edge that talks, plays music, sets reminders, reads mail, tracks exams and controls the PC and phone, with approvals before any risky action. One switch moves it to a fully offline engine on the PC that syncs back when the internet returns. Its assistant Cora runs interview practice. Runs entirely on free tiers.",
    keyStack: ["Cloudflare Workers", "Durable Objects", "React", "Tauri (Rust)", "Android", "Groq · Gemini"],
    image: harveyShot,
    imageAlt: "Harvey's Command Center with the hologram, approvals, devices and the daily brief",
    problem:
      "Assistants live in one place: a chat tab, a phone or a PC app. None of them follows you across devices, acts on your own computer safely, or runs without a paid subscription.",
    approach: [
      "A cloud brain (a Durable Object) runs the agent loop and keeps live WebSocket links to the PC and phone, so one Harvey answers from any device.",
      "45 agent tools and 83 native PC actions; only the tools a request needs are sent to the model, keeping prompts small and answers fast.",
      "A model router spreads work across 4 free providers with health scores, cooldowns and fallback, so it runs at zero cost.",
      "Cora, a separate sub-agent for study and interview practice, is supervised by Harvey over a private service binding.",
      "An Offline switch runs a local engine (Qwen3 0.6B, Parakeet, Kokoro) with reminders, memory and chat synced both ways.",
    ],
    engineering: [
      "Risk levels decided by code, approval cards for sending or risky actions, TOTP device trust and encrypted chat history.",
      "Voice: speech-to-text in about 0.5 s, a neural voice, barge-in; Insert is the talk key on the PC. The hologram shows every state, including a gold-and-rose music state.",
      "Grew out of a fully offline Python assistant (63k+ lines, 3,700+ tests) that now runs as its offline engine.",
      "Public demo with a 10-minute, 50-request session (every tab, sample data, a real website checker); the PC and phone apps build in CI and update themselves.",
    ],
    pipeline: ["Voice / text", "Shortcuts", "Lane + tools", "Model router", "Agent loop", "Approval gate", "PC · phone · web", "Voice reply"],
    stack: {
      Cloud: ["Cloudflare Workers", "Durable Objects", "D1", "KV", "Workers AI"],
      Models: ["Groq (gpt-oss, Whisper)", "Gemini", "OpenRouter"],
      Apps: ["React", "Vite", "Tauri (Rust)", "Android (Kotlin)"],
      "Offline engine": ["Python", "llama.cpp · Qwen3", "Parakeet", "Kokoro TTS"],
    },
    links: {
      live: "https://harvey-demo.cora-worker.workers.dev",
      code: "https://github.com/PushkarSingh0074/Harvey",
      codeLabel: "Showcase",
      note: "Source private · available on request",
    },
    sub: {
      name: "Cora",
      role: "Harvey's assistant",
      text: "Runs study and interview practice: mock interviews with a live coach and a scored report card, and is the assistant on phones. Harvey supervises it over a private link.",
      live: "https://cora-demo.cora-worker.workers.dev",
      code: "https://github.com/PushkarSingh0074/Cora",
      problem:
        "Interview practice and exam prep tools rarely talk back: question banks don't follow up on a vague answer, don't measure how you speak, and study apps can't also run your day.",
      approach: [
        "A spoken mock interview that first asks the role and level, then one question about your background, then interviews for that role: one question at a time, follow-ups on vague answers, and a live coach that rates each answer 1 to 5 with one tip.",
        "A strict report card: pace, filler words and stutters measured in code; content, clarity, structure and confidence scored under a rubric where average is 5 out of 10.",
        "Study help for any exam: simple explanations, one-question-at-a-time quizzes and dated study plans.",
        "Daily brief, music, reminders, notes, Gmail and Calendar, and website health checks, by voice or text. The public demo checks any website for real and shows a 24-hour response-time chart.",
      ],
      engineering: [
        "Cloud brain on Cloudflare (Workers, Durable Objects, D1) with a web app, PC tray app, Android app with widget and bubble, and a Telegram bot.",
        "A model router across free providers (Groq, Gemini, Cerebras, OpenRouter, Workers AI) with health scores, cooldowns and a private lane.",
        "Risk levels decided by code, approval cards for sending or publishing, encrypted backups and an audit log.",
        "Harvey supervises Cora over a private service binding; wrong keys are refused, logged and rate-limited.",
      ],
      pipeline: ["Voice / text", "Instant answers", "Lane + tools", "Model router", "Agent loop", "Approval gate", "Reply + voice"],
      stack: {
        Cloud: ["Cloudflare Workers", "Durable Objects", "D1", "KV"],
        Models: ["Groq (Whisper)", "Gemini", "Cerebras", "Workers AI"],
        Apps: ["React", "Tauri (Rust)", "Android (Kotlin)", "Telegram"],
      },
    },
  },
  {
    id: "genesis",
    logo: "genesis",
    title: "Genesis Prep AI",
    tagline: "LLM-powered interview practice with structured performance scoring.",
    domain: "LLM Applications · Full-stack",
    year: "2026",
    accent: "#06b6d4",
    summary:
      "Generates company- and level-specific interview questions with Gemini, scores voice or text answers against a structured rubric, and tracks readiness over time on a personal dashboard.",
    keyStack: ["Gemini 2.5 Flash", "Web Speech API", "React", "Node.js", "MongoDB"],
    image: genesisShot,
    imageAlt: "Genesis Prep AI interview dashboard",
    problem:
      "Candidates rarely get realistic interview practice with specific, measurable feedback — generic question banks don't adapt to the company, role or level they are preparing for.",
    approach: [
      "Gemini 2.5 Flash generates company-specific questions across technical and mixed tracks at multiple difficulty levels.",
      "Answers are evaluated against a structured rubric — technical depth, communication, confidence, problem solving — returning strengths, gaps and a hiring verdict.",
      "Voice interview mode using the Web Speech API with live transcription, alongside a text mode.",
      "Dashboard tracks average and best score, practice streak and an interview-readiness score over time.",
    ],
    engineering: [
      "REST API on Node.js and Express with JWT sessions and bcrypt password hashing.",
      "Interview sessions and reports persisted in MongoDB Atlas.",
      "Deployed on Render as separate web service and static site.",
    ],
    pipeline: ["Role + company", "Question generation", "Voice / text answer", "LLM evaluation", "Scored report", "Dashboard"],
    stack: {
      LLM: ["Gemini 2.5 Flash", "Prompt design", "Structured output"],
      Backend: ["Node.js", "Express", "MongoDB Atlas", "JWT"],
      Frontend: ["React", "Vite", "Web Speech API"],
      Infra: ["Render"],
    },
    links: {
      live: "https://genesis-prep-ai-2.onrender.com",
      code: "https://github.com/PushkarSingh0074/genesis-prep-ai",
    },
  },
  {
    id: "preppilot",
    logo: "preppilot",
    title: "PrepPilot",
    tagline: "Free GATE CS & DA prep app with an AI tutor that cites its sources.",
    domain: "LLM Applications · RAG · Full-stack",
    year: "2026",
    accent: "#5a62e4",
    summary:
      "A phone-first study app for GATE CS and GATE DA: a retrieval-augmented tutor that answers from the notes and shows the page it used, all 975 official questions from 2019–2026 explained, 19 subject notes books and exam-pattern mock tests. Live at mypreppilot.in.",
    keyStack: ["RAG", "pgvector", "multilingual-e5", "FastAPI", "Next.js", "Supabase"],
    image: preppilotShot,
    imageAlt: "PrepPilot home page with the AI tutor citing the notes page it used",
    problem:
      "GATE aspirants juggle scattered PDFs, unofficial answer keys and generic chatbots that answer confidently without sources. There was no free place with the official papers, explained answers and notes organised by the official syllabus, that also works well on a cheap phone.",
    approach: [
      "Retrieval-augmented tutor: questions are embedded with multilingual-e5 (ONNX, int8), matched against notes and papers in Postgres with pgvector, and answered only from the retrieved pages, with the page shown; weak matches return \"not in your notes\" instead of a guess.",
      "Content pipeline: 15 official papers parsed into 975 questions with explanations checked against the official keys, and 19 subject notes books (30+ pages each) rendered to PDF with Playwright and KaTeX, then split into page images and search chunks.",
      "Study tools on top: exam-pattern CBT mock tests, topic quizzes, mistake log, flashcards and a day-by-day planner, in English and Hindi.",
      "LLM calls go through Groq, Gemini and OpenRouter with automatic fallback and per-student daily quotas, so the app stays free to run.",
    ],
    engineering: [
      "FastAPI on Render's free 512 MB tier; heavy PDF processing runs as resumable scripts that skip unchanged files and repair half-finished uploads.",
      "Supabase Postgres with row-level security on every table; encrypted weekly backups and a daily scheduler on GitHub Actions.",
      "Next.js 15 on Netlify with incremental regeneration, so new notes go live without a rebuild; cookie-free visit analytics.",
    ],
    pipeline: ["Official papers + notes", "Parse · explain", "PDF books", "Pages + embeddings", "pgvector search", "Cited answer"],
    stack: {
      "AI / Search": ["RAG", "multilingual-e5 (ONNX)", "pgvector", "Groq", "Gemini"],
      Backend: ["Python", "FastAPI", "PostgreSQL", "PyMuPDF"],
      Frontend: ["Next.js 15", "React", "TypeScript", "Tailwind CSS", "KaTeX"],
      Infra: ["Netlify", "Render", "Supabase", "GitHub Actions"],
    },
    links: {
      live: "https://mypreppilot.in",
      code: "",
      note: "Application code private · project page on GitHub: PushkarSingh0074/preppilot",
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
