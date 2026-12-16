import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  COMPASS_QUADRANTS,
  EDUCATION,
  EXPEDITIONS,
  EXPERIENCE,
  FIELD_NOTES,
  PROFILE,
  type ExpeditionId,
} from "@/data/portfolio";

export interface InterviewCitation {
  id: string;
  sourceCode: string;
  sourceTitle: string;
  sectionId: string;
  projectId?: ExpeditionId;
  excerpt: string;
}

export interface InterviewResponse {
  question: string;
  answer: string;
  grounded: boolean;
  citations: InterviewCitation[];
  checkedSources: string[];
  suggestedFollowUps: string[];
}

interface KnowledgeChunk {
  id: string;
  sourceCode: string;
  sourceTitle: string;
  sectionId: string;
  projectId?: ExpeditionId;
  keywords: string[];
  phrases: string[];
  excerpt: string;
  answerText: string;
}

const STOPWORDS = new Set([
  "the",
  "a",
  "an",
  "is",
  "are",
  "was",
  "were",
  "be",
  "been",
  "do",
  "does",
  "did",
  "what",
  "which",
  "who",
  "where",
  "when",
  "why",
  "how",
  "can",
  "could",
  "would",
  "should",
  "in",
  "on",
  "at",
  "to",
  "for",
  "of",
  "with",
  "by",
  "from",
  "about",
  "your",
  "you",
  "rishikesh",
  "koli",
  "his",
  "he",
  "tell",
  "me",
  "explain",
  "describe",
  "work",
  "project",
  "projects",
  "portfolio",
  "notes",
  "note",
  "have",
  "has",
  "had",
  "any",
  "some",
  "this",
  "that",
  "it",
  "its",
  "and",
  "or",
  "but",
  "not",
  "use",
  "used",
  "using",
  "built",
  "build",
]);

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9+.#/\s-]/g, " ").replace(/\s+/g, " ").trim();
}

function tokenize(text: string): string[] {
  return normalize(text)
    .split(/[\s/]+/)
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t));
}

