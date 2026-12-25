export type ProjectCategory =
  | "All"
  | "GenAI & RAG"
  | "Agents"
  | "Mobile"
  | "HealthTech";

export interface ImpactStat {
  value: string;
  label: string;
  detail: string;
}

export interface CompetencyItem {
  title: string;
  group: "AI Systems" | "Engineering & Ops" | "Governance & Leadership";
}

export interface TechStackCategory {
  category: string;
  subtitle: string;
  items: string[];
}

export interface ExperiencePillar {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  bullets: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  metricBadge: string;
  problem: string;
  solution: string;
  impact: string;
  tech: string[];
}

export interface CertificationItem {
  title: string;
  subtitle?: string;
  issuer?: string;
  highlight?: boolean;
}

export const siteConfig = {
  name: "Om Prakash Sonkar",
  monogram: "OPS.",
  url: "https://ommnnitald.github.io",
  title:
    "Om Prakash Sonkar | Lead AI Engineer — GenAI, Enterprise RAG & ISO 27001 Lead",
  description:
    "Portfolio of Om Prakash Sonkar — Lead AI Engineer with 4.5+ years delivering production Generative AI systems, enterprise RAG architectures, multi-agent workflows, and ISO/IEC 27001 & 42001 governance.",
  resumePath: "/Om_Prakash_Sonkar_Lead_AI_Engineer_2026.pdf",
  email: "om.ai.engineer@gmail.com",
  phone: "+91 8299603748",
  location: "Mumbai, India",
  linkedin: "https://www.linkedin.com/in/om-prakash-sonkar-1a0a79114/",
  github: "https://github.com/ommnnitald",
};

export const navigationLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const heroData = {
  availabilityBadge: "Available for Lead / Senior AI Engineering Roles",
  locationBadge: "Mumbai, India",
  name: "Om Prakash Sonkar",
  headline:
    "Lead AI Engineer | GenAI & Enterprise AI Systems | ISO 27001 Implementation Lead",
  subHeadline:
    "4.5+ years designing and delivering production-grade Generative AI systems, enterprise RAG architectures, and agentic workflows—leading a 10-member engineering team while driving ISO/IEC 27001 & 42001 governance.",
  stats: [
    {
      value: "4.5+",
      label: "Years Experience",
      detail: "Production AI & Engineering",
    },
    {
      value: "12+",
      label: "Production AI Systems",
      detail: "Delivered end-to-end",
    },
    {
      value: "10",
      label: "Member Team Managed",
      detail: "5–6 concurrent projects",
    },
    {
      value: "8+",
      label: "Enterprise Accounts",
      detail: "ESG, BFSI, Health & Legal",
    },
  ] satisfies ImpactStat[],
};

export const aboutData = {
  paragraphs: [
    "AI Engineering Lead with 4.5+ years of experience designing and delivering production-grade Generative AI systems across enterprise domains. Manages a 10-member engineering team while staying hands-on across AI architecture, RAG system design, agentic workflows, and client delivery. Has built and shipped systems across ESG compliance, legal document intelligence, healthcare analytics, and community-scale mobile platforms.",
    "Appointed as the organization's lead for ISO/IEC 27001:2022 Information Security Management System certification, successfully overseeing end-to-end implementation across two offices (Mumbai & Kolkata). Holds ISO/IEC 42001:2023 AI Management System certification with strong working knowledge of AI governance frameworks, risk policies, and responsible AI principles.",
  ],
  highlights: [
    {
      label: "Hands-On Architecture & Delivery",
      value: "Enterprise RAG, Multi-Agent Systems & LLMOps",
    },
    {
      label: "Engineering & Client Leadership",
      value: "10-Member Team • 8+ Enterprise Client Accounts",
    },
    {
      label: "Security & AI Governance",
      value: "ISO/IEC 27001:2022 Lead (Mumbai & Kolkata) & 42001:2023 Certified",
    },
  ],
};

