import {
	JsIcon,
	TsIcon,
	ReactIcon,
	NextJsIcon,
	ThreeJsIcon,
	TailwindIcon,
	NodeIcon,
	ExpressIcon,
	FastApiIcon,
	MongoIcon,
	PostgresIcon,
	PrismaIcon,
	RedisIcon,
	RestApiIcon,
	OnnxIcon,
	LlmIcon,
	YjsIcon,
	PythonIcon,
	CppIcon,
	DsaIcon,
	OopIcon,
	QtIcon,
	CmakeIcon,
	GitIcon,
	DockerIcon,
	SocketIoIcon,
	VercelIcon,
	HtmlIcon,
} from "../assets/Icons";

export type SkillItem = {
	name: string;
	tag: string;
	icon?: any;
	mono?: boolean;
	link: string;
};

export const LanguagesStack: SkillItem[] = [
	{ name: "C++", tag: "C++17 Systems & OOP", icon: CppIcon, link: "https://isocpp.org/" },
	{ name: "Python", tag: "FastAPI, AI & RAG", icon: PythonIcon, link: "https://www.python.org/" },
	{ name: "TypeScript", tag: "Type-Safe Full-Stack", icon: TsIcon, link: "https://www.typescriptlang.org/" },
	{ name: "JavaScript", tag: "ES6+ & WebGL", icon: JsIcon, link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
	{ name: "Data Structures & Algorithms", tag: "Problem Solving & Core CS", icon: DsaIcon, mono: true, link: "https://leetcode.com/u/puneeth_2004_/" },
	{ name: "Object-Oriented Design", tag: "Architecture & Patterns", icon: OopIcon, mono: true, link: "https://en.wikipedia.org/wiki/Object-oriented_programming" },
];

export const BackendStack: SkillItem[] = [
	{ name: "FastAPI", tag: "Async APIs & RBAC", icon: FastApiIcon, link: "https://fastapi.tiangolo.com/" },
	{ name: "Node.js", tag: "Event-Driven Runtime", icon: NodeIcon, link: "https://nodejs.org/" },
	{ name: "Express.js", tag: "REST APIs & Workers", icon: ExpressIcon, mono: true, link: "https://expressjs.com/" },
	{ name: "WebSockets & Socket.IO", tag: "Real-Time Presence", icon: SocketIoIcon, link: "https://socket.io/" },
	{ name: "Yjs CRDTs", tag: "Conflict-Free Shared State", icon: YjsIcon, link: "https://docs.yjs.dev/" },
	{ name: "BullMQ & Redis", tag: "Background Job Queues", icon: RedisIcon, link: "https://bullmq.io/" },
	{ name: "REST & Firebase Auth", tag: "JWT, RBAC & Multi-Role", icon: RestApiIcon, link: "https://firebase.google.com/docs/auth" },
];

export const DatabaseAIStack: SkillItem[] = [
	{ name: "PostgreSQL & pgvector", tag: "Relational & Vector SQL", icon: PostgresIcon, link: "https://www.postgresql.org/" },
	{ name: "MongoDB", tag: "Indexing & Query Tuning", icon: MongoIcon, link: "https://www.mongodb.com/" },
	{ name: "Prisma ORM", tag: "Type-Safe Schema & DB", icon: PrismaIcon, link: "https://www.prisma.io/" },
	{ name: "RAG & Vector Search", tag: "Cited PDF Retrieval", icon: RestApiIcon, link: "https://en.wikipedia.org/wiki/Retrieval-augmented_generation" },
	{ name: "ONNX Runtime", tag: "Local MiniLM Inference", icon: OnnxIcon, link: "https://onnxruntime.ai/" },
	{ name: "LLM & Agentic Tooling", tag: "Diff Chunking & SSE", icon: LlmIcon, mono: true, link: "https://en.wikipedia.org/wiki/Large_language_model" },
];

export const FrontendToolsStack: SkillItem[] = [
	{ name: "React & React Native", tag: "Hooks, State & Mobile", icon: ReactIcon, link: "https://react.dev/" },
	{ name: "Next.js", tag: "SSR & App Router", icon: NextJsIcon, mono: true, link: "https://nextjs.org/" },
	{ name: "Three.js & 3D Web", tag: "PBR, Physics & GLB/glTF", icon: ThreeJsIcon, mono: true, link: "https://threejs.org/" },
	{ name: "HTML5 & Tailwind CSS", tag: "Semantic UI & Layouts", icon: TailwindIcon, link: "https://tailwindcss.com/" },
	{ name: "Qt 6 & Qt Quick / SDL2", tag: "Linux Native UI & Input", icon: QtIcon, link: "https://www.qt.io/" },
	{ name: "Docker", tag: "Containerized Deployments", icon: DockerIcon, link: "https://www.docker.com/" },
	{ name: "CMake Toolchains", tag: "C++17 Cross-Platform Build", icon: CmakeIcon, link: "https://cmake.org/" },
	{ name: "Git & GitHub Apps", tag: "Webhooks & CI Workflows", icon: GitIcon, link: "https://github.com/" },
	{ name: "Render, Vercel & Firebase", tag: "Cloud Deployment", icon: VercelIcon, mono: true, link: "https://render.com/" },
];

export const MarqueeStack: SkillItem[] = [
	{ name: "FastAPI", tag: "Async Backend", icon: FastApiIcon, link: "https://fastapi.tiangolo.com/" },
	{ name: "Three.js", tag: "WebGL / PBR", icon: ThreeJsIcon, mono: true, link: "https://threejs.org/" },
	{ name: "PostgreSQL + pgvector", tag: "Vector Search", icon: PostgresIcon, link: "https://www.postgresql.org/" },
	{ name: "ONNX Runtime", tag: "Local Embeddings", icon: OnnxIcon, link: "https://onnxruntime.ai/" },
	{ name: "Yjs CRDTs", tag: "Real-Time Sync", icon: YjsIcon, link: "https://docs.yjs.dev/" },
	{ name: "Node.js & BullMQ", tag: "Distributed Workers", icon: NodeIcon, link: "https://nodejs.org/" },
	{ name: "Redis", tag: "Queues & Pub/Sub", icon: RedisIcon, link: "https://redis.io/" },
	{ name: "C++17 & Qt 6", tag: "Native Tooling", icon: QtIcon, link: "https://www.qt.io/" },
	{ name: "TypeScript", tag: "Full-Stack", icon: TsIcon, link: "https://www.typescriptlang.org/" },
	{ name: "Docker", tag: "Containers", icon: DockerIcon, link: "https://www.docker.com/" },
	{ name: "MongoDB", tag: "Indexing & CRM", icon: MongoIcon, link: "https://www.mongodb.com/" },
	{ name: "React", tag: "Interactive UI", icon: ReactIcon, link: "https://react.dev/" },
	{ name: "HTML5", tag: "Web Platform", icon: HtmlIcon, link: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
];
