const projects = [
  {
    title: "Startup Navigator",
    subtitle: "AI-Powered Startup Knowledge Platform",
    image: "/projects/startup-navigator.png",
    github: "https://github.com/puneethpullemla/Startup-Navigator",
    live: "https://startup-navigator-bice.vercel.app",
    description:
      "Built a production-ready full-stack platform helping entrepreneurs navigate registration, funding, legal compliance, hiring, taxation, branding, and business growth. Implemented a RAG pipeline using Gemini embeddings, pgvector, FastAPI, and PostgreSQL to deliver grounded AI answers from a curated knowledge base of 60+ startup articles. Developed JWT authentication, role-based admin dashboard, analytics, and deployed the complete application on Vercel, Render, and Neon.",
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Gemini API",
      "JWT",
      "SQLAlchemy",
      "Render",
      "Vercel",
      "Neon",
    ],
    metrics: [
      "60+ Articles",
      "15 Topics",
      "RAG",
      "JWT",
      "Admin Panel",
      "Production",
    ],
  },

  {
    title: "StaffOS",
    subtitle: "Enterprise Workforce Management Platform",
    image: "/projects/staffos.png",
    github:
      "https://github.com/puneethpullemla/StaffOS-Enterprise-Workforce-Management-Platform",
    live: "http://34.201.2.195/",
    description:
      "Developed a production-grade workforce management platform with JWT authentication, role-based access control, payroll, attendance management, Dockerized deployment, PostgreSQL, and AWS hosting.",
    tech: [
      "FastAPI",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Docker",
      "AWS",
    ],
    metrics: [
      "JWT",
      "RBAC",
      "Payroll",
      "Attendance",
      "Docker",
      "AWS",
    ],
  },

  {
    title: "Multi-Agent Research Assistant",
    subtitle: "Autonomous AI Research System",
    image: "/projects/research.png",
    github:
      "https://github.com/puneethpullemla/multi-agent-research-assistant",
    live: "https://multi-agent-research-assistant-lamg.onrender.com",
    description:
      "Designed a multi-agent AI workflow using LangGraph, LangChain, Groq, and Tavily Search where specialized agents collaborate to research, verify information, summarize findings, and generate structured reports.",
    tech: [
      "LangGraph",
      "LangChain",
      "Groq",
      "Tavily",
      "Python",
    ],
    metrics: [
      "4 AI Agents",
      "Fact Verification",
      "Research Automation",
      "Docker",
    ],
  },

  {
    title: "Document Intelligence Platform",
    subtitle: "Retrieval-Augmented Generation over PDFs",
    image: "/projects/rag.png",
    github: "https://github.com/puneethpullemla/AI-Pdf-Chatbot",
    live: "https://ai-pdf-chatbot-nxgzdrmssrncf7mszyeus4.streamlit.app",
    description:
      "Built an intelligent document assistant that enables semantic search and question answering over PDFs using LangChain, FAISS vector search, and Transformer-based language models.",
    tech: [
      "LangChain",
      "FAISS",
      "Sentence Transformers",
      "Streamlit",
    ],
    metrics: [
      "RAG",
      "Semantic Search",
      "Embeddings",
      "PDF Chat",
    ],
  },

  {
    title: "AI Resume Analyzer",
    subtitle: "ATS Resume Scoring & NLP Analysis",
    image: "/projects/resume-analyzer.png",
    github: "https://github.com/puneethpullemla/AI-Resume-Analyzer",
    live: "https://ai-resume-analyzer-huxng3d6appazt6dyeocvcs.streamlit.app",
    description:
      "Developed an AI-powered ATS resume analyzer using Sentence Transformers to evaluate resume-job similarity, extract insights, and provide personalized improvement suggestions.",
    tech: [
      "Sentence Transformers",
      "NLP",
      "Scikit-Learn",
      "Streamlit",
    ],
    metrics: [
      "Semantic Matching",
      "ATS",
      "Embeddings",
      "AI Analysis",
    ],
  },

  {
    title: "Movie Recommendation System",
    subtitle: "Content-Based Recommendation Engine",
    image: "/projects/movie.png",
    github:
      "https://github.com/puneethpullemla/movie-recommendation-system",
    live: "https://movie-recommendation-system-bxnzcbx5gf3e4ryx5xpuua.streamlit.app",
    description:
      "Built a content-based movie recommendation engine using cosine similarity and TF-IDF to recommend relevant movies from a dataset of over 5,000 titles with TMDB integration.",
    tech: [
      "Python",
      "TF-IDF",
      "Scikit-Learn",
      "TMDB API",
      "Streamlit",
    ],
    metrics: [
      "5000+ Movies",
      "Cosine Similarity",
      "Recommendations",
      "<200 ms",
    ],
  },
];

export default projects;