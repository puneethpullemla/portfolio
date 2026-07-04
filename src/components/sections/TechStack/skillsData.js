import { FaReact, FaDocker } from "react-icons/fa";
import {
  SiFastapi,
  SiScikitlearn,
  SiLangchain,
} from "react-icons/si";

const skills = [
  {
    title: "AI & LLM Engineering",
    icon: SiLangchain,
    color: "text-purple-400",

    description:
      "Building production-ready RAG pipelines, multi-agent AI systems, semantic search, vector databases, prompt engineering, and LLM-powered applications.",

    items: [
      "LangChain",
      "LangGraph",
      "RAG",
      "Groq",
      "OpenAI API",
      "Prompt Engineering",
      "Tool Calling",
      "FAISS",
      "Vector Embeddings",
      "Semantic Search",
      "Tavily",
      "Hallucination Mitigation",
    ],
  },

  {
    title: "Machine Learning & NLP",
    icon: SiScikitlearn,
    color: "text-fuchsia-400",

    description:
      "Developing NLP systems, recommendation engines, document intelligence platforms, and predictive ML models using modern deep learning frameworks.",

    items: [
      "Scikit-Learn",
      "TensorFlow",
      "PyTorch",
      "Sentence Transformers",
      "BERT",
      "FLAN-T5",
      "TF-IDF",
      "EDA",
      "Model Evaluation",
      "Feature Engineering",
      "Cross Validation",
    ],
  },

  {
    title: "Backend Engineering",
    icon: SiFastapi,
    color: "text-violet-300",

    description:
      "Designing scalable backend services with secure authentication, REST APIs, database optimization, testing, and production deployments.",

    items: [
      "FastAPI",
      "Python",
      "REST APIs",
      "SQLAlchemy",
      "Alembic",
      "JWT",
      "RBAC",
      "PostgreSQL",
      "Swagger",
      "Pytest",
    ],
  },

  {
    title: "Frontend Development",
    icon: FaReact,
    color: "text-purple-300",

    description:
      "Creating responsive interfaces using React, TypeScript, modern UI design, animations, and interactive user experiences.",

    items: [
      "React",
      "TypeScript",
      "Streamlit",
      "Tailwind CSS",
      "Framer Motion",
      "Responsive Design",
    ],
  },

  {
    title: "Cloud & DevOps",
    icon: FaDocker,
    color: "text-fuchsia-300",

    description:
      "Deploying scalable applications using Docker, AWS, GitHub Actions, CI/CD pipelines, automated testing, and cloud infrastructure.",

    items: [
      "Docker",
      "Docker Compose",
      "AWS EC2",
      "AWS S3",
      "GitHub Actions",
      "Render",
      "Git",
      "CI/CD",
      "Nginx",
    ],
  },
];

export default skills;