function buildKnowledgeLedger(): KnowledgeChunk[] {
  const chunks: KnowledgeChunk[] = [];

  const nexus = EXPEDITIONS.find((p) => p.id === "nexus")!;
  const interview = EXPEDITIONS.find((p) => p.id === "interview")!;
  const dementia = EXPEDITIONS.find((p) => p.id === "dementia")!;
  const mrsac = EXPERIENCE[0];

  // Profile & Availability
  chunks.push({
    id: "profile-availability",
    sourceCode: "PROFILE // RK-01",
    sourceTitle: "Explorer Profile & Availability",
    sectionId: "explorer",
    keywords: [
      "available",
      "availability",
      "immediately",
      "hire",
      "hiring",
      "role",
      "roles",
      "location",
      "nagpur",
      "india",
      "remote",
      "email",
      "github",
      "linkedin",
      "resume",
      "contact",
      "background",
      "summary",
      "discipline",
      "full-stack",
      "full",
      "stack",
    ],
    phrases: ["available immediately", "new grad", "based in", "full time", "full-time", "what roles"],
    excerpt: `${PROFILE.cohort}. ${PROFILE.summary} Location: ${PROFILE.location}. Contact: ${PROFILE.email}.`,
    answerText: `Rishikesh Koli is based in ${PROFILE.location} and completed his ${EDUCATION.degree} in ${EDUCATION.graduated}. He is available immediately for full-time Software Engineer, Full Stack, Cloud/DevOps, and AI/ML roles. His work spans ${PROFILE.disciplineBar}.`,
  });

  // Education
  chunks.push({
    id: "edu-2026",
    sourceCode: "EDUCATION // 2026",
    sourceTitle: `${EDUCATION.degree} (${EDUCATION.graduated})`,
    sectionId: "explorer",
    keywords: [
      "education",
      "degree",
      "college",
      "university",
      "btech",
      "b.tech",
      "csbs",
      "pallotti",
      "vincent",
      "coursework",
      "graduate",
      "graduated",
      "graduation",
      "2026",
      "study",
      "studied",
    ],
    phrases: ["computer science", "business systems", "st. vincent pallotti", "relevant coursework"],
    excerpt: `${EDUCATION.degree} from ${EDUCATION.institution}, ${EDUCATION.location} (${EDUCATION.graduated}). Coursework: ${EDUCATION.coursework.join(", ")}.`,
    answerText: `He earned his ${EDUCATION.degree} from ${EDUCATION.institution} (${EDUCATION.location}) in ${EDUCATION.graduated}. Recorded coursework includes ${EDUCATION.coursework.join(", ")}.`,
  });

  // MRSAC Experience
  chunks.push({
    id: "exp-mrsac",
    sourceCode: "EXPERIENCE // MRSAC",
    sourceTitle: `${mrsac.role} at ${mrsac.org}`,
    sectionId: "explorer",
    keywords: [
      "mrsac",
      "intern",
      "internship",
      "experience",
      "scientist",
      "associate",
      "spatial",
      "multidimensional",
      "datasets",
      "dataset",
      "documentation",
      "agile",
      "remote",
      "sensing",
      "cloud",
      "reporting",
    ],
    phrases: ["associate scientist", "remote sensing", "technical intern", "spatial and multidimensional"],
    excerpt: `${mrsac.role}, ${mrsac.org} (${mrsac.period}, ${mrsac.location}) — ${mrsac.mentor}. ${mrsac.highlights.join(" ")}`,
    answerText: `From ${mrsac.period}, he worked as a ${mrsac.role} at ${mrsac.org} (${mrsac.location}) under the guidance of an Associate Scientist. According to his field log, he contributed to technical workflows and structured engineering documentation in a scientific software environment, worked with spatial and multidimensional datasets alongside cloud computing, operating system, and software development workflows, and collaborated using Agile methodologies.`,
  });

  // Project 1: NEXUS Ray
  chunks.push({
    id: "proj-nexus",
    sourceCode: `${nexus.code} // ${nexus.title}`,
    sourceTitle: `${nexus.title} — ${nexus.subtitle}`,
    sectionId: "expeditions",
    projectId: "nexus",
    keywords: [
      "nexus",
      "ray",
      "kafka",
      "apache",
      "openvino",
      "int8",
      "quantization",
      "quantized",
      "microservices",
      "microservice",
      "event",
      "event-driven",
      "orchestration",
      "agents",
      "agent",
      "openai",
      "worker",
      "pipeline",
      "architecture",
      "tradeoff",
      "tradeoffs",
      "latency",
      "rest",
      "synchronous",
    ],
    phrases: ["nexus ray", "apache kafka", "openvino int8", "event-driven", "event bus", "python microservices"],
    excerpt: `${nexus.architectureSummary} Tradeoffs: ${nexus.tradeoffs.map((t) => `${t.decision}: ${t.rationale}`).join(" | ")}`,
    answerText: `${nexus.title} (${nexus.year}, status: ${nexus.status}) is an event-driven AI agent orchestration framework built in Python. Its architecture decouples ingestion, messaging, and inference across Apache Kafka topics, OpenVINO INT8 quantized worker microservices, and contextual OpenAI prompt stages—avoiding head-of-line blocking from synchronous REST chaining.`,
  });

  // Field Note FN-01 (Kafka)
  const fn1 = FIELD_NOTES[0];
  chunks.push({
    id: fn1.id,
    sourceCode: fn1.code,
    sourceTitle: `${fn1.title} (${fn1.projectRef})`,
    sectionId: "expeditions",
    projectId: "nexus",
    keywords: [
      "kafka",
      "apache",
      "queue",
      "queues",
      "event",
      "events",
      "decouple",
      "decoupling",
      "retry",
      "retries",
      "synchronous",
      "bottleneck",
      "head-of-line",
      "scaling",
      "producers",
      "nexus",
      "ray",
      "rest",
    ],
    phrases: ["why kafka", "apache kafka", "nexus ray", "event queues", "instead of rest", "synchronous rest"],
    excerpt: `${fn1.observation} Takeaway: ${fn1.takeaway}`,
    answerText: `In Field Note ${fn1.code} for ${fn1.projectRef}, he notes that chaining LLM prompts and ML inference synchronously ties request latency to the slowest stage and makes partial retries brittle. Moving transitions onto Apache Kafka isolates ingestion producers from compute-heavy workers so inference stages can scale independently.`,
  });

  // Field Note FN-02 (INT8)
  const fn2 = FIELD_NOTES[1];
  chunks.push({
    id: fn2.id,
    sourceCode: fn2.code,
    sourceTitle: `${fn2.title} (${fn2.projectRef})`,
    sectionId: "expeditions",
    projectId: "nexus",
    keywords: [
      "int8",
      "fp32",
      "fp16",
      "quantization",
      "quantized",
      "openvino",
      "calibration",
      "calibrate",
      "edge",
      "weights",
      "precision",
      "cpu",
      "inference",
      "unnati",
      "tradeoff",
      "tradeoffs",
    ],
    phrases: ["int8 quantization", "openvino int8", "calibration tradeoffs", "intel unnati", "bit-width"],
    excerpt: `${fn2.observation} Takeaway: ${fn2.takeaway}`,
    answerText: `Per ${fn2.code} (${fn2.projectRef}), default FP32 weights consume heavy compute bandwidth during deployment, while switching straight to INT8 without representative calibration can degrade edge cases. Pairing OpenVINO post-training INT8 quantization with sample-input validation lowers CPU execution overhead while guarding output reliability.`,
  });

  // Project 2: InterviewMaster + FN-03
  const fn3 = FIELD_NOTES[2];
  chunks.push({
    id: "proj-interview",
    sourceCode: `${interview.code} & ${fn3.code}`,
    sourceTitle: `${interview.title} — ${interview.subtitle}`,
    sectionId: "expeditions",
    projectId: "interview",
    keywords: [
      "interviewmaster",
      "interview",
      "coaching",
      "coach",
      "fastapi",
      "async",
      "concurrent",
      "concurrency",
      "sessions",
      "react",
      "flask",
      "prompt",
      "prompts",
      "guard",
      "validation",
      "validate",
      "schema",
      "drift",
      "feedback",
      "question",
    ],
    phrases: ["interviewmaster", "interview master", "concurrent sessions", "fastapi async", "schema guards", "output validation"],
    excerpt: `${interview.architectureSummary} Note (${fn3.code}): ${fn3.takeaway}`,
    answerText: `${interview.title} (${interview.year}, status: ${interview.status}) pairs a React frontend with async FastAPI session endpoints and adaptive LLM prompt pipelines. He chose non-blocking FastAPI over synchronous Flask workers so concurrent I/O-bound LLM calls overlap cleanly, and added explicit schema/format validation before rendering feedback to React to catch LLM output drift.`,
  });

  // Project 3: AI Dementia Assistant + FN-04
  const fn4 = FIELD_NOTES[3];
  chunks.push({
    id: "proj-dementia",
    sourceCode: `${dementia.code} & ${fn4.code}`,
    sourceTitle: `${dementia.title} — ${dementia.subtitle}`,
    sectionId: "expeditions",
    projectId: "dementia",
    keywords: [
      "dementia",
      "elderly",
      "patient",
      "patients",
      "caregiver",
      "caregivers",
      "cognitive",
      "memory",
      "responsible",
      "safety",
      "safe",
      "guardrails",
      "escalation",
      "escalates",
      "accessible",
      "rest",
      "clarity",
    ],
    phrases: ["dementia assistant", "responsible ai", "elderly users", "caregiver context", "guardrails"],
    excerpt: `${dementia.architectureSummary} Note (${fn4.code}): ${fn4.takeaway}`,
    answerText: `${dementia.title} (${dementia.year}, status: ${dementia.status}) pairs grounded LLM workflows with FastAPI REST endpoints tailored for elderly accessibility. Per ${fn4.code}, unconstrained open chat can confuse memory-impaired users; instead, responses are constrained to verified caregiver notes with short, jargon-free sentences and automatic escalation cues to caregivers when confusion is detected.`,
  });

  // Achievements & Hackathons
  chunks.push({
    id: "achievements",
    sourceCode: "CREDENTIALS // HONORS",
    sourceTitle: "Hackathon Wins & Engineering Awards",
    sectionId: "credentials",
    keywords: [
      "award",
      "awards",
      "achievement",
      "achievements",
      "hackathon",
      "hackathons",
      "nasa",
      "space",
      "apps",
      "winner",
      "aixplore",
      "vois",
      "marathon",
      "techsaksham",
      "prize",
      "runner-up",
      "pune",
      "showcase",
    ],
    phrases: ["nasa space apps", "aixplore hackathon", "vois innovation", "techsaksham"],
    excerpt: ACHIEVEMENTS.map((a) => `${a.rank}: ${a.title} (${a.venue}) — ${a.detail}`).join(" | "),
    answerText: `Recorded honors include winning the NASA International Space Apps Challenge (Ramdeobaba College of Engineering, Nagpur), 1st Prize at AIxplore Hackathon (Nagpur), Runner-Up at VOIS Innovation Marathon (Pune National), and the TechSaksham Regional Showcase Award (Pune).`,
  });

  // Certifications
  chunks.push({
    id: "certifications",
    sourceCode: "CREDENTIALS // CERTS",
    sourceTitle: "Technical Training & Certifications",
    sectionId: "credentials",
    keywords: [
      "certification",
      "certifications",
      "certificate",
      "certificates",
      "training",
      "intel",
      "unnati",
      "microsoft",
      "copilot",
      "green",
      "sustainable",
      "linkedin",
    ],
    phrases: ["intel unnati", "microsoft copilot", "green skills"],
    excerpt: CERTIFICATIONS.map((c) => `${c.title} (${c.issuer} · ${c.tag})`).join(" | "),
    answerText: `Recorded certifications are ${CERTIFICATIONS.map((c) => `${c.title} (${c.issuer})`).join(", ")}.`,
  });

  // Compass / Technical Stack
  for (const quad of COMPASS_QUADRANTS) {
    chunks.push({
      id: `compass-${quad.id}`,
      sourceCode: `COMPASS // ${quad.bearing}`,
      sourceTitle: `${quad.title} (${quad.subtitle})`,
      sectionId: "compass",
      keywords: [
        ...tokenize(quad.title),
        ...tokenize(quad.summary),
        ...quad.skills.flatMap((s) => tokenize(`${s.name} ${s.proof}`)),
      ],
      phrases: [quad.title.toLowerCase(), ...quad.skills.map((s) => s.name.toLowerCase())],
      excerpt: `${quad.summary} Verified skills: ${quad.skills.map((s) => `${s.name} (${s.proof})`).join("; ")}.`,
      answerText: `Under ${quad.title} (${quad.bearing}), his verified stack covers ${quad.skills
        .map((s) => `${s.name} [${s.proof}]`)
        .join(", ")}.`,
    });
  }

  return chunks;
}