export const competencies: CompetencyItem[] = [
  {
    title: "Enterprise RAG Architecture & Hybrid Retrieval",
    group: "AI Systems",
  },
  {
    title: "LLM Engineering, Prompt Design & Inference Optimization",
    group: "AI Systems",
  },
  {
    title: "Agentic AI, Tool Calling & Multi-Agent Orchestration",
    group: "AI Systems",
  },
  {
    title: "LLMOps, Evaluation Pipelines & AI Observability",
    group: "Engineering & Ops",
  },
  {
    title: "Deployment of AI Models",
    group: "Engineering & Ops",
  },
  {
    title: "NLP, Document Intelligence & Intelligent OCR",
    group: "AI Systems",
  },
  {
    title: "ISO/IEC 27001 ISMS End-to-End Implementation Lead",
    group: "Governance & Leadership",
  },
  {
    title: "ISO/IEC 42001 AI Governance & Responsible AI (Certified)",
    group: "Governance & Leadership",
  },
  {
    title: "Mobile & Product Architecture (Android, iOS)",
    group: "Engineering & Ops",
  },
  {
    title: "Technical Leadership, Client Engagement & AI Consulting",
    group: "Governance & Leadership",
  },
];

export const techStackCategories: TechStackCategory[] = [
  {
    category: "Core AI Stack",
    subtitle: "LLM frameworks, model providers, and serving APIs",
    items: [
      "Python",
      "LangChain",
      "LangGraph",
      "LlamaIndex",
      "OpenAI API",
      "Azure OpenAI",
      "Gemini",
      "LLaMA",
      "Anthropic Claude",
      "HuggingFace",
      "FastAPI",
    ],
  },
  {
    category: "Vector & Search",
    subtitle: "High-precision retrieval, indexing, and knowledge stores",
    items: [
      "FAISS",
      "ChromaDB",
      "Pinecone",
      "Milvus",
      "Redis Vector",
      "Semantic & Hybrid Search",
      "Reranking",
      "Semantic Caching",
      "Knowledge Graphs",
    ],
  },
  {
    category: "LLMOps & Evaluation",
    subtitle: "Observability, automated evals, and model infrastructure",
    items: [
      "LangSmith",
      "RAGAS",
      "DeepEval",
      "Prompt Versioning",
      "Hallucination Control",
      "AI Telemetry",
      "vLLM",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "Git",
    ],
  },
  {
    category: "Governance & Security",
    subtitle: "Enterprise compliance, privacy, and responsible AI controls",
    items: [
      "ISO/IEC 27001:2022 (ISMS Lead)",
      "ISO/IEC 42001:2023 (AI-MS Certified)",
      "Responsible AI",
      "GDPR",
      "HIPAA",
      "GRC",
      "Risk Management",
    ],
  },
];

