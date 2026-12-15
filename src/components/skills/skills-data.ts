export type SkillCategory =
  | "Backend"
  | "Infrastructure"
  | "Database"
  | "Frontend & AI";

export type Skill = {
  name: string;
  short: string;
  category: SkillCategory;
  color: string;
  description: string;
  experience: string;
  projects: string[];
};

export const skills: Skill[] = [
  {
    name: "Java",
    short: "JAVA",
    category: "Backend",
    color: "#f97316",
    description: "Object-oriented software engineering.",
    experience:
      "Core Java, OOP, collections, JDBC and backend application development.",
    projects: ["CloudCart", "TechnoScript Internship"],
  },
  {
    name: "Spring Boot",
    short: "SPRING",
    category: "Backend",
    color: "#84cc16",
    description: "Modern Java backend development.",
    experience:
      "REST APIs, Spring Data JPA, dependency injection and backend services.",
    projects: ["CloudCart"],
  },
  {
    name: "Node.js",
    short: "NODE",
    category: "Backend",
    color: "#22c55e",
    description: "JavaScript server-side development.",
    experience:
      "REST APIs, authentication, database integration and Express applications.",
    projects: ["DBVerse", "Donorly"],
  },
  {
    name: "AWS",
    short: "AWS",
    category: "Infrastructure",
    color: "#f59e0b",
    description: "Cloud computing and infrastructure.",
    experience: "Exploring EC2, S3, IAM, RDS, VPC and cloud deployment.",
    projects: ["Cloud Engineering"],
  },
  {
    name: "Docker",
    short: "DOCKER",
    category: "Infrastructure",
    color: "#38bdf8",
    description: "Containerized application environments.",
    experience:
      "Docker containers, Compose configurations and isolated database environments.",
    projects: ["DBVerse", "CloudCart"],
  },
  {
    name: "Apache Kafka",
    short: "KAFKA",
    category: "Infrastructure",
    color: "#cbd5e1",
    description: "Event-driven system architecture.",
    experience:
      "Event producers, consumers, topics and asynchronous order processing.",
    projects: ["CloudCart"],
  },
  {
    name: "Redis",
    short: "REDIS",
    category: "Infrastructure",
    color: "#ef4444",
    description: "In-memory caching.",
    experience:
      "Caching frequently accessed application data and exploring backend performance.",
    projects: ["CloudCart"],
  },
  {
    name: "PostgreSQL",
    short: "PGSQL",
    category: "Database",
    color: "#60a5fa",
    description: "Relational database engineering.",
    experience:
      "SQL, transactions, database isolation, activity tracking and recovery workflows.",
    projects: ["DBVerse", "CloudCart"],
  },
  {
    name: "MongoDB",
    short: "MONGO",
    category: "Database",
    color: "#4ade80",
    description: "Document-oriented databases.",
    experience:
      "Schema design, CRUD operations and full-stack database integration.",
    projects: ["Donorly"],
  },
  {
    name: "MySQL",
    short: "MYSQL",
    category: "Database",
    color: "#0ea5e9",
    description: "Structured relational data management.",
    experience:
      "SQL queries, joins, normalization and relational schema design.",
    projects: ["Library Management System"],
  },
  {
    name: "React",
    short: "REACT",
    category: "Frontend & AI",
    color: "#22d3ee",
    description: "Interactive component-based interfaces.",
    experience:
      "React applications, reusable components, state management and API integration.",
    projects: ["Donorly", "DBVerse", "Portfolio"],
  },
  {
    name: "TypeScript",
    short: "TS",
    category: "Frontend & AI",
    color: "#3b82f6",
    description: "Type-safe application development.",
    experience:
      "Typed React components, structured application data and Next.js development.",
    projects: ["Portfolio"],
  },
  {
    name: "Python",
    short: "PYTHON",
    category: "Frontend & AI",
    color: "#eab308",
    description: "AI and application development.",
    experience:
      "Model integration, image-processing pipelines and backend development.",
    projects: ["Retinal AI"],
  },
  {
    name: "FastAPI",
    short: "FASTAPI",
    category: "Frontend & AI",
    color: "#2dd4bf",
    description: "Python API development.",
    experience:
      "Connecting machine-learning inference pipelines with frontend applications.",
    projects: ["Retinal AI"],
  },
];

export const categories = [
  "All",
  "Backend",
  "Infrastructure",
  "Database",
  "Frontend & AI",
] as const;