const KNOWLEDGE_LEDGER = buildKnowledgeLedger();

const CORPUS_TEXT = normalize(
  KNOWLEDGE_LEDGER.map((c) => `${c.excerpt} ${c.keywords.join(" ")}`).join(" ") +
    " " +
    EXPEDITIONS.map((p) => `${p.demoNote} ${p.codeSnippet.code} ${p.engineeringChallenges.join(" ")}`).join(" ")
);

const CORPUS_TOKEN_SET = new Set(CORPUS_TEXT.split(/\s+/));

// Explicit guard rules for questions asking for numbers/facts intentionally absent from notes
const UNRECORDED_FACT_GUARDS: {
  label: string;
  patterns: RegExp[];
  reply: string;
  checked: string[];
}[] = [
  {
    label: "GPA / Grades / Exam Ranks",
    patterns: [/\bcgpa\b/, /\bgpa\b/, /\bpercentage\b/, /\bmarks\b/, /\bgrades?\b/, /\bpercentile\b/, /\bjee\b/, /\bgate score\b/],
    reply:
      "I don't know — my academic notes list his B.Tech in Computer Science & Business Systems (May 2026) and coursework at St. Vincent Pallotti College of Engineering, but they do not include GPA, grades, percentage, or exam scores.",
    checked: ["EDUCATION // 2026"],
  },
  {
    label: "Compensation / Salary / Stipend",
    patterns: [/\bsalary\b/, /\bctc\b/, /\bcompensation\b/, /\bstipend\b/, /\bexpected pay\b/, /\bhourly rate\b/, /\bearn(ed|ing)?\b/],
    reply:
      "I don't know — compensation expectations, salary figures, and internship stipend details are not included in his portfolio notes.",
    checked: ["PROFILE // RK-01", "EXPERIENCE // MRSAC"],
  },
  {
    label: "Quantitative Benchmarks / User Counts",
    patterns: [
      /\bmilliseconds?\b/,
      /\bhow fast\b/,
      /\bwhat latency\b/,
      /\bexact latency\b/,
      /\brps\b/,
      /\bqps\b/,
      /\brequests per second\b/,
      /\bthroughput\b/,
      /\bhow many users\b/,
      /\buser count\b/,
      /\baccuracy\b/,
      /\bf1\b/,
      /\bprecision score\b/,
      /\brevenue\b/,
      /\bteam size\b/,
      /\bhow many people\b/,
    ],
    reply:
      "I don't know — the project notes document architectural patterns qualitatively (like Apache Kafka event decoupling, OpenVINO INT8 quantization tradeoffs, and async FastAPI endpoints) without recorded millisecond benchmarks, throughput numbers, accuracy scores, team sizes, or user metrics.",
    checked: ["EXP-01 // NEXUS Ray", "FN-02", "EXP-02 & FN-03"],
  },
  {
    label: "Personal Contact / Private Details",
    patterns: [/\bphone\b/, /\bmobile\b/, /\bwhatsapp\b/, /\bstreet address\b/, /\bhome address\b/, /\bage\b/, /\bbirth\b/, /\bdob\b/, /\bvisa\b/, /\brelocate\b/],
    reply:
      "I don't know — personal details like phone number, age, street address, or specific relocation terms are not stored in these notes (only India · Open to Relocation, email 1983rishikesh@gmail.com, GitHub, and LinkedIn are listed).",
    checked: ["PROFILE // RK-01"],
  },
  {
    label: "Public Live Deployment URLs",
    patterns: [/\blive url\b/, /\blive link\b/, /\blive demo\b/, /\bproduction url\b/, /\bdeployed url\b/, /\bpublic url\b/],
    reply:
      "I don't know of any public live deployment links — the notes explicitly mark NEXUS Ray, InterviewMaster, and AI Dementia Assistant as repository prototypes with no public deployment URL claimed, linking source access to GitHub (github.com/Rishikoli).",
    checked: ["EXP-01 // NEXUS Ray", "EXP-02 & FN-03", "EXP-03 & FN-04"],
  },
];

