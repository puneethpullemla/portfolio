const projects = [
  {
    id: 1,
    title: "StaffOS",
    category: "Software",
    image: "/projects/staffos.png",

    description:
      "Production-grade Workforce Management Platform with JWT authentication, RBAC, payroll, attendance, leave management, Docker deployment and AWS hosting.",

    tech: [
      "React",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "AWS",
      "JWT",
    ],

    live: "http://34.201.2.195/",
    github: "https://github.com/puneethpullemla/StaffOS-Enterprise-Workforce-Management-Platform/tree/main",
  },

  {
    id: 2,

    title: "Multi-Agent Research Assistant",

    category: "AI",

    image: "/projects/multiagent.png",

    description:
      "LangGraph-powered 4-agent autonomous research workflow using Groq, Tavily Search and tool-calling.",

    tech: [
      "LangGraph",
      "LangChain",
      "Groq",
      "Tavily",
      "Docker",
    ],

    live: "https://multi-agent-research-assistant-lamg.onrender.com",

    github: "https://github.com/puneethpullemla/multi-agent-research-assistant",
  },

  {
    id: 3,

    title: "Document Intelligence Platform",

    category: "AI",

    image: "/projects/rag.png",

    description:
      "End-to-end RAG pipeline with semantic retrieval using FAISS and Hugging Face Transformers.",

    tech: [
      "RAG",
      "FAISS",
      "LangChain",
      "Transformers",
    ],

    live: "https://ai-pdf-chatbot-nxgzdrmssrncf7mszyeus4.streamlit.app",

    github: "https://github.com/puneethpullemla/AI-Pdf-Chatbot",
  },

  {
    id: 4,

    title: "AI Resume Analyzer",

    category: "AI",

    image: "/projects/resume.png",

    description:
      "ATS Resume Analyzer using NLP and Sentence Transformers with semantic similarity scoring.",

    tech: [
      "Python",
      "NLP",
      "Sentence Transformers",
    ],

    live: "https://ai-resume-analyzer-huxng3d6appazt6dyeocvcs.streamlit.app",

    github: "https://github.com/puneethpullemla/AI-Resume-Analyzer",
  },

  {
    id: 5,

    title: "Movie Recommendation System",

    category: "ML",

    image: "/projects/movie.png",

    description:
      "Content-based Movie Recommendation Engine using TF-IDF and cosine similarity.",

    tech: [
      "Python",
      "Scikit-learn",
      "TMDB API",
    ],

    live: "https://movie-recommendation-system-bxnzcbx5gf3e4ryx5xpuua.streamlit.app",

    github: "https://github.com/puneethpullemla/movie-recommendation-system",
  },
];

export default projects;