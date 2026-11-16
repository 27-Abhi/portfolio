/**
 * ============================================================================
 * PORTFOLIO CONTENT — EDIT THIS FILE TO UPDATE YOUR SITE
 * ============================================================================
 * Everything displayed on the page comes from this single object.
 * No build step needed: edit, save, and push.
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "Abhinav Kuppasad",
    role: "AI/ML Engineer",
    location: "India (Remote)",
    email: "abhinavkuppasad@gmail.com",
    phone: "+91 8999681766",
    resumePath: "resume.pdf",
    resumeFilename: "Abhinav_Kuppasad_Resume.pdf",
    bio: "AI/ML Engineer building production voice and conversational AI systems for enterprise banking. Cut speech infrastructure costs by 94% by moving from proprietary vendors to open-source STT/TTS models. Also built hybrid RAG and LangGraph agent projects in Python and FastAPI, and run services on Kubernetes.",
    links: [
      { label: "GitHub", url: "https://github.com/27-Abhi" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/abhinav-kuppasad" },
      { label: "Email", url: "mailto:abhinavkuppasad@gmail.com" },
    ],
  },

  experience: [
    {
      role: "AI/ML Engineer",
      company: "ClaySys Technologies",
      location: "India (Remote)",
      period: "Sep 2024 — Present",
      bullets: [
        "Cut speech infrastructure costs by 94% by replacing commercial STT/TTS vendors with open-source models (Faster Whisper, NeMo Parakeet, Kokoro, Piper) for banking telephony, reducing end-to-end latency.",
        "Engineered a deterministic transaction authorization guard in a LangGraph multi-agent banking assistant, intercepting every payment tool call with fail-closed policies on high-risk telephony signals (e.g., SIM-swap recency) and value-based holds for human fraud review.",
        "Built dynamic in-conversation step-up authentication (SMS OTP and biometric face liveness) with velocity limiting and lockouts to mitigate brute-force and replay attacks.",
        "Built a real-time voice pipeline streaming audio both ways over Twilio Media Streams and WebSockets, tying STT, the LLM, and TTS together with playback sequencing.",
        "Developed a banking bot interface for voice and text covering user onboarding and authentication, collaborating on face-liveness verification and Twilio-based live-agent handoff integrations.",
        "Developed async FastAPI microservices for streaming inference and speech workflows, deployed with Docker and Kubernetes, and debugged WebSocket streaming concurrency issues.",
      ],
    },
    {
      role: "Backend Intern",
      company: "Onstro (Formerly Teknorix Technologies)",
      location: "Verna, Goa",
      period: "Jul 2023 — Sep 2023",
      bullets: [
        "Built and tested RESTful APIs in C# and .NET for a headless Content Management System (CMS).",
      ],
    },
  ],

  projects: [
    {
      name: "PolicyDesk",
      subtitle: "Escalation-Aware Customer Support & Dispute Platform",
      year: "2026",
      github: "https://github.com/27-Abhi",
      demo: "", // Add live demo URL if hosted
      description:
        "Stateful LangGraph support platform with a deterministic intent router (<0.5 ms without an LLM), parent-child RAG, human-in-the-loop dispute review (interrupt/resume with SSE updates), 2FA (SMS OTP & TOTP), SQLite checkpointing, PostgreSQL storage, and multi-provider LLM support (Claude, OpenAI, Ollama).",
      stack: ["Python", "FastAPI", "LangGraph", "PostgreSQL", "SQLite", "Docker"],
    },
    {
      name: "ApexGuard",
      subtitle: "LLM Gateway & Hybrid RAG Platform",
      year: "2026",
      github: "https://github.com/27-Abhi",
      demo: "", // Add live demo URL if hosted
      description:
        "FastAPI LLM gateway with token-bucket rate limiting, exponential backoff, and intent-based model routing. Combines Qdrant dense retrieval, FAISS, and BM25 via Reciprocal Rank Fusion with FlashRank cross-encoder reranking and an evaluation harness for Precision@K, Recall@K, MRR, and LLM-as-a-Judge.",
      stack: ["Python", "FastAPI", "Qdrant", "FAISS", "BM25", "FlashRank", "Docker"],
    },
  ],

  skills: [
    {
      category: "Languages",
      items: ["Python", "SQL", "JavaScript", "C# (Familiar)"],
    },
    {
      category: "Generative AI",
      items: [
        "RAG",
        "Hybrid Search (BM25, RRF)",
        "LangGraph",
        "LLM Orchestration",
        "Agentic Workflows",
        "LLM Evaluation",
        "Cross-Encoders",
        "Qdrant",
        "FAISS",
        "Sentence Transformers",
        "Ollama",
        "Hugging Face",
      ],
    },
    {
      category: "Speech AI",
      items: [
        "Faster Whisper",
        "NeMo Parakeet",
        "Kokoro",
        "Piper",
        "ElevenLabs",
        "VAD",
        "Twilio Media Streams",
      ],
    },
    {
      category: "Backend & Infra",
      items: [
        "FastAPI",
        "AsyncIO",
        "WebSockets",
        "SSE",
        "REST APIs",
        "Docker",
        "Kubernetes",
        "PostgreSQL",
        "SQLite",
        "Linux",
        "Git",
      ],
    },
  ],

  education: {
    degree: "B.E. in Computer Engineering",
    school: "Don Bosco College of Engineering",
    location: "Goa, India",
    period: "2020 — 2024",
    grade: "CGPA: 8.97 / 10.0",
  },
};