// Technical tools & employers often asked in screening interviews that we explicitly verify against the corpus
const KNOWN_EXTERNAL_TERMS = [
  "kubernetes",
  "k8s",
  "rust",
  "golang",
  "java",
  "spring",
  "c++",
  "c#",
  "dotnet",
  "ruby",
  "rails",
  "php",
  "laravel",
  "swift",
  "kotlin",
  "flutter",
  "pytorch",
  "tensorflow",
  "keras",
  "langchain",
  "langgraph",
  "llamaindex",
  "pinecone",
  "weaviate",
  "milvus",
  "qdrant",
  "mongodb",
  "postgres",
  "postgresql",
  "mysql",
  "sqlite",
  "redis",
  "graphql",
  "grpc",
  "terraform",
  "ansible",
  "jenkins",
  "gitlab",
  "azure",
  "gcp",
  "django",
  "vue",
  "angular",
  "svelte",
  "tailwind",
  "prisma",
  "drizzle",
  "supabase",
  "firebase",
  "stripe",
  "rabbitmq",
  "celery",
  "spark",
  "hadoop",
  "snowflake",
  "databricks",
  "google",
  "amazon",
  "meta",
  "netflix",
  "uber",
  "flipkart",
  "tcs",
  "infosys",
  "wipro",
];

