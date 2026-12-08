import {
  HtmlIcon,
  CssIcon,
  JsIcon,
  ReactIcon,
  NextJsIcon,
  ThreeJsIcon,
  TailwindIcon,
  NodeIcon,
  TsIcon,
  MongoIcon,
  SocketIoIcon,
  RestApiIcon,
  PythonIcon,
  CppIcon,
  FastApiIcon,
  PostgresIcon,
  PrismaIcon,
  RedisIcon,
  OnnxIcon,
  YjsIcon,
  QtIcon,
  CmakeIcon,
  DockerIcon,
  GitIcon,
  VercelIcon,
} from "../assets/Icons";
import type { ImageMetadata } from "astro";

export type TechType = { title: string; description: string; icon?: any };

export type ProjectType = {
  Name: string;
  slug?: string;
  ShortDesc: string;
  Desc: string;
  Images?: string[];
  Shot?: ImageMetadata;
  Mockup?: ImageMetadata;
  Theme: string;
  Status: string;
  Link: string;
  Source: string;
  Tech: TechType[];
  Responsibilities: string[];
  features: { title: string; description: string }[];
  hideProject?: boolean;
  versions: { title: string; version: string }[];
  Demo?: { email: string; password: string };
  Logo?: ImageMetadata;
  LogoSize?: number;
};

const Tech = {
  Html: { title: "HTML5", description: "Modern semantic markup language for web structure", icon: HtmlIcon },
  Css: { title: "CSS3", description: "Styling and responsive layout design", icon: CssIcon },
  Js: { title: "JavaScript", description: "Client-side and full-stack scripting", icon: JsIcon },
  TypeScript: { title: "TypeScript", description: "Typed superset of JavaScript", icon: TsIcon },
  React: { title: "React", description: "Declarative UI component library", icon: ReactIcon },
  NextJS: { title: "Next.js", description: "Full-stack React framework with App Router & SSR", icon: NextJsIcon },
  ThreeJS: { title: "Three.js", description: "3D rendering, scene management, and WebGL", icon: ThreeJsIcon },
  Tailwind: { title: "Tailwind CSS", description: "Utility-first styling and responsive design tokens", icon: TailwindIcon },
  Node: { title: "Node.js", description: "Scalable backend JavaScript runtime", icon: NodeIcon },
  Express: { title: "Express.js", description: "Fast, unopinionated Node.js web framework", icon: NodeIcon },
  FastAPI: { title: "FastAPI", description: "High-performance Python async API framework", icon: FastApiIcon },
  Cpp: { title: "C++", description: "High-performance systems programming language", icon: CppIcon },
  Python: { title: "Python", description: "General-purpose language for AI and backend", icon: PythonIcon },
  RESTAPI: { title: "REST APIs", description: "HTTP API architecture and endpoints", icon: RestApiIcon },
  SocketIO: { title: "Socket.IO", description: "Real-time bidirectional event communication", icon: SocketIoIcon },
  WebSockets: { title: "WebSockets", description: "Persistent low-latency full-duplex communication", icon: SocketIoIcon },
  Yjs: { title: "Yjs CRDTs", description: "Conflict-free replicated data types for real-time collaboration", icon: YjsIcon },
  MongoDB: { title: "MongoDB", description: "Document-oriented NoSQL database", icon: MongoIcon },
  PostgreSQL: { title: "PostgreSQL", description: "Advanced open-source relational database", icon: PostgresIcon },
  PgVector: { title: "pgvector", description: "Vector similarity search extension for PostgreSQL", icon: PostgresIcon },
  ONNX: { title: "ONNX Runtime", description: "High-performance local AI model inference engine", icon: OnnxIcon },
  BullMQ: { title: "BullMQ", description: "Redis-backed distributed message queue and background workers", icon: RedisIcon },
  Redis: { title: "Redis", description: "In-memory caching and message broker", icon: RedisIcon },
  Prisma: { title: "Prisma ORM", description: "Next-generation TypeScript ORM", icon: PrismaIcon },
  TanStackQuery: { title: "TanStack Query", description: "Asynchronous state management and caching", icon: ReactIcon },
  Qt: { title: "Qt 6 / Qt Quick", description: "Cross-platform application and declarative QML framework", icon: QtIcon },
  SDL2: { title: "SDL2", description: "Hardware-accelerated audio, input, and graphics library", icon: CppIcon },
  CMake: { title: "CMake", description: "Cross-platform build automation system", icon: CmakeIcon },
  Docker: { title: "Docker", description: "Containerized deployment and workflows", icon: DockerIcon },
  Git: { title: "Git & GitHub", description: "Version control and GitHub App integrations", icon: GitIcon },
  Vercel: { title: "Vercel", description: "Edge deployment and production hosting", icon: VercelIcon },
};

