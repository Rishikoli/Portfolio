export type ExpeditionId = "nexus" | "interview" | "dementia";
export type DisciplineKey = "all" | "ai-ml" | "full-stack" | "cloud-devops" | "core-cs";

export interface ArchitectureStage {
  id: string;
  label: string;
  shortName: string;
  role: string;
  detail: string;
  decisionNote: string;
  accent: "cobalt" | "rust" | "brass" | "seagreen";
}

export interface ExpeditionProject {
  id: ExpeditionId;
  code: string;
  year: string;
  status: "PROTOTYPE" | "WORKING" | "CONCEPT";
  statusNote: string;
  discipline: Exclude<DisciplineKey, "all">;
  title: string;
  subtitle: string;
  description: string;
  problemStatement: string;
  architectureSummary: string;
  engineeringChallenges: string[];
  tradeoffs: { decision: string; rationale: string }[];
  stack: string[];
  highlights: string[];
  stages: ArchitectureStage[];
  repoUrl: string;
  demoNote: string;
  codeSnippet: {
    filename: string;
    language: string;
    code: string;
  };
}

export const ASSETS = {
  textures: {
    matSeagreen: { src: "/assets/mat-seagreen.webp", width: 1280, height: 853 },
    trimWalnut: { src: "/assets/trim-walnut.webp", width: 1600, height: 533 },
    corkboard: { src: "/assets/corkboard-surface.webp", width: 1200, height: 800 },
    bathymetric: { src: "/assets/bathymetric-chart.webp", width: 1400, height: 933 },
    sketchbookPlate: { src: "/assets/sketchbook-map-plate.webp", width: 1280, height: 800 },
    ivoryCotton: { src: "/assets/paper-ivory-cotton.webp", width: 1024, height: 683 },
    warmParchment: { src: "/assets/paper-warm-parchment.webp", width: 1024, height: 683 },
    cobaltBlueprint: { src: "/assets/paper-cobalt-blueprint.webp", width: 1024, height: 683 },
    manilaKraft: { src: "/assets/paper-manila-kraft.webp", width: 1024, height: 683 },
    leafShadow: { src: "/assets/overlay-leaf-shadow.webp", width: 1400, height: 933 },
  },
  props: {
    oakFrame: { src: "/assets/prop-oak-frame.webp", width: 1400, height: 904 },
    compass: { src: "/assets/prop-brass-compass.webp", width: 541, height: 760 },
    compassDial: { src: "/assets/prop-brass-compass-dial.webp", width: 541, height: 760 },
    ruler: { src: "/assets/prop-steel-ruler.webp", width: 197, height: 1100 },
    pencil: { src: "/assets/prop-navy-pencil.webp", width: 81, height: 1100 },
    pushpin: { src: "/assets/prop-brass-pushpin.webp", width: 268, height: 480 },
    rustClip: { src: "/assets/prop-rust-paperclip.webp", width: 149, height: 560 },
    cobaltClip: { src: "/assets/prop-cobalt-paperclip.webp", width: 152, height: 560 },
    maskingTape: { src: "/assets/prop-masking-tape.webp", width: 900, height: 167 },
    ivoryTag: { src: "/assets/prop-ivory-tag.webp", width: 454, height: 800 },
  },
} as const;

export const PROFILE = {
  name: "Rishikesh Koli",
  initials: "RK",
  headlineRole: "SOFTWARE ENGINEER.",
  disciplineBar: "Full Stack Development | Cloud | DevOps | AI/ML",
  narrative: "Every great system begins with an unexplored idea.",
  cohort: "B.Tech CSBS '26 · Available Immediately",
  location: "India · Open to Relocation",
  coordinates: "INDIA // OPEN TO RELOCATION",
  availability: "Available Immediately for Full-Time SWE, Cloud & AI/ML Roles",
  summary:
    "2026 Computer Science graduate and MRSAC Technical Intern building event-driven AI orchestration, scalable FastAPI backends, React web systems, and OpenVINO inference workflows.",
  email: "1983rishikesh@gmail.com",
  github: "https://github.com/Rishikoli",
  linkedin: "https://www.linkedin.com/in/rishikesh-koli-828248257/",
  resumePath: "/Rishikesh_Koli_Resume.pdf",
};

