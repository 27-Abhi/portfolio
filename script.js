/* ===================================================================
   Abhinav Kuppasad — AI/ML Engineer Portfolio Script
   Interactive Terminal, Architecture Inspector, Theme Toggler, Copy Toast
   =================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initArchitectureVisualizer();
  initInteractiveTerminal();
  initCopyActions();
});

/* -------------------------------------------------------------------
   1. Theme Management (Dark / Light)
   ------------------------------------------------------------------- */
function initTheme() {
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
  } else if (!prefersDark) {
    // Default is dark; only switch if explicit light preference
    // document.documentElement.setAttribute('data-theme', 'light');
    updateThemeIcon('dark');
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }
}

function updateThemeIcon(theme) {
  const icon = document.getElementById('themeIcon');
  if (!icon) return;
  if (theme === 'light') {
    // Show Moon icon for switching to dark
    icon.innerHTML = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>`;
  } else {
    // Show Sun icon for switching to light
    icon.innerHTML = `<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>`;
  }
}

/* -------------------------------------------------------------------
   2. Navbar Scroll Spy & Mobile Menu
   ------------------------------------------------------------------- */
function initNavbar() {
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  const links = document.querySelectorAll('.nav-links a');

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
    });

    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
      });
    });
  }

  // Scroll spy
  window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.pageYOffset + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute('id');
      }
    });

    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* -------------------------------------------------------------------
   3. Interactive Architecture Visualizer
   ------------------------------------------------------------------- */
const ARCHITECTURES = {
  voice: {
    title: "Real-Time Telephony & Streaming Voice Pipeline",
    nodes: [
      {
        step: "01. Ingestion",
        title: "Twilio Media Streams",
        tech: "WebSockets / Bidirectional Audio",
        desc: "Bidirectional streaming audio via Twilio Media Streams over WebSockets, handling continuous audio frames and live-agent handoff.",
        metric: "Async FastAPI + Kubernetes"
      },
      {
        step: "02. VAD & Buffering",
        title: "Voice Activity Detection",
        tech: "VAD / Streaming Buffer",
        desc: "Real-time voice activity detection and silence gating to segment caller speech and avoid processing background noise.",
        metric: "WebSocket Concurrency Tuned"
      },
      {
        step: "03. Speech-to-Text",
        title: "Faster Whisper / NeMo",
        tech: "Faster Whisper / NeMo Parakeet",
        desc: "Self-hosted open-source ASR replacing commercial STT/TTS vendors, cutting speech infrastructure costs by 94%.",
        metric: "Verified: -94% Speech Infra Cost"
      },
      {
        step: "04. Agent & Auth Guard",
        title: "LangGraph + Policy Guard",
        tech: "LangGraph / FastAPI Async",
        desc: "Multi-agent banking assistant with a deterministic transaction authorization guard (fail-closed SIM-swap policies, value-based holds) and step-up auth (SMS OTP & face liveness).",
        metric: "Fail-Closed Payment Policy"
      },
      {
        step: "05. Text-to-Speech",
        title: "Kokoro & Piper TTS",
        tech: "Kokoro / Piper / Open-Source TTS",
        desc: "Open-source neural speech synthesis deployed in containerized FastAPI microservices for low-latency banking telephony.",
        metric: "Open-Source Vendor Replacement"
      },
      {
        step: "06. Playback Sync",
        title: "Twilio Output Queue",
        tech: "Playback Sequencing / WebSockets",
        desc: "Ordered audio playback sequencing over Twilio Media Streams WebSockets for smooth conversational responses.",
        metric: "Bidirectional Stream Sync"
      }
    ]
  },
  rag: {
    title: "Hybrid Vector + BM25 RAG with Cross-Encoder Reranker",
    nodes: [
      {
        step: "01. Input",
        title: "Query & Chunking",
        tech: "FastAPI / Parent-Child Chunks",
        desc: "Multi-strategy chunking pipeline matching sentence-level chunks for retrieval precision while returning full parent paragraphs for context.",
        metric: "Relevance Threshold Gating"
      },
      {
        step: "02. Dense Retrieval",
        title: "Vector Search",
        tech: "Qdrant & FAISS / Embeddings",
        desc: "Performs top-K semantic nearest-neighbor retrieval across Qdrant and FAISS vector indices.",
        metric: "Qdrant + FAISS Dense Index"
      },
      {
        step: "03. Sparse Retrieval",
        title: "Lexical Retrieval",
        tech: "BM25 / Exact Term Match",
        desc: "Captures strict keyword precision, acronyms, policy codes, and domain terms that pure vector embeddings miss.",
        metric: "Exact Lexical Matching"
      },
      {
        step: "04. Fusion",
        title: "Reciprocal Rank Fusion",
        tech: "RRF Scoring",
        desc: "Merges Qdrant dense, FAISS, and BM25 lexical ranked lists into a unified ranking without score calibration.",
        metric: "Hybrid Multi-Index Fusion"
      },
      {
        step: "05. Cross-Encoder",
        title: "FlashRank Reranking",
        tech: "FlashRank Cross-Encoder",
        desc: "Re-ranks fused candidates with a FlashRank cross-encoder and blocks answers below relevance thresholds.",
        metric: "Cross-Encoder Precision"
      },
      {
        step: "06. Evaluation",
        title: "Eval Harness & LLM",
        tech: "P@K / R@K / MRR / LLM-as-Judge",
        desc: "Automated evaluation harness measuring Precision@K, Recall@K, MRR, and LLM-as-a-Judge answer correctness.",
        metric: "Automated Retrieval & Answer Eval"
      }
    ]
  },
  agent: {
    title: "Stateful LangGraph Workflow with Deterministic Routing & HITL",
    nodes: [
      {
        step: "01. Intake",
        title: "Fast Intent Router",
        tech: "Fuzzy Matching / Follow-Up Resolution",
        desc: "Deterministic intent router in PolicyDesk resolves queries and follow-ups in under 0.5 ms without calling an LLM.",
        metric: "Verified: <0.5ms Intent Routing"
      },
      {
        step: "02. LangGraph DAG",
        title: "Stateful Graph Engine",
        tech: "LangGraph / SQLite + PostgreSQL",
        desc: "Manages conversation state machine, checkpointed in SQLite with PostgreSQL as the relational store.",
        metric: "Checkpointed State Persistence"
      },
      {
        step: "03. Tool Dispatch",
        title: "Multi-Provider LLM",
        tech: "Claude / OpenAI / Local Ollama",
        desc: "Multi-provider LLM client with token-bucket rate limiting, exponential backoff, and intent-based model routing.",
        metric: "Multi-Provider Failover"
      },
      {
        step: "04. HITL & 2FA",
        title: "Human-in-the-Loop Review",
        tech: "Interrupt / Resume + SMS OTP / TOTP",
        desc: "Dispute review and high-risk actions pause via LangGraph interrupt/resume, protected by 2FA (SMS OTP and TOTP) and priority escalation tickets.",
        metric: "Priority Escalation & 2FA"
      },
      {
        step: "05. Live Updates",
        title: "SSE Stream Engine",
        tech: "Server-Sent Events",
        desc: "Streams live workflow status updates and review outcomes directly to the client UI.",
        metric: "Real-Time SSE Status Stream"
      }
    ]
  }
};

function initArchitectureVisualizer() {
  const tabs = document.querySelectorAll('.pipeline-tab');
  const flowContainer = document.getElementById('pipelineFlow');
  const inspectorTitle = document.getElementById('inspectorTitle');
  const inspectorTech = document.getElementById('inspectorTech');
  const inspectorDesc = document.getElementById('inspectorDesc');
  const inspectorMetric = document.getElementById('inspectorMetric');

  if (!flowContainer || !tabs.length) return;

  function renderPipeline(key) {
    const data = ARCHITECTURES[key];
    if (!data) return;

    flowContainer.innerHTML = '';
    data.nodes.forEach((node, index) => {
      const nodeEl = document.createElement('div');
      nodeEl.className = `flow-node ${index === 0 ? 'active-node' : ''}`;
      nodeEl.innerHTML = `
        <div class="flow-node-step">${node.step}</div>
        <div class="flow-node-title">${node.title}</div>
        <div class="flow-node-tech">${node.tech}</div>
      `;

      nodeEl.addEventListener('click', () => {
        document.querySelectorAll('.flow-node').forEach(n => n.classList.remove('active-node'));
        nodeEl.classList.add('active-node');
        updateInspector(node);
      });

      flowContainer.appendChild(nodeEl);

      // Add arrow if not last
      if (index < data.nodes.length - 1) {
        const arrow = document.createElement('div');
        arrow.className = 'flow-arrow';
        arrow.innerHTML = '➔';
        flowContainer.appendChild(arrow);
      }
    });

    // Default select first node
    updateInspector(data.nodes[0]);
  }

  function updateInspector(node) {
    if (inspectorTitle) inspectorTitle.textContent = `${node.step}: ${node.title}`;
    if (inspectorTech) inspectorTech.textContent = `[${node.tech}]`;
    if (inspectorDesc) inspectorDesc.textContent = node.desc;
    if (inspectorMetric) inspectorMetric.textContent = `Performance Target: ${node.metric}`;
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const pipelineKey = tab.getAttribute('data-pipeline');
      renderPipeline(pipelineKey);
    });
  });

  // Initial render
  renderPipeline('voice');
}

/* -------------------------------------------------------------------
   4. Interactive Terminal Emulator
   ------------------------------------------------------------------- */
function initInteractiveTerminal() {
  const input = document.getElementById('termInput');
  const body = document.getElementById('terminalBody');
  const chips = document.querySelectorAll('.chip-cmd');

  if (!input || !body) return;

  const COMMANDS = {
    help: () => `Available commands:
  • <span class="term-accent">metrics</span>    - Key production engineering achievements
  • <span class="term-accent">voice</span>      - Low-latency voice architecture overview
  • <span class="term-accent">projects</span>   - Open-source platforms (PolicyDesk, ApexGuard)
  • <span class="term-accent">skills</span>     - Core tech stack & tools
  • <span class="term-accent">contact</span>    - Email, LinkedIn, GitHub & phone
  • <span class="term-accent">clear</span>      - Clear terminal screen`,

    metrics: () => `★ <b>94% Speech Cost Reduction</b> (ClaySys: Replaced commercial STT/TTS vendors with Faster Whisper, NeMo Parakeet, Kokoro, Piper)
★ <b>Fail-Closed Payment Guard</b> (Intercepts every payment tool call on SIM-swap recency & value-based fraud holds)
★ <b>&lt;0.5ms Intent Routing</b> (PolicyDesk: Deterministic intent router without calling an LLM)
★ <b>CGPA 8.97 / 10</b> (Don Bosco College of Engineering, B.E. Computer Engineering 2024)`,

    voice: () => `<b>Voice AI Telephony Stack:</b>
- Protocol: Twilio Media Streams & Bidirectional WebSockets
- STT: Faster Whisper & NVIDIA NeMo Parakeet
- TTS: Kokoro, Piper & ElevenLabs
- Sequencing: Playback sequencing, VAD, & live-agent handoff
- Microservices: Async FastAPI on Docker & Kubernetes`,

    projects: () => `1. <b>PolicyDesk</b>: Escalation-Aware Support & Dispute Platform
   - LangGraph stateful DAG (<0.5ms intent router), parent-child RAG, HITL review, 2FA (SMS OTP & TOTP), SSE updates.
2. <b>ApexGuard</b>: LLM Gateway & Hybrid RAG Platform
   - Token-bucket rate limiting, Qdrant + FAISS + BM25 Reciprocal Rank Fusion, FlashRank cross-encoder, Precision@K/Recall@K/MRR eval suite.`,

    skills: () => `<b>Voice AI:</b> Twilio Media Streams, WebSockets, Faster Whisper, NeMo Parakeet, Kokoro, Piper, ElevenLabs, VAD
<b>Generative AI:</b> LangGraph, Hybrid RAG (BM25 + RRF), FlashRank Cross-Encoder, Qdrant, FAISS, Ollama, Hugging Face
<b>Backend & Infra:</b> FastAPI, AsyncIO, SSE, Docker, Kubernetes, PostgreSQL, SQLite, Linux, Git
<b>Languages:</b> Python, SQL, JavaScript, C# (Familiar)`,

    contact: () => `• Email: <a href="mailto:abhinavkuppasad@gmail.com" class="term-prompt">abhinavkuppasad@gmail.com</a>
• Phone: +91 8999681766
• LinkedIn: <a href="https://www.linkedin.com/in/abhinav-kuppasad" target="_blank" class="term-prompt">linkedin.com/in/abhinav-kuppasad</a>
• GitHub: <a href="https://github.com/27-Abhi" target="_blank" class="term-prompt">github.com/27-Abhi</a>`,

    hire: () => `Ready to build production voice, agentic, and RAG systems together!
Open to AI/ML Engineer, Voice AI Engineer, and GenAI roles (Working remotely from India / Hybrid / Relocation).
Drop a note at <a href="mailto:abhinavkuppasad@gmail.com" class="term-prompt">abhinavkuppasad@gmail.com</a>.`,

    clear: () => {
      body.innerHTML = '';
      return null;
    }
  };

  function executeCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    // Echo input
    const echoRow = document.createElement('div');
    echoRow.className = 'term-line';
    echoRow.innerHTML = `<span class="term-prompt">guest@abhinav:~$</span> <span class="term-cmd">${raw}</span>`;
    body.appendChild(echoRow);

    if (cmd === 'clear') {
      body.innerHTML = '';
      return;
    }

    const handler = COMMANDS[cmd];
    const outRow = document.createElement('div');
    outRow.className = 'term-out';

    if (handler) {
      outRow.innerHTML = handler();
    } else {
      outRow.innerHTML = `command not found: <code>${cmd}</code>. Type <span class="term-accent">help</span> for available commands.`;
    }

    body.appendChild(outRow);
    body.scrollTop = body.scrollHeight;
  }

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = input.value;
      input.value = '';
      executeCommand(val);
    }
  });

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd');
      executeCommand(cmd);
    });
  });
}

/* -------------------------------------------------------------------
   5. Copy Email and Toast Notification
   ------------------------------------------------------------------- */
function initCopyActions() {
  const copyBtn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('toast');
  const email = 'abhinavkuppasad@gmail.com';

  if (!copyBtn || !toast) return;

  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(email).then(() => {
      showToast(`Copied ${email} to clipboard!`);
    }).catch(() => {
      // Fallback
      showToast(`Email: ${email}`);
    });
  });

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }
}