export const ProjectsList: ProjectType[] = [
  {
    Name: "OBJEKTA / Collaborative 3D Design Studio",
    slug: "objekta-3d-design-studio",
    ShortDesc: "Browser-based collaborative 3D design platform with Three.js, Yjs CRDTs, and real-time WebSockets synchronization.",
    Desc:
      "Built a browser-based collaborative 3D design platform with Three.js featuring scene editing, PBR materials, lighting, physics, and GLB/glTF import-export. Implemented multi-user real-time collaboration using Yjs CRDTs and WebSockets with live presence, synchronized object state, selection highlights, and object locking. Developed backend APIs and MongoDB persistence for authentication, projects, scenes, version history, uploads, AI-assisted analysis, and marketplace workflows.",
    Images: ["/showcase/objekta.jpg"],
    Theme: "#0f3a3f",
    Status: "Live Demo",
    Link: "https://objekta-9.onrender.com/",
    Source: "",
    Tech: [Tech.React, Tech.ThreeJS, Tech.Node, Tech.MongoDB, Tech.Yjs, Tech.SocketIO, Tech.RESTAPI],
    Responsibilities: [
      "Built a browser-based collaborative 3D design platform with Three.js featuring scene editing, PBR materials, lighting, physics, and GLB/glTF import-export.",
      "Implemented multi-user real-time collaboration using Yjs CRDTs and WebSockets with live presence, synchronized object state, selection highlights, and object locking.",
      "Developed backend APIs and MongoDB persistence for authentication, projects, scenes, version history, uploads, AI-assisted analysis, and marketplace workflows.",
    ],
    features: [
      {
        title: "Browser-Based 3D Canvas",
        description: "Three.js powered 3D design environment featuring scene editing, PBR materials, lighting, physics, and GLB/glTF import-export.",
      },
      {
        title: "Real-Time Multi-User Collaboration",
        description: "Synchronized object state, live user presence, real-time selection highlights, and object locking powered by Yjs CRDTs and WebSockets.",
      },
      {
        title: "Scalable Backend APIs & Persistence",
        description: "Engineered Node.js backend APIs and MongoDB persistence for user authentication, scenes, version history, and uploads.",
      },
      {
        title: "AI Analysis & Marketplace",
        description: "Integrated AI-assisted 3D scene analysis workflows and marketplace capabilities for collaborative asset sharing.",
      },
    ],
    hideProject: false,
    versions: [{ title: "OBJEKTA", version: "Production" }],
  },
  {
    Name: "Automobili Lamborghini Aventador SVJ / 3D Configurator",
    slug: "lamborghini-configurator",
    ShortDesc: "Cinematic 3D spatial web experience and Ad Personam configurator built with Next.js 16, Three.js, React Three Fiber, and Zustand.",
    Desc:
      "Built a high-precision 3D spatial web showcase and Ad Personam configurator dedicated to the Lamborghini Aventador SVJ using Next.js 16, React 19, Three.js, React Three Fiber, and postprocessing shaders. Features interactive camera chapters, custom carbon fiber and metallic paint finishes, spatial sound cues, and smooth Lenis scroll-driven transitions deployed on Vercel.",
    Images: ["/showcase/lamborghini-svj.jpg"],
    Theme: "#3b0d11",
    Status: "Live Demo",
    Link: "https://lamborghini-svj.vercel.app",
    Source: "https://github.com/puneethyerninti/lamborghini-configurator",
    Tech: [Tech.NextJS, Tech.React, Tech.ThreeJS, Tech.TypeScript, Tech.Tailwind, Tech.Vercel],
    Responsibilities: [
      "Engineered interactive Three.js & React Three Fiber 3D scene lighting, studio reflections, carbon-weave materials, and postprocessing bloom.",
      "Implemented Zustand state orchestration for Ad Personam exterior trim customization, camera presets (Lens, Vision, Models), and interactive audio controls.",
      "Optimized asset loading, scroll-linked chapter choreography with Lenis and Framer Motion, and responsive viewport performance on Vercel.",
    ],
    features: [
      {
        title: "Ad Personam 3D Configurator",
        description: "Real-time metallic clearcoat shaders, forged carbon panels, aero splitters, and wheel finishes rendered at 60fps in WebGL.",
      },
      {
        title: "Spatial Camera Chapters",
        description: "Scroll-synchronized camera rigs and curated lens angles highlighting identity, aerodynamics, and cockpit architecture.",
      },
      {
        title: "React Three Fiber & Postprocessing",
        description: "Modular R3F scene graph with studio environment HDR reflections and selective bloom compositing.",
      },
      {
        title: "Zustand State & Spatial Sound",
        description: "Zero-overhead configurator store driving model specs, sound toggles, and instant camera transitions.",
      },
    ],
    hideProject: false,
    versions: [{ title: "Lamborghini SVJ", version: "Live" }],
  },
  {
    Name: "APEX / Client Super-App & Financial Services Platform",
    slug: "apex-super-app",
    ShortDesc: "Multi-domain client super-app combining digital commerce, AMFI mutual funds, credit cards, loans, insurance, PAN services, and Capacitor Android packaging.",
    Desc:
      "Engineered and delivered the APEX client product, a multi-vertical web and mobile platform built with Next.js 16, React 19, TypeScript, TanStack Query, Firebase, Socket.IO, and Capacitor Android. Integrates an e-commerce store, financial advisory services (Mutual Funds, Fixed Deposits, Demat, Credit Cards, Loans, Insurance, PAN services), utility billing, realty, academy, matrimony, and cab/travel booking flows.",
    Images: [
      "/showcase/apex-store.jpg",
      "/showcase/apex-trading.jpg",
      "/showcase/apex-finance.jpg",
    ],
    Theme: "#24134d",
    Status: "Live Demo",
    Link: "https://www.apextc.shop",
    Source: "https://github.com/puneethyerninti/APEX",
    Tech: [Tech.NextJS, Tech.React, Tech.TypeScript, Tech.TanStackQuery, Tech.SocketIO, Tech.RESTAPI],
    Responsibilities: [
      "Architected and delivered the client-facing APEX Super-App spanning commerce (APEX Store), APEX Trading Company financial hub, and service portals.",
      "Integrated credit card comparison sliders, AMFI-registered mutual fund modules (SIP / Lump Sum), Demat & loan workflows, insurance verticals, and PAN service pipelines.",
      "Configured PWA offline support, Capacitor Android packaging, geolocation/QR utilities, and Form/Zod validation across all multi-step customer flows.",
    ],
    features: [
      {
        title: "APEX Trading & Wealth Hub",
        description: "Unified investment storefront covering Mutual Funds, FDs, NPS, NFOs, Demat onboarding, Loans, Insurance, and PAN services.",
      },
      {
        title: "APEX Digital Storefront",
        description: "Mobile-first commerce marketplace featuring category browsing, smart voice/camera search bar, cart & seller onboarding flows.",
      },
      {
        title: "Multi-Vertical Super-App Shell",
        description: "Modular navigation bridging Financial Services, Store, Cab Booking, Realty, Academy, Matrimony, Jobs, and Utility Payments.",
      },
      {
        title: "PWA & Capacitor Android Build",
        description: "Packaged with @capacitor/android, push notifications, geolocation, QR scanner, and real-time Socket.IO alerts.",
      },
    ],
    hideProject: false,
    versions: [{ title: "APEX Client Production", version: "Live" }],
  },
  {
    Name: "DocuChat / AI Document Research Platform",
    slug: "docuchat-ai-document-research",
    ShortDesc: "Full-stack Retrieval-Augmented Generation (RAG) platform using FastAPI, pgvector, and local ONNX embeddings.",
    Desc:
      "Engineered a full-stack Retrieval-Augmented Generation (RAG) platform using FastAPI and React for querying, summarizing, and comparing private PDFs with cited evidence. Built a privacy-first document ingestion pipeline by running local ONNX-based MiniLM embedding models with onnxruntime and storing vectors in PostgreSQL using pgvector. Implemented a robust, resumable Server-Sent Events (SSE) streaming architecture with automatic reconnection, event cursors, and state recovery for real-time AI responses.",
    Images: ["/showcase/docuchat.jpg"],
    Theme: "#1d3557",
    Status: "Open Source",
    Link: "",
    Source: "https://github.com/puneethyerninti/docuchat",
    Tech: [Tech.FastAPI, Tech.React, Tech.PostgreSQL, Tech.PgVector, Tech.ONNX, Tech.Python, Tech.RESTAPI],
    Responsibilities: [
      "Engineered a full-stack Retrieval-Augmented Generation (RAG) platform using FastAPI and React for querying, summarizing, and comparing private PDFs with cited evidence.",
      "Built a privacy-first document ingestion pipeline by running local ONNX-based MiniLM embedding models with onnxruntime and storing vectors in PostgreSQL using pgvector.",
      "Implemented a robust, resumable Server-Sent Events (SSE) streaming architecture with automatic reconnection, event cursors, and state recovery for real-time AI responses.",
    ],
    features: [
      {
        title: "Full-Stack RAG Architecture",
        description: "FastAPI and React platform engineered to query, summarize, and cross-compare private PDF documents with verified cited evidence.",
      },
      {
        title: "Privacy-First Local Embedding Pipeline",
        description: "Runs local ONNX-based MiniLM embedding models via onnxruntime and indexes vector embeddings directly into PostgreSQL using pgvector.",
      },
      {
        title: "Resumable SSE Streaming",
        description: "Engineered robust Server-Sent Events streaming with automatic reconnection, event cursors, and state recovery for zero-loss AI streaming.",
      },
      {
        title: "Cited Source Evidence",
        description: "Returns precise document citations and context snippets alongside LLM answers for auditability and verification.",
      },
    ],
    hideProject: false,
    versions: [{ title: "DocuChat", version: "v1.0" }],
  },
  {
    Name: "AI-Powered Pull Request Review System",
    slug: "ai-powered-pull-request-review-system",
    ShortDesc: "AI code review platform using Express.js, BullMQ, Redis, PostgreSQL, and React with asynchronous worker processing.",
    Desc:
      "Built an AI-powered pull request review platform using Express.js, BullMQ, Redis, Prisma, and PostgreSQL with asynchronous worker-based processing. Integrated GitHub App workflows for webhook handling, duplicate delivery protection, pull request diff retrieval, automated summaries, and inline code review comments. Developed an LLM review pipeline with diff chunking and risk scoring, plus a real-time React dashboard using Socket.IO and TanStack Query for job monitoring and AI usage tracking.",
    Theme: "#26345f",
    Status: "Open Source",
    Link: "",
    Source: "https://github.com/puneethyerninti/devpilot",
    Tech: [Tech.TypeScript, Tech.Node, Tech.Express, Tech.BullMQ, Tech.Redis, Tech.PostgreSQL, Tech.Prisma, Tech.React, Tech.SocketIO, Tech.TanStackQuery],
    Responsibilities: [
      "Built an AI-powered pull request review platform using Express.js, BullMQ, Redis, Prisma, and PostgreSQL with asynchronous worker-based processing.",
      "Integrated GitHub App workflows for webhook handling, duplicate delivery protection, pull request diff retrieval, automated summaries, and inline code review comments.",
      "Developed an LLM review pipeline with diff chunking and risk scoring, plus a real-time React dashboard using Socket.IO and TanStack Query for job monitoring and AI usage tracking.",
    ],
    features: [
      {
        title: "Asynchronous Worker Queue",
        description: "Distributed BullMQ and Redis worker architecture that processes intensive PR review tasks reliably outside the HTTP request path.",
      },
      {
        title: "GitHub App Webhook Architecture",
        description: "End-to-end GitHub App with duplicate delivery protection, diff retrieval, automated pull request summaries, and inline comments.",
      },
      {
        title: "Semantic Diff Chunking & Risk Scoring",
        description: "Structured LLM pipeline that chunks large pull requests and evaluates code risk scores for targeted reviewer feedback.",
      },
      {
        title: "Real-Time Monitoring Dashboard",
        description: "Socket.IO and TanStack Query enabled React dashboard providing real-time job monitoring, review history, and AI token metrics.",
      },
    ],
    hideProject: false,
    versions: [{ title: "DevPilot PR Reviewer", version: "v1.0" }],
  },
  {
    Name: "AstraNova / Linux Game Launcher",
    slug: "astranova-linux-game-launcher",
    ShortDesc: "Experimental Linux game launcher built in C++, Qt 6, Qt Quick, SDL2, and CMake.",
    Desc:
      "Developed an experimental Linux game launcher using C++, Qt Quick, and SDL2 with a CMake-based C++17 build system. Implemented launcher application structure, QML resource integration, SDL2 input handling, and local development workflows for WSL/Ubuntu environments. Added developer setup, build, execution, packaging, and CI scaffolding to support reproducible Linux development and release workflows.",
    Theme: "#3b1e54",
    Status: "Open Source",
    Link: "",
    Source: "https://github.com/puneethyerninti/AstraNova",
    Tech: [Tech.Cpp, Tech.Qt, Tech.SDL2, Tech.CMake, Tech.Git],
    Responsibilities: [
      "Developed an experimental Linux game launcher using C++, Qt Quick, and SDL2 with a CMake-based C++17 build system.",
      "Implemented launcher application structure, QML resource integration, SDL2 input handling, and local development workflows for WSL/Ubuntu environments.",
      "Added developer setup, build, execution, packaging, and CI scaffolding to support reproducible Linux development and release workflows.",
    ],
    features: [
      {
        title: "C++17 & CMake Architecture",
        description: "Engineered clean, modular native code with CMake build system for reproducible compilation across Linux environments.",
      },
      {
        title: "Qt Quick & QML Interface",
        description: "Fluid, hardware-accelerated user experience with custom QML resource integration connected to native C++ backends.",
      },
      {
        title: "SDL2 Controller & Input Handling",
        description: "Integrated SDL2 to handle multi-controller input, low-latency device detection, and game execution events.",
      },
      {
        title: "Linux & WSL Toolchains",
        description: "Structured development, local packaging, execution scripts, and CI scaffolding for Ubuntu/WSL environments.",
      },
    ],
    hideProject: false,
    versions: [{ title: "AstraNova", version: "v0.1" }],
  },
];