export interface CompassQuadrant {
  id: Exclude<DisciplineKey, "all">;
  bearing: string;
  angleDeg: number;
  title: string;
  subtitle: string;
  summary: string;
  skills: { name: string; proof: string }[];
}

export const COMPASS_QUADRANTS: CompassQuadrant[] = [
  {
    id: "ai-ml",
    bearing: "N // 000°",
    angleDeg: 0,
    title: "AI & Machine Learning",
    subtitle: "LLM Orchestration, Quantization & Applied ML",
    summary:
      "End-to-end ML workflow engineering spanning OpenAI API integration, prompt pipelines, scikit-learn data prep, and OpenVINO INT8 execution optimization.",
    skills: [
      { name: "OpenVINO INT8 Quantization", proof: "NEXUS Ray · Intel Unnati" },
      { name: "OpenAI APIs & LLM Integration", proof: "NEXUS Ray · InterviewMaster · Dementia AI" },
      { name: "Prompt Engineering & Guardrails", proof: "InterviewMaster · Dementia AI" },
      { name: "scikit-learn, Pandas & NumPy", proof: "ML Pipeline & Feature Prep" },
      { name: "Deep Learning Fundamentals", proof: "B.Tech CSBS Coursework" },
    ],
  },
  {
    id: "full-stack",
    bearing: "E // 090°",
    angleDeg: 90,
    title: "Full Stack & APIs",
    subtitle: "Concurrent Backends & Interactive Web Apps",
    summary:
      "Low-latency service layers with FastAPI, Node.js, and React/Next.js built for real-time interactive sessions and structured validation.",
    skills: [
      { name: "FastAPI & Async REST APIs", proof: "InterviewMaster · Dementia AI" },
      { name: "React & Next.js", proof: "InterviewMaster · Portfolio System" },
      { name: "Python & JavaScript", proof: "Primary Engineering Languages" },
      { name: "Node.js", proof: "Full-Stack Runtime" },
      { name: "SQL & Database Management", proof: "Academic & Backend Workflows" },
    ],
  },
  {
    id: "cloud-devops",
    bearing: "S // 180°",
    angleDeg: 180,
    title: "Cloud, Messaging & DevOps",
    subtitle: "Distributed Workflows & Runtime Tooling",
    summary:
      "Decoupled microservice topologies using Apache Kafka, containerized workflows with Docker, AWS cloud fundamentals, Linux, and CI/CD delivery.",
    skills: [
      { name: "Apache Kafka", proof: "NEXUS Ray Event Bus" },
      { name: "Docker & Linux", proof: "Containerized Service Environments" },
      { name: "AWS Cloud Computing", proof: "MRSAC Internship · Coursework" },
      { name: "CI/CD & Git Workflows", proof: "Agile Production Delivery" },
      { name: "Microservices Architecture", proof: "NEXUS Ray" },
    ],
  },
  {
    id: "core-cs",
    bearing: "W // 270°",
    angleDeg: 270,
    title: "Core Computer Science",
    subtitle: "Systems Thinking & Engineering Foundations",
    summary:
      "Foundational computer science discipline grounded in algorithms, distributed systems, system design, and structured Agile engineering practices.",
    skills: [
      { name: "Data Structures & Algorithms", proof: "Core Problem Solving" },
      { name: "Distributed Systems & System Design", proof: "NEXUS Ray · Coursework" },
      { name: "Object-Oriented Programming (OOP)", proof: "Modular Python & TS Services" },
      { name: "Agile / Scrum & SDLC", proof: "MRSAC Internship" },
      { name: "Technical Documentation & Reporting", proof: "MRSAC Engineering Workflows" },
    ],
  },
];