export const experienceData = {
  role: "Lead AI Engineer",
  company: "AIVOT AI Pvt. Ltd.",
  location: "Mumbai",
  period: "Jan 2022 – Present",
  pillars: [
    {
      id: "leadership",
      title: "Team Leadership & Client Engagement",
      shortTitle: "Leadership & Clients",
      summary:
        "Leading a 10-member AI engineering team across 5–6 concurrent enterprise programs and serving as primary technical partner for 8+ enterprise accounts.",
      bullets: [
        "Manage a 10-member AI engineering team across 5–6 concurrent enterprise projects, owning architecture decisions, sprint cadence, code quality, and production releases.",
        "Serve as primary technical partner for enterprise clients—running requirement workshops, demos, and phased delivery roadmaps.",
        "Delivered 12+ production AI systems across ESG, BFSI, healthcare, and legal compliance domains, supporting 8+ enterprise client accounts.",
      ],
    },
    {
      id: "genai-rag",
      title: "Generative AI & RAG Systems",
      shortTitle: "GenAI & RAG",
      summary:
        "Architecting enterprise retrieval pipelines, structured LLM applications, and automated LangSmith CI/CD release workflows.",
      bullets: [
        "Built enterprise RAG systems with context-aware chunking, hybrid retrieval, cross-encoder reranking, and semantic caching for large unstructured knowledge bases.",
        "Developed LLM applications for automated report generation, multi-turn copilots, and structured extraction with prompt versioning and regression coverage.",
        "Established LLMOps practices including CI/CD pipelines, model versioning, and automated evaluation via LangSmith—reducing deployment cycle time by ~40%.",
      ],
    },
    {
      id: "agentic-infra",
      title: "Agentic AI & Infrastructure",
      shortTitle: "Agents & Infra",
      summary:
        "Designing planner-executor LangGraph agents, MCP integrations, containerized vLLM inference, and telemetry layers.",
      bullets: [
        "Designed multi-agent workflows using LangGraph with planner-executor coordination, tool calling, memory management, and MCP-based integrations.",
        "Containerized GenAI services with Docker and Kubernetes, with inference serving via vLLM, supporting concurrent API usage at sub-second response times.",
        "Implemented observability layers with request tracing, token-level monitoring, and quality dashboards.",
      ],
    },
    {
      id: "nlp-eval",
      title: "NLP, Document Intelligence & Evaluation",
      shortTitle: "Doc AI & Evals",
      summary:
        "Shipping high-throughput OCR/NLP pipelines processing 1,000+ documents daily and automated RAGAS/DeepEval faithfulness suites.",
      bullets: [
        "Delivered NLP and OCR-based document processing pipelines reducing manual extraction effort by 70%+ across legal, compliance, and financial workflows (1,000+ docs/day at 95%+ accuracy).",
        "Built evaluation pipelines using RAGAS and DeepEval covering retrieval quality, answer faithfulness, and hallucination rates with synthetic test datasets.",
      ],
    },
    {
      id: "iso-lead",
      title: "ISO/IEC 27001 Organizational Implementation Lead",
      shortTitle: "ISO 27001 Lead",
      summary:
        "Sole organizational lead for end-to-end ISO/IEC 27001:2022 ISMS certification across Mumbai and Kolkata offices.",
      bullets: [
        "Sole lead for the company's ISO/IEC 27001:2022 ISMS certification across Mumbai and Kolkata operations.",
        "Completed end-to-end implementation: risk assessment, Annex A control mapping, documentation framework, baseline security policies, staff awareness, and external certification auditor liaison.",
      ],
    },
  ] satisfies ExperiencePillar[],
};

export const projectCategories: ProjectCategory[] = [
  "All",
  "GenAI & RAG",
  "Agents",
  "Mobile",
  "HealthTech",
];

