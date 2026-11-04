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
    title: "Low-Latency Telephony & Streaming Voice Pipeline",
    nodes: [
      {
        step: "01. Ingestion",
        title: "Twilio Media Streams",
        tech: "WebSockets / μ-law 8kHz",
        desc: "Bidirectional streaming audio via Twilio Media Streams over WebSocket. Handles raw audio chunks and continuous connection health.",
        metric: "Streaming Latency: <15ms"
      },
      {
        step: "02. VAD & Buffering",
        title: "Voice Activity Detection",
        tech: "Silero VAD / Circular Buffer",
        desc: "Real-time speech detection and silence gating to trigger instant turn-taking and avoid transmitting ambient acoustic background noise.",
        metric: "Detection window: 30ms chunks"
      },
      {
        step: "03. Speech-to-Text",
        title: "Faster Whisper / NeMo",
        tech: "CTranslate2 / Parakeet",
        desc: "Self-hosted streaming ASR replacing high-cost APIs. Cut speech infra bills by 94% with high word accuracy for Indian English accents.",
        metric: "ASR Inference: ~180ms"
      },
      {
        step: "04. LLM Streaming",
        title: "FastAPI Async Engine",
        tech: "LangGraph / Async Generators",
        desc: "Token-streaming LLM orchestration with intent check. First chunk yields within milliseconds to feed the speech synthesizer ahead of full completion.",
        metric: "Time to First Token: <220ms"
      },
      {
        step: "05. Text-to-Speech",
        title: "Kokoro & Piper TTS",
        tech: "ONNX Runtime / Streaming",
        desc: "Ultra-fast neural speech synthesis generating high-fidelity natural audio chunks sequentially without buffering entire paragraphs.",
        metric: "TTS RTF (Real-Time Factor): 0.12x"
      },
      {
        step: "06. Playback Sync",
        title: "Twilio Output Queue",
        tech: "Barge-in / Packet Sequencing",
        desc: "Audio playback sequencing over WebSockets with barge-in interruption detection to instantly clear buffer when caller starts speaking.",
        metric: "Barge-in Cutoff: <50ms"
      }
    ]
  },
  rag: {
    title: "Hybrid Vector + BM25 RAG with Cross-Encoder Reranker",
    nodes: [
      {
        step: "01. Input",
        title: "Query Analysis",
        tech: "FastAPI / Normalization",
        desc: "Receives raw user query, strips noise, extracts lexical tokens and generates dense semantic embeddings simultaneously.",
        metric: "Preprocessing: <3ms"
      },
      {
        step: "02. Dense Retrieval",
        title: "Vector Search",
        tech: "Qdrant & FAISS / Cosine",
        desc: "Performs top-K semantic nearest-neighbor retrieval on domain-specific vector indices.",
        metric: "Dense Top-50: ~12ms"
      },
      {
        step: "03. Sparse Retrieval",
        title: "Lexical Retrieval",
        tech: "BM25 / Exact Term Match",
        desc: "Captures strict keyword precision, acronyms, product SKUs and error codes that pure vector embeddings miss.",
        metric: "BM25 Top-50: ~5ms"
      },
      {
        step: "04. Fusion",
        title: "Reciprocal Rank Fusion",
        tech: "RRF Scoring (k=60)",
        desc: "Merges dense semantic and lexical ranked lists into an unbiased combined score distribution without requiring score calibration.",
        metric: "Fusion Latency: <1ms"
      },
      {
        step: "05. Cross-Encoder",
        title: "FlashRank Reranking",
        tech: "MiniLM-L6-v2 Cross-Encoder",
        desc: "Evaluates full query-passage joint attention for top candidate chunks, discarding low-confidence passages below relevance thresholds.",
        metric: "Rerank Top-10: ~28ms"
      },
      {
        step: "06. Evaluation",
        title: "Eval Harness & LLM",
        tech: "Precision@K / LLM-as-Judge",
        desc: "Automated regression monitoring evaluating Recall@K, MRR and factual grounding before returning the final response.",
        metric: "Evaluation: Automated CI"
      }
    ]
  },
  agent: {
    title: "Stateful LangGraph Workflow with Deterministic Routing & HITL",
    nodes: [
      {
        step: "01. Intake",
        title: "Fast Intent Router",
        tech: "Fuzzy / Exact / Regex",
        desc: "Deterministic sub-0.5ms intent router resolves obvious routing, follow-up resolutions and cancellations without paying for an LLM call.",
        metric: "Routing Latency: <0.5ms"
      },
      {
        step: "02. LangGraph DAG",
        title: "Stateful Graph Engine",
        tech: "LangGraph / Memory Checkpointer",
        desc: "Manages conversation state machine, branching logic, conditional transitions and checkpoint persistence across sessions.",
        metric: "State Transition: <4ms"
      },
      {
        step: "03. Tool Dispatch",
        title: "Multi-Provider LLM",
        tech: "Claude / GPT-4o / Ollama",
        desc: "Executes tool calls and query planning with automatic fallback to local Ollama models on API rate limit or outage.",
        metric: "Fallback Resiliency: 99.9%"
      },
      {
        step: "04. HITL Interrupt",
        title: "Human-in-the-Loop Review",
        tech: "Interrupt / Resume Pattern",
        desc: "High-stakes operations (disputes, refunds, auth changes) pause workflow execution and alert agents for approval.",
        metric: "Zero Hallucination Risk"
      },
      {
        step: "05. Live Updates",
        title: "SSE Stream Engine",
        tech: "Server-Sent Events",
        desc: "Streams graph node execution state, verification progress and final results live to the client UI.",
        metric: "Real-Time Updates: 0ms lag"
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

    metrics: () => `★ <b>94% Speech Cost Reduction</b> (ClaySys: Replaced commercial STT/TTS APIs with Faster Whisper, Kokoro, Piper)
★ <b>&lt;0.5ms Intent Routing</b> (PolicyDesk: Sub-millisecond deterministic intent router without LLM API overhead)
★ <b>Production Turn-Taking</b> (Twilio Media Streams + WebSocket duplex audio buffering & barge-in handling)
★ <b>CGPA 8.97 / 10</b> (Don Bosco College of Engineering, Computer Engineering 2024)`,

    voice: () => `<b>Voice AI Telephony Stack:</b>
- Protocol: Twilio Media Streams & Duplex WebSockets (8kHz μ-law)
- STT: Faster Whisper (CTranslate2) & NVIDIA NeMo Parakeet
- TTS: Kokoro & Piper for ultra-low RTF neural speech synthesis
- Turn-Taking: Audio chunk buffer sequencing with barge-in interruption handling
- Microservices: Asynchronous FastAPI on Docker & Kubernetes`,

    projects: () => `1. <b>PolicyDesk</b>: Escalation-Aware Support Platform
   - LangGraph stateful DAG, sentence-level Parent-Child RAG, HITL review, SSE updates.
2. <b>ApexGuard</b>: LLM Gateway & Hybrid RAG Platform
   - Token-bucket rate limiting, Qdrant + BM25 Reciprocal Rank Fusion, FlashRank cross-encoder, automated eval suite.`,

    skills: () => `<b>Voice AI:</b> WebSockets, Twilio Media Streams, Faster Whisper, Kokoro, Piper, VAD
<b>Generative AI:</b> LangGraph, RAG, Reciprocal Rank Fusion, Qdrant, FAISS, Cross-Encoders, Ollama
<b>Backend & Cloud:</b> FastAPI, AsyncIO, Docker, Kubernetes, PostgreSQL, Linux, Git
<b>Languages:</b> Python, SQL, JavaScript, C#`,

    contact: () => `• Email: <a href="mailto:abhinavkuppasad@gmail.com" class="term-prompt">abhinavkuppasad@gmail.com</a>
• Phone: +91 8999681766
• LinkedIn: <a href="https://www.linkedin.com/in/abhinav-kuppasad" target="_blank" class="term-prompt">linkedin.com/in/abhinav-kuppasad</a>
• GitHub: <a href="https://github.com/27-Abhi" target="_blank" class="term-prompt">github.com/27-Abhi</a>`,

    hire: () => `Ready to build high-scale, low-latency AI systems together!
Open to AI/ML Engineer, Voice AI Engineer, and GenAI roles in Bengaluru, Hybrid, or Remote.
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
