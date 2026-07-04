const projects = [
  {
    title: "StaffOS",
    subtitle: "Enterprise Workforce Management Platform",
    image: "/projects/staffos.png",
    github: "https://github.com/puneethpullemla/StaffOS-Enterprise-Workforce-Management-Platform",
    live: "http://34.201.2.195/",
    description:
      "Production-grade HR platform with JWT authentication, RBAC, payroll, attendance, Docker deployment and CI/CD.",
    tech: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Docker", "AWS"],
    metrics: ["JWT", "RBAC", "Docker", "CI/CD"],
  },

  {
    title: "Multi-Agent Research Assistant",
    subtitle: "LangGraph + Groq + Tavily",
    image: "/projects/research.png",
    github: "https://github.com/puneethpullemla/multi-agent-research-assistant",
    live: "https://multi-agent-research-assistant-lamg.onrender.com",
    description:
      "4-agent autonomous AI system capable of researching, verifying facts and generating structured reports.",
    tech: ["LangGraph", "LangChain", "Groq", "Tavily"],
    metrics: ["4 Agents", "Fact Verification", "Docker", "Render"],
  },

  {
    title: "Document Intelligence Platform",
    subtitle: "RAG over PDFs",
    image: "/projects/rag.png",
    github: "https://github.com/puneethpullemla/AI-Pdf-Chatbot",
    live: "https://ai-pdf-chatbot-nxgzdrmssrncf7mszyeus4.streamlit.app",
    description:
      "Retrieval-Augmented Generation pipeline with optimized semantic retrieval.",
    tech: ["LangChain", "FAISS", "FLAN-T5", "Streamlit"],
    metrics: ["40% Faster", "RAG", "Embeddings"],
  },

  {
    title: "AI Resume Analyzer",
    subtitle: "ATS + NLP",
    image: "/projects/resume-analyzer.png",
    github: "https://github.com/puneethpullemla/AI-Resume-Analyzer",
    live: "https://ai-resume-analyzer-huxng3d6appazt6dyeocvcs.streamlit.app",
    description:
      "Semantic ATS analyzer using Sentence Transformers and NLP.",
    tech: ["Sentence Transformers", "NLP", "Scikit-Learn"],
    metrics: ["90% Accuracy", "ATS", "Embeddings"],
  },

  {
    title: "Movie Recommendation System",
    subtitle: "Content Recommendation",
    image: "/projects/movie.png",
    github: "https://github.com/puneethpullemla/movie-recommendation-system",
    live: "https://movie-recommendation-system-bxnzcbx5gf3e4ryx5xpuua.streamlit.app",
    description:
      "Content-based movie recommendation engine over 5000+ movies.",
    tech: ["TF-IDF", "NumPy", "TMDB API"],
    metrics: ["<200ms", "5000+ Movies"],
  },
];

export default projects;