export const projectsData: ProjectItem[] = [
  {
    id: "esg-brsr-platform",
    title: "Enterprise ESG & BRSR AI Platform",
    category: "GenAI & RAG",
    metricBadge: "80% Faster Reporting",
    problem:
      "Large-cap enterprises faced slow, manual regulatory reporting cycles extracting complex ESG indicators across dense disclosures.",
    solution:
      "Engineered an Azure OpenAI and LangChain RAG platform combining intelligent OCR, ChromaDB vector indexing, and automated BRSR report synthesis in Dockerized services.",
    impact:
      "Automated ESG indicator extraction and BRSR report generation, reducing regulatory reporting turnaround by 80% for large-cap Indian enterprises.",
    tech: ["Azure OpenAI", "RAG", "LangChain", "OCR", "ChromaDB", "Docker"],
  },
  {
    id: "distributed-doc-intelligence",
    title: "Distributed Document Intelligence System",
    category: "GenAI & RAG",
    metricBadge: "1,000+ Docs/Day • 95%+ Acc",
    problem:
      "High-volume legal, compliance, and financial workflows required extensive manual data extraction across heterogeneous document layouts.",
    solution:
      "Architected a distributed OCR and LlamaIndex retrieval pipeline with hybrid search, cross-encoder reranking, and Kubernetes scaling.",
    impact:
      "Processes 1,000+ compliance and financial documents daily at 95%+ accuracy, cutting manual effort by 70%.",
    tech: [
      "LLMs",
      "OCR",
      "LlamaIndex",
      "Hybrid Search",
      "Reranking",
      "Kubernetes",
    ],
  },
  {
    id: "multi-agent-copilot",
    title: "Multi-Agent AI Copilot (Planner-Executor Architecture)",
    category: "Agents",
    metricBadge: "Full Observability & Evals",
    problem:
      "Single-prompt assistants struggled with multi-step enterprise reasoning, external tool orchestration, and verifiable answer quality.",
    solution:
      "Built a LangGraph planner-executor system integrating tool calling, Model Context Protocol (MCP), contextual memory, hybrid RAG, LangSmith tracing, and RAGAS benchmarking.",
    impact:
      "Production multi-agent system with planner-executor coordination, contextual memory, hybrid retrieval, full observability, and automated benchmarking.",
    tech: ["LangGraph", "Tool Calling", "MCP", "RAG", "LangSmith", "RAGAS"],
  },
  {
    id: "iskcon-connect-india",
    title: "ISKCON Connect India (Community Mobile Platform)",
    category: "Mobile",
    metricBadge: "Nationwide Live App",
    problem:
      "Needed a unified, community-scale mobile platform supporting real-time communication, content feeds, and event coordination across India.",
    solution:
      "Led end-to-end mobile and backend product architecture across Android and iOS with real-time messaging, social feeds, push notifications, and REST APIs.",
    impact:
      "End-to-end architecture and delivery of a nationwide live community app featuring WhatsApp-style messaging, social feeds, and event networking.",
    tech: [
      "Android",
      "iOS",
      "Real-Time Messaging",
      "Social Feed",
      "Push Notifications",
      "REST APIs",
    ],
  },
  {
    id: "ai-health-vision-rppg",
    title: "AI Health & Vision Analytics (rPPG)",
    category: "HealthTech",
    metricBadge: "40+ Physiological Metrics",
    problem:
      "Clinical and wellness pilots needed scalable physiological screening without requiring patients to purchase or wear dedicated hardware sensors.",
    solution:
      "Developed a contactless computer vision and remote photoplethysmography (rPPG) signal processing pipeline exposed via high-performance FastAPI endpoints.",
    impact:
      "Contactless health monitoring extracting 40+ physiological parameters from facial video—deployed in healthcare pilots without wearable hardware.",
    tech: [
      "Computer Vision",
      "Signal Processing",
      "rPPG",
      "Python",
      "FastAPI",
    ],
  },
];

export const certificationsData: CertificationItem[] = [
  {
    title: "ISO/IEC 27001:2022",
    subtitle: "Information Security Management System (ISMS)",
    issuer: "Implementation Lead",
    highlight: true,
  },
  {
    title: "ISO/IEC 42001:2023",
    subtitle: "Artificial Intelligence Management System (AI-MS)",
    issuer: "Certified",
    highlight: true,
  },
  {
    title: "Professional Certification in Forward Deployed Engineering",
    highlight: false,
  },
  {
    title: "Career Essentials in Generative AI",
    issuer: "Microsoft & LinkedIn",
    highlight: false,
  },
  {
    title: "LLaMA for Developers",
    highlight: false,
  },
  {
    title: "Technical Product Management",
    highlight: false,
  },
  {
    title: "GDPR & HIPAA Compliance",
    highlight: false,
  },
  {
    title: "Project Management Foundations",
    issuer: "Microsoft & LinkedIn",
    highlight: false,
  },
];

export const educationData = {
  degree: "Bachelor of Technology (B.Tech)",
  institution: "Motilal Nehru National Institute of Technology (MNNIT), Allahabad",
  designation: "Institute of National Importance",
  period: "2016 – 2020",
};