export const EXPEDITIONS: ExpeditionProject[] = [
  {
    id: "nexus",
    code: "EXP-01",
    year: "2025",
    status: "PROTOTYPE",
    statusNote: "Verified Architecture & Repository Prototype",
    discipline: "cloud-devops",
    title: "NEXUS Ray",
    subtitle: "Event-Driven AI Agent Orchestration Framework",
    description:
      "Built an event-driven AI orchestration framework for distributed intelligent workflows with scalable Python microservices, OpenVINO INT8 optimization, and contextual OpenAI automation.",
    problemStatement:
      "Tightly coupled synchronous agent calls and unoptimized model execution create latency bottlenecks and fragile dependencies across multi-step AI workflows.",
    architectureSummary:
      "Decouples workflow stages over Apache Kafka event topics consumed by stateless Python inference microservices, pairing OpenVINO INT8 quantized execution with custom OpenAI prompt orchestration.",
    engineeringChallenges: [
      "Separating slow inference stages from lightweight request ingestion using asynchronous Kafka topics.",
      "Applying OpenVINO INT8 post-training quantization to reduce execution time for production deployments without breaking downstream outputs.",
      "Designing maintainable microservice boundaries across workflow automation and contextual LLM stages.",
    ],
    tradeoffs: [
      {
        decision: "Apache Kafka event bus over synchronous REST chaining",
        rationale: "Avoids head-of-line blocking between agent steps and keeps workers independently scalable.",
      },
      {
        decision: "OpenVINO INT8 quantization over raw FP32 model serving",
        rationale: "Trades calibrated low-precision weights for faster execution latency during deployment.",
      },
    ],
    stack: ["Python", "Apache Kafka", "OpenVINO INT8", "OpenAI APIs", "Microservices"],
    highlights: [
      "Event-driven orchestration across distributed Python microservices",
      "Inference latency optimization using OpenVINO INT8 quantization",
      "Contextual automation combining custom prompt engineering and OpenAI APIs",
    ],
    stages: [
      {
        id: "ingest",
        label: "Stage 01",
        shortName: "Ingest",
        role: "Task Producer",
        detail: "Validates incoming workflow jobs and emits structured task events.",
        decisionNote: "Schema validation at ingestion prevents malformed downstream retries.",
        accent: "cobalt",
      },
      {
        id: "broker",
        label: "Stage 02",
        shortName: "Kafka",
        role: "Apache Kafka",
        detail: "Asynchronous partitioned event backbone routing multi-step workflow states.",
        decisionNote: "Decouples producer bursts from compute-bound ML workers.",
        accent: "brass",
      },
      {
        id: "infer",
        label: "Stage 03",
        shortName: "INT8",
        role: "OpenVINO INT8 Worker",
        detail: "Executes quantized inference models inside isolated Python microservices.",
        decisionNote: "Reduces model execution time using INT8 quantized runtime paths.",
        accent: "rust",
      },
      {
        id: "reason",
        label: "Stage 04",
        shortName: "OpenAI",
        role: "OpenAI Orchestrator",
        detail: "Runs custom prompt engineering chains to synthesize contextual outputs.",
        decisionNote: "Prompt stages consume compact distilled signals from worker services.",
        accent: "seagreen",
      },
    ],
    repoUrl: "https://github.com/Rishikoli",
    demoNote: "Repository architecture & interactive system diagram (no public deployment URL claimed)",
    codeSnippet: {
      filename: "nexus_worker_flow.py",
      language: "python",
      code: `# Event-driven OpenVINO worker pattern
import openvino as ov

core = ov.Core()
compiled_model = core.compile_model(
    model="models/quantized_int8.xml",
    device_name="CPU",
)

def process_kafka_task(payload: dict) -> dict:
    features = extract_features(payload["context"])
    out = compiled_model([features])[0]
    return orchestrate_openai_response(
        context=payload["prompt_ctx"],
        signal=out.tolist(),
    )`,
    },
  },
  {
    id: "interview",
    code: "EXP-02",
    year: "2025",
    status: "PROTOTYPE",
    statusNote: "Verified Architecture & Application Build",
    discipline: "full-stack",
    title: "InterviewMaster",
    subtitle: "AI Interview Coaching Platform",
    description:
      "AI-powered interview coaching platform featuring real-time feedback loops, dynamic LLM question generation across domains, and concurrent FastAPI session backends.",
    problemStatement:
      "Static practice question banks cannot adapt difficulty to candidate answers, while naive blocking backends stall when multiple users run active interview sessions simultaneously.",
    architectureSummary:
      "Pairs a responsive React coaching frontend with non-blocking FastAPI async APIs driving multi-stage prompt pipelines that adapt questions dynamically and validate structured feedback.",
    engineeringChallenges: [
      "Building low-latency FastAPI endpoints capable of sustaining concurrent AI coaching sessions reliably.",
      "Designing prompt engineering pipelines that adapt smoothly across varied technical and behavioral domains.",
      "Validating model outputs before surfacing interview critiques to prevent formatting drift.",
    ],
    tradeoffs: [
      {
        decision: "FastAPI async endpoints over synchronous Flask workers",
        rationale: "Allows multiple I/O-bound LLM calls to overlap cleanly under concurrent user sessions.",
      },
      {
        decision: "Explicit output validation before UI rendering",
        rationale: "Protects coaching feedback cards from unpredictable free-form LLM formatting errors.",
      },
    ],
    stack: ["Python", "FastAPI", "React", "OpenAI APIs", "Prompt Pipelines"],
    highlights: [
      "Real-time coaching feedback loops with dynamic question generation",
      "Concurrent AI sessions powered by low-latency FastAPI backend APIs",
      "Full ML product lifecycle: design, integration, testing, and iterative evaluation",
    ],
    stages: [
      {
        id: "client",
        label: "Stage 01",
        shortName: "React",
        role: "React Coaching UI",
        detail: "Captures domain selection, candidate responses, and live session turns.",
        decisionNote: "Maintains responsive UI state across iterative evaluation loops.",
        accent: "cobalt",
      },
      {
        id: "api",
        label: "Stage 02",
        shortName: "FastAPI",
        role: "FastAPI Async Core",
        detail: "Routes concurrent user interview sessions asynchronously with typed schemas.",
        decisionNote: "Prevents concurrent external LLM calls from stalling shared worker threads.",
        accent: "seagreen",
      },
      {
        id: "prompt",
        label: "Stage 03",
        shortName: "Prompt",
        role: "Adaptive Prompt Pipeline",
        detail: "Synthesizes domain-aware follow-up questions and contextual feedback.",
        decisionNote: "Separates domain rubric rules from raw conversational transcript history.",
        accent: "rust",
      },
      {
        id: "validate",
        label: "Stage 04",
        shortName: "Guard",
        role: "Output Validator",
        detail: "Verifies generated feedback payloads for structural accuracy prior to response.",
        decisionNote: "Rejects malformed generations early to preserve coaching consistency.",
        accent: "brass",
      },
    ],
    repoUrl: "https://github.com/Rishikoli",
    demoNote: "Full-stack React + FastAPI source architecture (interactive walkthrough available here)",
    codeSnippet: {
      filename: "session_router.py",
      language: "python",
      code: `@app.post("/sessions/{session_id}/turn")
async def evaluate_interview_turn(session_id: str, turn: CandidateTurn):
    state = await session_store.load(session_id)
    prompt = compose_domain_prompt(
        domain=state.domain,
        history=state.turns,
        answer=turn.answer,
    )
    raw_feedback = await llm_client.generate_async(prompt)
    validated = validate_coaching_output(raw_feedback)
    return validated`,
    },
  },
  {
    id: "dementia",
    code: "EXP-03",
    year: "2024",
    status: "PROTOTYPE",
    statusNote: "Verified Human-Centered AI Prototype",
    discipline: "ai-ml",
    title: "AI Dementia Assistant",
    subtitle: "Cognitive Support & Caregiver Interaction System",
    description:
      "Human-centered conversational assistant for dementia patients pairing grounded LLM workflows with scalable FastAPI REST services, caregiver coordination, and responsible AI safeguards.",
    problemStatement:
      "Generic conversational bots produce long, jargon-heavy answers or agree with inaccurate assumptions, creating confusion rather than calm reassurance for elderly users with memory loss.",
    architectureSummary:
      "Implements conversational LLM workflows anchored in verified caregiver context and safety-conscious prompt constraints exposed through reliable FastAPI REST endpoints.",
    engineeringChallenges: [
      "Balancing warm, accessible language simplicity with factual reliability for elderly users.",
      "Designing REST API workflows that keep caregivers linked without adding friction for patients.",
      "Enforcing responsible AI safeguards to ensure personalized, context-aware interactions stay safe.",
    ],
    tradeoffs: [
      {
        decision: "Caregiver-grounded prompt constraints over unconstrained open chat",
        rationale: "Prioritizes predictability, safety, and concise cognitive clarity over open-ended verbosity.",
      },
      {
        decision: "Lightweight FastAPI REST endpoints for low-friction client access",
        rationale: "Keeps response integration predictable across assistive voice or text interfaces.",
      },
    ],
    stack: ["Python", "FastAPI", "OpenAI APIs", "REST APIs", "Responsible AI"],
    highlights: [
      "Human-centered conversational workflows supporting cognitive recall & caregivers",
      "Scalable FastAPI REST APIs engineered for accessible, reliable real-time replies",
      "Responsible AI principles applied for safe, context-aware elderly interaction",
    ],
    stages: [
      {
        id: "input",
        label: "Stage 01",
        shortName: "Patient",
        role: "Patient Input",
        detail: "Receives natural conversational questions through accessible frontend endpoints.",
        decisionNote: "Normalizes queries gently without forcing rigid syntax on elderly users.",
        accent: "cobalt",
      },
      {
        id: "context",
        label: "Stage 02",
        shortName: "Recall",
        role: "Caregiver Context",
        detail: "Supplies verified daily routine notes and trusted caregiver metadata.",
        decisionNote: "Anchors responses in verified facts supplied by family or caregivers.",
        accent: "seagreen",
      },
      {
        id: "guard",
        label: "Stage 03",
        shortName: "Safety",
        role: "Responsible AI Filter",
        detail: "Applies safety and clarity boundaries tailored to cognitive accessibility.",
        decisionNote: "Escalates high-risk confusion cues to caregivers instead of guessing.",
        accent: "rust",
      },
      {
        id: "reply",
        label: "Stage 04",
        shortName: "Reply",
        role: "Calm REST Response",
        detail: "Returns concise, supportive guidance via low-latency FastAPI responses.",
        decisionNote: "Avoids technical jargon and keeps sentences short and calm.",
        accent: "brass",
      },
    ],
    repoUrl: "https://github.com/Rishikoli",
    demoNote: "Human-centered REST architecture & interactive safety-flow inspector",
    codeSnippet: {
      filename: "responsible_reply.py",
      language: "python",
      code: `@app.post("/assist/respond")
def respond_to_patient(query: PatientQuery, context: CaregiverContext):
    if requires_caregiver_escalation(query.text):
        return {
            "reply": "Let's check with your caregiver right away so you have help.",
            "notify_caregiver": True,
        }
    return build_accessible_reply(
        question=query.text,
        caregiver_notes=context.verified_notes,
        max_sentences=3,
    )`,
    },
  },
];