export const SAMPLE_INTERVIEW_QUESTIONS = [
  "Why did NEXUS Ray use Apache Kafka instead of REST?",
  "What did you work on during your MRSAC internship?",
  "How does InterviewMaster handle concurrent sessions?",
  "How does the AI Dementia Assistant keep users safe?",
  "What is your CGPA and NEXUS Ray latency in ms?",
];

export function answerPortfolioQuestion(rawQuestion: string): InterviewResponse {
  const question = rawQuestion.trim();
  const normalized = normalize(question);

  if (!question || normalized.length < 2) {
    return {
      question,
      answer: "Ask a question about Rishikesh's verified projects, MRSAC internship, technical skills, education, or awards.",
      grounded: false,
      citations: [],
      checkedSources: KNOWLEDGE_LEDGER.slice(0, 4).map((c) => c.sourceCode),
      suggestedFollowUps: SAMPLE_INTERVIEW_QUESTIONS.slice(0, 3),
    };
  }

  // Greeting shortcut
  if (/^(hi|hello|hey|good morning|good afternoon|good evening|yo)$/.test(normalized)) {
    return {
      question,
      answer:
        "Hello — this field console answers strictly from Rishikesh Koli's verified project notes, internship logs, and skill ledger, always citing its source (or saying \"I don't know\" when notes don't cover something).",
      grounded: true,
      citations: [],
      checkedSources: ["PROFILE // RK-01", "EXPERIENCE // MRSAC", "EXP-01..EXP-03"],
      suggestedFollowUps: SAMPLE_INTERVIEW_QUESTIONS.slice(0, 3),
    };
  }

  // 1. Check strict negative-fact guards (GPA, salary, ms benchmarks, live links, private details)
  for (const guard of UNRECORDED_FACT_GUARDS) {
    if (guard.patterns.some((re) => re.test(normalized))) {
      return {
        question,
        answer: guard.reply,
        grounded: false,
        citations: [],
        checkedSources: guard.checked,
        suggestedFollowUps: [
          "Why did NEXUS Ray use Apache Kafka instead of REST?",
          "What did you work on during your MRSAC internship?",
          "Explain OpenVINO INT8 calibration tradeoffs",
        ],
      };
    }
  }

  // 2. Check for specific technologies/employers NOT present anywhere in the verified corpus
  const tokens = tokenize(question);
  const missingTechs = KNOWN_EXTERNAL_TERMS.filter((term) => {
    const mentionedInQ =
      normalized.includes(` ${term} `) ||
      normalized.startsWith(`${term} `) ||
      normalized.endsWith(` ${term}`) ||
      normalized === term ||
      tokens.includes(term);
    return mentionedInQ && !CORPUS_TOKEN_SET.has(term) && !CORPUS_TEXT.includes(term);
  });

  if (missingTechs.length > 0 && tokens.length <= 7) {
    const label = missingTechs.map((t) => t.toUpperCase()).join(", ");
    return {
      question,
      answer: `I don't know — ${label} is not mentioned anywhere in Rishikesh's verified project notes, MRSAC internship log, or skills ledger.`,
      grounded: false,
      citations: [],
      checkedSources: ["COMPASS // FULL STACK", "EXP-01..EXP-03", "EXPERIENCE // MRSAC"],
      suggestedFollowUps: [
        "What tools are verified in his Cloud & DevOps stack?",
        "How was Python used across NEXUS Ray and InterviewMaster?",
      ],
    };
  }

  // 3. Score every chunk in the verified ledger
  const scored = KNOWLEDGE_LEDGER.map((chunk) => {
    let score = 0;
    for (const phrase of chunk.phrases) {
      if (normalized.includes(phrase)) {
        score += 6;
      }
    }
    for (const tok of tokens) {
      if (chunk.keywords.includes(tok)) {
        score += 2.5;
      } else if (normalize(chunk.excerpt).includes(tok)) {
        score += 1;
      }
    }
    return { chunk, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  const top = scored[0];
  if (!top || top.score < 2) {
    return {
      question,
      answer:
        "I don't know — my notes don't cover that. I can only answer questions backed by Rishikesh Koli's verified projects (NEXUS Ray, InterviewMaster, AI Dementia Assistant), MRSAC internship log, B.Tech CSBS coursework, stack skills, and awards.",
      grounded: false,
      citations: [],
      checkedSources: ["PROFILE // RK-01", "EXPERIENCE // MRSAC", "EXP-01..EXP-03", "FN-01..FN-04"],
      suggestedFollowUps: SAMPLE_INTERVIEW_QUESTIONS.slice(0, 4),
    };
  }

  // Pick up to 2 highest-relevance supporting chunks (must meet at least 55% of top score or >= 3.5)
  const selected = scored
    .filter((item, idx) => idx === 0 || (idx < 2 && item.score >= Math.max(3.5, top.score * 0.6)))
    .map((item) => item.chunk);

  // If the question ALSO asked about an unlisted tech alongside a known topic, note the omission honestly!
  const missingNote =
    missingTechs.length > 0
      ? ` Note: There is no mention of ${missingTechs.join(", ")} in the recorded notes.`
      : "";

  const answer =
    selected.length === 1
      ? selected[0].answerText + missingNote
      : `${selected[0].answerText}\n\nRelated note: ${selected[1].answerText}${missingNote}`;

  const citations: InterviewCitation[] = selected.map((c) => ({
    id: c.id,
    sourceCode: c.sourceCode,
    sourceTitle: c.sourceTitle,
    sectionId: c.sectionId,
    projectId: c.projectId,
    excerpt: c.excerpt,
  }));

  return {
    question,
    answer,
    grounded: true,
    citations,
    checkedSources: citations.map((c) => c.sourceCode),
    suggestedFollowUps: SAMPLE_INTERVIEW_QUESTIONS.filter(
      (q) => normalize(q) !== normalized
    ).slice(0, 3),
  };
}
