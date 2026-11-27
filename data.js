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
    bio: "AI/ML Engineer building production voice and chat AI systems for reputed credit unions and banking clients. Cut speech infrastructure costs by 94% by moving from paid vendors to open-source Speech-to-Text (STT) and Text-to-Speech (TTS) models. Experienced in Python, FastAPI, LangGraph, Retrieval-Augmented Generation (RAG), Docker, and Kubernetes.",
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
        "Cut speech infrastructure costs by 94% for credit union phone systems by replacing paid Speech-to-Text (STT) and Text-to-Speech (TTS) vendors with open-source models (Faster Whisper, NeMo Parakeet, Kokoro, Piper), while lowering response latency.",
        "Built a real-time two-way voice pipeline using Twilio Media Streams and WebSockets, connecting Speech-to-Text, Large Language Models (LLMs), Text-to-Speech, and pre-cached filler audio for natural turn-taking and caller interruptions.",
        "Added a strict transaction safety check inside a LangGraph multi-agent banking assistant that blocks high-risk payments automatically and holds large transfers for human fraud review.",
        "Built a 7-factor phone risk scoring service (checking caller ID verification, VoIP numbers, SIM-swap recency, and call forwarding) and passed risk levels over WebSocket headers to catch phone fraud early.",
        "Created in-chat identity checks using SMS One-Time Passwords (OTP) and biometric face liveness verification, with rate limits and lockouts to stop brute-force and replay attacks.",
        "Built live-agent call transfer with conversation summaries, real-time business hours and holiday sync APIs, PostgreSQL caching, and a safe fallback schedule so callers are never routed to offline queues.",
        "Developed multi-pod active call tracking across Kubernetes and an operations dashboard API so support teams can view and manage live bot and agent calls in real time.",
        "Built a standalone Voice AI testing tool (FastAPI, React, TypeScript) to run multi-turn audio tests against live WebSocket streams and measure latency, auth success, and barge-in handling.",
        "Developed async FastAPI microservices for streaming AI inference and credit union core banking integrations, deployed with Docker and Kubernetes.",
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
        "Stateful LangGraph customer support platform with fast rule-based intent routing (<0.5 ms without an LLM), parent-child Retrieval-Augmented Generation (RAG), human-in-the-loop dispute review with real-time Server-Sent Events (SSE) updates, Two-Factor Authentication (SMS OTP and TOTP), SQLite state checkpointing, PostgreSQL storage, and multi-provider LLM support (Claude, OpenAI, Ollama).",
      stack: ["Python", "FastAPI", "LangGraph", "PostgreSQL", "SQLite", "Docker"],
    },
    {
      name: "ApexGuard",
      subtitle: "LLM Gateway & Hybrid RAG Platform",
      year: "2026",
      github: "https://github.com/27-Abhi",
      demo: "", // Add live demo URL if hosted
      description:
        "FastAPI LLM gateway with rate limiting, automatic retries, and intent-based model routing. Combines Qdrant vector search, FAISS, and BM25 keyword search using Reciprocal Rank Fusion (RRF) with FlashRank cross-encoder reranking and an evaluation suite measuring Precision@K, Recall@K, MRR, and LLM-as-a-Judge answer quality.",
      stack: ["Python", "FastAPI", "Qdrant", "FAISS", "BM25", "FlashRank", "Docker"],
    },
  ],

  skills: [
    {
      category: "Languages",
      items: ["Python", "SQL", "JavaScript", "TypeScript", "C# (Familiar)"],
    },
    {
      category: "Generative AI",
      items: [
        "Retrieval-Augmented Generation (RAG)",
        "Hybrid Search (BM25, RRF)",
        "LangGraph",
        "LLM Orchestration",
        "Agentic Workflows",
        "LLM Evaluation",
        "Cross-Encoders",
        "Qdrant (Vector Database)",
        "FAISS",
        "Sentence Transformers",
        "OpenAI / Claude / Ollama",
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
        "Voice Activity Detection (VAD)",
        "LiveKit",
        "Twilio Media Streams",
      ],
    },
    {
      category: "Backend & Infra",
      items: [
        "FastAPI",
        "AsyncIO",
        "WebSockets",
        "Server-Sent Events (SSE)",
        "REST APIs",
        "Docker",
        "Kubernetes",
        "PostgreSQL",
        "SQLite",
        "Redis",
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