export const EXPERIENCE = [
  {
    role: "Technical Intern",
    org: "Maharashtra Remote Sensing Application Centre (MRSAC)",
    period: "Jan 2026 – May 2026",
    location: "Nagpur, India (Remote)",
    mentor: "Guided under an Associate Scientist",
    highlights: [
      "Contributed to technical workflows and structured engineering documentation within a scientific software environment.",
      "Worked with spatial and multidimensional datasets alongside cloud computing, operating system, and software development workflows.",
      "Collaborated cross-functionally using disciplined engineering reporting practices and Agile methodologies.",
    ],
  },
];

export const EDUCATION = {
  degree: "Bachelor of Technology in Computer Science & Business Systems",
  institution: "St. Vincent Pallotti College of Engineering",
  location: "Nagpur, India",
  graduated: "May 2026",
  coursework: [
    "Artificial Intelligence",
    "Machine Learning Fundamentals",
    "Deep Learning Concepts",
    "Database Management",
    "Cloud Computing",
    "System Design",
  ],
};

export const ACHIEVEMENTS = [
  {
    rank: "WINNER",
    title: "NASA International Space Apps Challenge",
    venue: "Ramdeobaba College of Engineering, Nagpur",
    detail: "Led AI-driven rapid prototyping addressing real-world space and sustainability challenges.",
    accent: "rust" as const,
  },
  {
    rank: "1ST PRIZE",
    title: "AIxplore Hackathon",
    venue: "Tulsiramji Gaikwad Patil College of Engineering, Nagpur",
    detail: "Built intelligent automation solutions with scalable ML architecture, securing first place across competing teams.",
    accent: "cobalt" as const,
  },
  {
    rank: "RUNNER-UP",
    title: "VOIS Innovation Marathon",
    venue: "Pune (National)",
    detail: "Developed AI-integrated solutions emphasizing scalable system design and collaborative product engineering.",
    accent: "brass" as const,
  },
  {
    rank: "SHOWCASE AWARD",
    title: "TechSaksham Regional Showcase",
    venue: "Zeal College of Engineering, Pune",
    detail: "Recognized for innovative AI and technology-driven project development by industry mentors and technical experts.",
    accent: "seagreen" as const,
  },
];

export const CERTIFICATIONS = [
  {
    title: "Intel Unnati Industrial Training 2025",
    issuer: "Intel",
    tag: "Edge AI & Optimization",
  },
  {
    title: "Microsoft Copilot for Productivity",
    issuer: "Microsoft & LinkedIn",
    tag: "Applied AI",
  },
  {
    title: "Advanced Course on Green Skills & Artificial Intelligence",
    issuer: "Industry Certification",
    tag: "Sustainable AI",
  },
];

export interface FieldNote {
  id: string;
  code: string;
  projectRef: string;
  title: string;
  observation: string;
  takeaway: string;
}

export const FIELD_NOTES: FieldNote[] = [
  {
    id: "note-kafka",
    code: "FN-01",
    projectRef: "NEXUS Ray",
    title: "Decoupling Inference With Event Queues",
    observation:
      "Chaining LLM prompts and ML inference synchronously couples request latency to the slowest stage and makes partial retries painful.",
    takeaway:
      "Moving workflow transitions onto Apache Kafka isolates producers from inference workers so stages scale independently.",
  },
  {
    id: "note-int8",
    code: "FN-02",
    projectRef: "NEXUS Ray · Intel Unnati",
    title: "INT8 Quantization Calibration Tradeoffs",
    observation:
      "Default FP32 weights consume heavy compute bandwidth during deployment. Moving directly to INT8 without representative calibration can degrade tricky edge cases.",
    takeaway:
      "Post-training OpenVINO INT8 quantization pairs lower runtime execution cost with validation checks on real sample inputs.",
  },
  {
    id: "note-fastapi",
    code: "FN-03",
    projectRef: "InterviewMaster",
    title: "Async Concurrency & Schema Guards",
    observation:
      "Under multi-user mock interviews, external LLM API round-trips dominate thread time and unvalidated outputs can break UI state.",
    takeaway:
      "FastAPI async handlers keep sessions unblocked while explicit response validation catches formatting drift before reaching React.",
  },
  {
    id: "note-safety",
    code: "FN-04",
    projectRef: "AI Dementia Assistant",
    title: "Designing Guardrails Around Real Caregivers",
    observation:
      "Elderly cognitive support tools fail when they sound overly technical or attempt to answer sensitive uncertainty without supervision.",
    takeaway:
      "Grounded caregiver context and escalation boundaries are primary architectural layers, not optional prompt afterthoughts.",
  },
];
