import TryblImage from "@/assets/Trybl.png";
import PublisherAccountingSystemImage from "@/assets/Hypothetical.png";
import dukeHubLiteCover from "@/assets/project-media/dukehub-lite-cover.png";
import dinosaurRobotCover from "@/assets/project-media/dinosaur-robot-cover.jpg";
import smartBasketballCover from "@/assets/project-media/smart-basketball-cover.jpg";
import roboticGolfArmCover from "@/assets/project-media/robotic-golf-arm-cover.jpg";
import pupCover from "@/assets/project-media/pup-cover.png";
import smartBasketballVideo from "@/assets/project-media/smart-basketball.mp4";
import roboticGolfArmVideo from "@/assets/project-media/robotic-golf-arm.mp4";
import pupDemoOne from "@/assets/project-media/pup-demo-1.mp4";
import pupDemoTwo from "@/assets/project-media/pup-demo-2.mp4";
import dinosaurRobotVideo from "@/assets/project-media/dinosaur-robot.mp4";
import distributedEngineCover from "@/assets/project-media/distributed-engine-partitioned-replacement.png";
import distributedEngineReaderSafety from "@/assets/project-media/distributed-engine-reader-safety.png";
import distributedEngineResults from "@/assets/project-media/distributed-engine-results.png";
import aiDeskAssistantCover from "@/assets/project-media/ai-desk-assistant-cover.png";
import aiDeskAssistantArchitecture from "@/assets/project-media/ai-desk-assistant-architecture.png";
import aiDeskAssistantVoiceTask from "@/assets/project-media/ai-desk-assistant-voice-task.png";
import aiDeskAssistantFocus from "@/assets/project-media/ai-desk-assistant-focus.png";
import aiDeskAssistantArrival from "@/assets/project-media/ai-desk-assistant-arrival.mp4";
import ncByTrainCover from "@/assets/project-media/nc-by-train-cover.jpg";
import troxlerInputSpectra from "@/assets/project-media/troxler-input-spectra.png";
import troxlerDriftAssessment from "@/assets/project-media/troxler-drift-assessment.png";
import troxlerIntervalResults from "@/assets/project-media/troxler-interval-results.png";

export const PROJECT_CATEGORIES = ["Full Stack", "Embedded Systems", "Mobile"] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface ArchitectureTier {
  label: string;
  nodes: { name: string; detail?: string }[];
}

export interface CaseStudy {
  context: string;
  constraints: string[];
  decisions: { decision: string; why: string; tradeoff: string }[];
  results: { metric: string; value: string; note?: string }[];
  nextTime: string;
  architecture: { tiers: ArchitectureTier[]; notes?: string[] };
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  categories: ProjectCategory[];
  stack: string[];
  image: string;
  /** Controls whether cards crop the image or letterbox it. */
  imageFit?: "cover" | "contain";
  /** Optional video used in place of the static cover. */
  coverVideo?: string;
  featured?: boolean;
  role: string;
  timeline: string;
  highlights: string[];
  /** Optional supporting screenshots shown after the project overview. */
  images?: { src: string; alt: string; caption?: string }[];
  /** Optional supporting demonstrations shown on the project page. */
  videos?: { src: string; caption?: string }[];
  /** Optional flexible sections for project-specific information. */
  details?: { title: string; content: string }[];
  caseStudy?: CaseStudy;
  liveUrl?: string;
  repoUrl?: string;
  status?: "In progress";
}

const projects: Project[] = [
  {
    slug: "troxler-calibration-platform",
    title: "Troxler Calibration Platform",
    description:
      "A spectrum-calibration platform for generating, importing, comparing, and analyzing 512-channel gauge signals.",
    longDescription:
      "I partnered with Troxler stakeholders to design a fault-tolerant AWS architecture and built the calibration workflow as a React and TypeScript signal-drift explorer backed by FastAPI, PostgreSQL, and pgvector. The prototype generates and imports batches of 512-channel spectra, overlays signals for comparison, and reproduces pass/fail scenarios. The proposed cloud design separates synchronous API traffic from retryable analysis jobs using API Gateway, Lambda, S3, SQS, and Amazon RDS.",
    categories: ["Full Stack"],
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "pgvector", "AWS"],
    image: troxlerInputSpectra,
    imageFit: "contain",
    featured: true,
    role: "Full-stack engineer & cloud architect",
    timeline: "2026",
    highlights: [
      "Designed a fault-tolerant AWS architecture with idempotent job submission and retryable workers",
      "Built a React and TypeScript signal-drift explorer with a FastAPI service for 512-channel spectra",
      "Modeled gauges, measurements, calibration references, and signal captures in PostgreSQL",
      "Stored spectra as pgvector embeddings and flagged signals outside a ±5% scale threshold",
    ],
    images: [
      {
        src: troxlerDriftAssessment,
        alt: "Drift assessment chart with intervals 14 and 15 above the five-percent threshold",
        caption:
          "A synthetic noisy-drift batch compares each spectrum with its peer baseline and flags the two intervals outside the ±5% threshold.",
      },
      {
        src: troxlerIntervalResults,
        alt: "Per-interval drift analysis table with scale factors and flagged results",
        caption:
          "The results table exposes each interval's fitted scale factor, signed change, peer count, and threshold status.",
      },
    ],
    caseStudy: {
      context:
        "Troxler's calibration workflow needs engineers to compare high-dimensional gauge spectra, reproduce known drift conditions, and evaluate whether a signal remains inside an acceptable scale range. I designed the target cloud architecture with stakeholders and built a working prototype that makes those comparisons repeatable and inspectable.",
      constraints: [
        "Each measurement contains 512 channels, so the interface has to compare dense signals without hiding meaningful drift.",
        "Calibration analysis can outlive an HTTP request and must be retryable without creating duplicate jobs or results.",
        "Gauge configuration, calibration references, raw captures, and derived measurements need a schema that can evolve independently.",
        "The AWS design had to tolerate worker failures while keeping uploaded spectra and job state durable.",
      ],
      decisions: [
        {
          decision: "Separate interactive exploration from asynchronous calibration work",
          why: "React and FastAPI keep the analysis loop responsive, while the proposed S3 and SQS path gives longer-running jobs durable inputs and retryable execution.",
          tradeoff: "The split introduces job state and idempotency concerns that a synchronous request would not have.",
        },
        {
          decision: "Store spectra as 512-dimensional pgvector embeddings",
          why: "Keeping each spectrum as a queryable vector makes comparisons and future similarity analysis part of the data model instead of a separate file-processing step.",
          tradeoff: "Vector thresholds still require domain calibration and should not replace traceable channel-level inspection.",
        },
        {
          decision: "Model gauges, measurements, references, and captures separately in PostgreSQL",
          why: "The schema preserves the relationship between a physical gauge, its calibration history, and every signal used to reach a result.",
          tradeoff: "The normalized model requires more deliberate joins than storing a complete calibration run as one document.",
        },
        {
          decision: "Use reproducible pass/fail scenarios in the signal explorer",
          why: "Engineers can validate the same drift condition repeatedly and inspect overlays rather than trusting an opaque classification.",
          tradeoff: "Scenario fixtures have to be versioned alongside changes to the analysis rules.",
        },
      ],
      results: [
        { metric: "Signal width", value: "512 channels", note: "generated, imported, and visualized in batches" },
        { metric: "Scale check", value: "±5%", note: "vector analysis threshold" },
        { metric: "Data model", value: "PostgreSQL + pgvector", note: "calibration records and spectral embeddings" },
        { metric: "Cloud design", value: "Fault-tolerant", note: "durable inputs, idempotent submission, retryable workers" },
      ],
      nextTime:
        "The next iteration would validate the AWS design under production-shaped workloads, add calibration-rule versioning, and measure how vector thresholds behave across a larger set of labeled spectra.",
      architecture: {
        tiers: [
          {
            label: "Interface",
            nodes: [{ name: "React + TypeScript explorer", detail: "signal overlays · scenario controls · pass/fail review" }],
          },
          {
            label: "Application",
            nodes: [{ name: "FastAPI service", detail: "spectrum generation · imports · analysis orchestration" }],
          },
          {
            label: "Data",
            nodes: [
              { name: "PostgreSQL", detail: "gauges · measurements · references · captures" },
              { name: "pgvector", detail: "512-channel spectral embeddings" },
            ],
          },
          {
            label: "Proposed AWS architecture",
            nodes: [
              { name: "API Gateway + Lambda", detail: "synchronous API boundary" },
              { name: "S3 + SQS", detail: "durable inputs · queued analysis" },
              { name: "Amazon RDS", detail: "managed relational state" },
            ],
          },
        ],
        notes: [
          "The portfolio distinguishes the implemented prototype from the proposed AWS deployment architecture.",
          "Idempotent submission and worker retries prevent duplicate calibration jobs during transient failures.",
        ],
      },
    },
  },
  {
    slug: "distributed-key-value-query-engine",
    title: "Distributed Key-Value Query Engine",
    description:
      "A sharded C++ query engine built for concurrent lookups, live partition refreshes, bounded memory, and replica failover.",
    longDescription:
      "I built the C++20 data plane and Python request layer for a distributed key-value query engine. The in-memory engine publishes partition refreshes atomically and uses epoch-based reclamation so concurrent readers never observe partial state. Above it, a version-scoped TTL/LRU cache, request coalescing, bounded admission, and replica failover protect the service from hot keys, duplicate work, and unhealthy replicas.",
    categories: ["Full Stack"],
    stack: ["C++20", "Python", "HTTP", "FlatBuffers", "Protobuf", "Concurrency"],
    image: distributedEngineCover,
    imageFit: "contain",
    featured: true,
    role: "Systems & backend engineer",
    timeline: "2026",
    highlights: [
      "Sharded an in-memory C++ key-value engine and atomically published partition refreshes",
      "Used epoch-based reclamation to serve concurrent readers without duplicating the full dataset",
      "Implemented version-scoped TTL/LRU caching, request coalescing, bounded admission, and replica failover",
      "Reduced peak sampled RSS from 91.1 to 77.3 MiB while validating 130M+ concurrent lookups with zero observed errors",
    ],
    images: [
      {
        src: distributedEngineReaderSafety,
        alt: "Reader safety sequence during an atomic partition replacement",
        caption:
          "A reader guard keeps the old record alive while new lookups move to the refreshed partition.",
      },
      {
        src: distributedEngineResults,
        alt: "Benchmark results comparing whole-table and partitioned updates",
        caption:
          "Five-run medians: partitioned refresh reduced peak sampled RSS from 91.1 to 77.3 MiB with no incorrect records in 130 million lookups.",
      },
    ],
    caseStudy: {
      context:
        "The engine needed to serve high-volume, versioned key lookups while partitions refreshed in the background. A refresh could not block every reader, expose partially updated state, or temporarily duplicate the full dataset in memory.",
      constraints: [
        "Concurrent readers must observe either the old partition or the new partition, never an intermediate state.",
        "Reclaiming retired tables too early risks use-after-free; reclaiming too late erases the memory advantage of partitioned refreshes.",
        "Hot keys and duplicate requests can overwhelm the request layer even when the in-process lookup itself is fast.",
        "Replica failures need bounded retries and cooldown behavior rather than unbounded retry storms.",
      ],
      decisions: [
        {
          decision: "Publish refreshed partitions atomically instead of replacing one whole-table snapshot",
          why: "Readers switch cleanly between immutable versions while updates touch only the affected shard.",
          tradeoff: "Partition ownership, version tracking, and publication order become explicit concurrency concerns.",
        },
        {
          decision: "Use epoch-based reclamation for retired partition tables",
          why: "Readers stay lock-light while the engine delays reclamation until no active epoch can still reference the old table.",
          tradeoff: "A stalled reader can delay reclamation, so epoch progress and memory retention need telemetry.",
        },
        {
          decision: "Scope TTL/LRU cache entries to the data version",
          why: "A refreshed partition cannot accidentally reuse a value cached from an older snapshot.",
          tradeoff: "Version changes reduce cache reuse and can create short-lived churn after publication.",
        },
        {
          decision: "Coalesce in-flight requests and bound admission before replica routing",
          why: "Only one lookup executes for the same hot key, while limits keep bursts from exhausting workers or unhealthy replicas.",
          tradeoff: "Backpressure improves stability but requires callers to handle explicit overload responses.",
        },
      ],
      results: [
        { metric: "Peak sampled RSS", value: "77.3 MiB", note: "down from 91.1 MiB" },
        { metric: "Memory reduction", value: "15.1%", note: "partitioned refresh benchmark" },
        { metric: "Validated lookups", value: "130M+", note: "concurrent benchmark" },
        { metric: "Observed errors", value: "0", note: "during the validated lookup run" },
      ],
      nextTime:
        "The next iteration would add production tracing across cache, admission, replica routing, and epoch reclamation so latency spikes and retained memory can be attributed to one stage immediately.",
      architecture: {
        tiers: [
          {
            label: "Request layer",
            nodes: [
              { name: "HTTP API", detail: "versioned requests · bounded admission" },
              { name: "TTL/LRU cache", detail: "version-scoped entries · hot-key reuse" },
              { name: "In-flight coalescing", detail: "deduplicates concurrent misses" },
            ],
          },
          {
            label: "Routing",
            nodes: [{ name: "Replica pool", detail: "round-robin routing · retries · cooldown · failover" }],
          },
          {
            label: "C++ data plane",
            nodes: [
              { name: "Sharded lookup engine", detail: "immutable partition tables" },
              { name: "Atomic publication", detail: "old-or-new visibility" },
              { name: "Epoch reclamation", detail: "safe retirement without whole-dataset duplication" },
            ],
          },
          {
            label: "Wire formats",
            nodes: [
              { name: "FlatBuffers", detail: "compact lookup data" },
              { name: "Protobuf", detail: "service messages" },
            ],
          },
        ],
      },
    },
  },
  {
    slug: "trybl",
    title: "Trybl Discovery Service",
    description:
      "An ML-powered microservice that generates, ranks, and deduplicates personalized activity recommendations for a social discovery platform.",
    longDescription:
      "I built Trybl's discovery service: a Python microservice that turns a user's location, availability, preferences, budget, and interaction history into a ranked set of activities they are likely to enjoy. FastAPI exposes the recommendation workflow, GPT-4o generates context-aware candidates, PostgreSQL caches results by community, and Model2Vec embeddings keep the feed fresh by identifying semantically similar events before they reach the user. The service integrates with Trybl's Go backend through authenticated APIs and is designed to stay reliable under concurrent batch workloads.",
    categories: ["Full Stack"],
    stack: [
      "Python",
      "FastAPI",
      "GPT-4o",
      "Model2Vec",
      "Go",
      "PostgreSQL",
      "Docker",
    ],
    image: TryblImage,
    featured: true,
    role: "Machine learning & backend engineer",
    timeline: "2025 — Present",
    highlights: [
      "Built a personalized discovery pipeline around location, availability, preferences, budget, and interaction history",
      "Used GPT-4o to generate context-aware activity candidates, then ranked and cached recommendations by community",
      "Implemented semantic deduplication with Model2Vec embeddings so users do not repeatedly see near-identical events",
      "Integrated the Python service with Trybl's Go backend using authenticated APIs, batch processing, concurrency locks, timeouts, retries, and exponential backoff",
    ],
    caseStudy: {
      context:
        "Trybl helps people discover things to do together, but useful recommendations require more than a generic list of nearby events. I built the discovery service to combine each user's real-world constraints and preferences with their interaction history, producing activity suggestions that are timely, relevant, and varied enough to keep exploring.",
      constraints: [
        "Recommendations must respect multiple signals at once: location, time, interests, budget, and past behavior.",
        "Generative models can produce superficially different wording for essentially the same activity, making exact-match deduplication ineffective.",
        "Generation is comparatively expensive, so the service needed to reuse work across members of the same community without serving stale or irrelevant results.",
        "The Python service and Go backend have independent workloads and failure modes, so their API boundary needed authentication and defensive network behavior.",
      ],
      decisions: [
        {
          decision: "Isolate recommendation logic in a Python + FastAPI microservice",
          why: "Python provides the strongest ecosystem for embeddings and model orchestration, while FastAPI gives the Go backend a small, typed HTTP boundary.",
          tradeoff: "A separate service adds deployment and network complexity, so the interface and failure behavior have to be explicit.",
        },
        {
          decision: "Generate candidates with GPT-4o from structured user context",
          why: "A generative model can synthesize several constraints into specific, context-aware ideas instead of selecting only from a fixed catalog.",
          tradeoff: "Model output is slower and less deterministic than conventional queries, so generation needs validation, caching, and bounded execution.",
        },
        {
          decision: "Use Model2Vec embeddings for semantic deduplication",
          why: "Vector similarity catches recommendations that describe the same underlying activity with different wording.",
          tradeoff: "Similarity thresholds require calibration: too strict removes useful variety, while too loose lets repetitive suggestions through.",
        },
        {
          decision: "Cache generated recommendations in PostgreSQL by community",
          why: "People in the same community share relevant local context, allowing the service to reuse quality candidates and reduce repeated model calls.",
          tradeoff: "Community-level reuse has to be balanced with user-level ranking so shared candidates still feel personal.",
        },
        {
          decision: "Harden the Go integration for batch and concurrent work",
          why: "Authenticated requests, concurrency locks, timeouts, retries, and exponential backoff prevent transient failures or duplicate jobs from destabilizing discovery.",
          tradeoff: "Retries improve resilience but can amplify load, so attempts must be bounded and paired with backoff and locking.",
        },
      ],
      results: [
        { metric: "Personalization signals", value: "5", note: "location, availability, preferences, budget, and history" },
        { metric: "Generation", value: "GPT-4o", note: "context-aware activity candidates" },
        { metric: "Deduplication", value: "Semantic", note: "Model2Vec embedding similarity" },
        { metric: "Backend integration", value: "Production-ready", note: "auth, batching, locks, timeouts, retries, and backoff" },
      ],
      nextTime:
        "The next iteration would make recommendation quality measurable end to end: version prompts and ranking logic, log why each candidate was selected or rejected, and run controlled experiments on relevance, diversity, and downstream engagement.",
      architecture: {
        tiers: [
          {
            label: "Inputs",
            nodes: [
              { name: "User context", detail: "location · availability · preferences · budget" },
              { name: "Interaction history", detail: "behavior signals for personalized ranking" },
            ],
          },
          {
            label: "Discovery service",
            nodes: [
              { name: "FastAPI orchestration", detail: "authenticated requests · batch processing" },
              { name: "GPT-4o generation", detail: "context-aware activity candidates" },
              { name: "Model2Vec filtering", detail: "semantic deduplication" },
            ],
          },
          {
            label: "Delivery",
            nodes: [
              { name: "PostgreSQL cache", detail: "recommendations grouped by community" },
              { name: "Trybl Go backend", detail: "ranked recommendations returned to the product" },
            ],
          },
        ],
        notes: [
          "Concurrency locks prevent overlapping batch work from producing duplicate or conflicting results.",
          "Timeouts, bounded retries, and exponential backoff isolate transient failures at the service boundary.",
        ],
      },
    },
  },
  {
    slug: "publisher-accounting-system",
    title: "Publisher Accounting System",
    description:
      "Full-stack accounting product that automates sales tracking and royalty payouts, replacing spreadsheet workflows.",
    longDescription:
      "A Next.js and TypeScript platform for publishers to model books, authors, sales, and royalties with a normalized PostgreSQL schema via Prisma. The app uses server-rendered tables with URL-driven state and server mutations for refresh-safe caching. Infrastructure includes Docker, Nginx, GitHub Actions CI/CD to QA and production, and Vitest for confidence in changes.",
    categories: ["Full Stack"],
    stack: ["TypeScript", "Next.js", "Prisma", "PostgreSQL", "Docker", "Nginx", "Vitest"],
    image: PublisherAccountingSystemImage,
    featured: true,
    role: "Full-stack developer",
    timeline: "2026 — Present",
    highlights: [
      "Replaced manual spreadsheets with automated sales and royalty tracking",
      "Deployed with Docker, Nginx, and GitHub Actions to QA and production",
      "Designed normalized PostgreSQL schema (books, authors, sales, royalties) with Prisma",
      "Server-rendered tables with URL state and server-side mutations for reliable caching",
    ],
    caseStudy: {
      context:
        "Publishers were tracking sales and author royalties in spreadsheets, where one dragged formula quietly pays someone the wrong amount. The system models books, authors, sales, and royalty terms directly so payouts are computed from the underlying rows instead of maintained by hand.",
      constraints: [
        "Money math has to be reproducible: every payout should be traceable back to the sales that produced it.",
        "The people using this live in tables — filtering, sorting, and sending someone a link to a view matters more than visual flourish.",
        "A small operations team means deploys and QA have to be automated, not ceremonial.",
      ],
      decisions: [
        {
          decision: "Normalized schema (books, authors, sales, royalties) managed with Prisma migrations",
          why: "Royalty terms are relational by nature, and normalization keeps every payout derivable rather than stored as a guess.",
          tradeoff: "More joins per view, so reporting queries need deliberate indexing instead of denormalized shortcuts.",
        },
        {
          decision: "Server-rendered tables with state in the URL instead of client-side table state",
          why: "Every view is shareable and refresh-safe, and caching behaves predictably because the URL is the query.",
          tradeoff: "Each filter is a round trip, which makes query performance the actual UX budget.",
        },
        {
          decision: "Server mutations rather than a hand-rolled client API layer",
          why: "Validation and cache revalidation live in one place, next to the data they touch.",
          tradeoff: "Optimistic and offline interactions are harder than they would be with a client-side store.",
        },
        {
          decision: "Docker and Nginx behind GitHub Actions, deploying to QA before production",
          why: "Accounting changes deserve a rehearsal environment with real-shaped data before they touch payouts.",
          tradeoff: "Real infrastructure to maintain for a product that could have shipped straight to one box.",
        },
        {
          decision: "Vitest coverage aimed at the royalty calculations",
          why: "The calculation is the product; a regression there is not a bug report, it is a wrong payment.",
          tradeoff: "Relational fixtures take real effort to set up and keep meaningful.",
        },
      ],
      results: [
        { metric: "Payout workflow", value: "Automated", note: "replaced manual spreadsheet tracking" },
        { metric: "Environments", value: "QA + production", note: "GitHub Actions pipeline" },
        { metric: "Schema", value: "Normalized + migrated", note: "books · authors · sales · royalties" },
        { metric: "Confidence", value: "Vitest on payout math" },
      ],
      nextTime:
        "I would make an audit trail a first-class table from the beginning. The numbers are right, but \"who changed which royalty rate, and when\" should be a queryable record rather than something reconstructed after the fact.",
      architecture: {
        tiers: [
          {
            label: "Interface",
            nodes: [{ name: "Next.js App Router", detail: "server-rendered tables, URL-driven state" }],
          },
          {
            label: "Application",
            nodes: [{ name: "Server mutations", detail: "validation + cache revalidation in one place" }],
          },
          {
            label: "Data",
            nodes: [{ name: "PostgreSQL via Prisma", detail: "books · authors · sales · royalties" }],
          },
          {
            label: "Delivery",
            nodes: [
              { name: "Docker + Nginx", detail: "reverse proxy, containerized app" },
              { name: "GitHub Actions", detail: "CI to QA, then production" },
              { name: "Vitest", detail: "royalty calculations under test" },
            ],
          },
        ],
      },
    },
  },
  {
    slug: "smart-basketball-game",
    title: "Smart Basketball Game",
    description:
      "FPGA arcade basketball game with custom pipelined CPU, I²C color sensing, VGA output, and MIPS assembly game logic.",
    longDescription:
      "A hardware–software capstone that combines digital design and computer architecture. The system includes a custom 16-bit, 100MHz pipelined RISC CPU with memory-mapped I/O, a Verilog FSM and I²C driver for a rim-mounted RGB sensor, VGA display timing, and game logic written in MIPS assembly running on the custom ISA.",
    categories: ["Embedded Systems"],
    stack: ["Verilog", "FPGA", "Assembly", "I²C", "VGA", "Computer architecture"],
    image: smartBasketballCover,
    coverVideo: smartBasketballVideo,
    featured: true,
    role: "Designer & implementer",
    timeline: "2025",
    highlights: [
      "Integrated sensors, buttons, and VGA for real-time arcade gameplay",
      "Custom I²C driver and FSM in Verilog for a rim-mounted RGB color sensor",
      "16-bit 100MHz pipelined CPU with custom RISC ISA and memory-mapped I/O",
      "Game logic in MIPS assembly: scoring, timing, and display control",
    ],
    caseStudy: {
      context:
        "An arcade basketball game that refused the convenient path: instead of running game logic on a soft core or a microcontroller, I designed the processor it runs on. A rim-mounted color sensor detects made shots, the custom CPU runs the game, and a VGA generator drives the display.",
      constraints: [
        "VGA timing cannot wait on the game loop, and the color sensor runs on its own I²C clock — three time domains that all have to stay honest.",
        "No operating system and no libraries: memory-mapped I/O is the only interface between hardware and game code.",
        "FPGA fabric and a 100 MHz clock set a hard ceiling, so every stage of the pipeline has to fit the timing budget.",
      ],
      decisions: [
        {
          decision: "A custom 16-bit RISC ISA and pipelined core instead of an off-the-shelf soft core",
          why: "The point was to understand the whole machine, and a narrow instruction set keeps decode and hazard logic tractable.",
          tradeoff: "No toolchain comes with it: the game is hand-written assembly, and any bug might live in the hardware rather than the code.",
        },
        {
          decision: "Memory-mapped I/O for sensor, buttons, and video",
          why: "One uniform interface for every peripheral, with no special-purpose instructions polluting the ISA.",
          tradeoff: "Address decode logic and access timing have to be right or the pipeline stalls on a peripheral read.",
        },
        {
          decision: "A dedicated Verilog FSM for the I²C driver rather than bit-banging from software",
          why: "Sensor protocol timing shouldn't depend on where the game loop happens to be.",
          tradeoff: "More hardware to verify, and debugging moves from print statements to waveforms.",
        },
        {
          decision: "A VGA timing generator independent of game state",
          why: "The display stays stable whatever the game is doing, which makes visual glitches a real signal instead of noise.",
          tradeoff: "Access to display memory has to be shared deliberately between the generator and the CPU.",
        },
      ],
      results: [
        { metric: "Processor", value: "16-bit, 100 MHz", note: "custom pipelined RISC ISA" },
        { metric: "Peripherals", value: "I²C sensor · buttons · VGA", note: "all memory-mapped" },
        { metric: "Game logic", value: "Assembly on the custom ISA" },
        { metric: "Outcome", value: "Playable end to end", note: "sensor to scoreboard" },
      ],
      nextTime:
        "I would write the assembler and a golden-model simulator before writing the game. Hand-assembling turned a seconds-long debug loop into a minutes-long one, and a simulator would have told me immediately whether a bug was in the silicon or the software.",
      architecture: {
        tiers: [
          {
            label: "Physical",
            nodes: [
              { name: "Rim RGB sensor", detail: "I²C, detects made shots" },
              { name: "Player buttons" },
              { name: "VGA display" },
            ],
          },
          {
            label: "Verilog logic",
            nodes: [
              { name: "I²C driver FSM", detail: "protocol timing in hardware" },
              { name: "VGA timing generator", detail: "independent of game state" },
              { name: "I/O address decode", detail: "memory-mapped peripherals" },
            ],
          },
          {
            label: "Core",
            nodes: [{ name: "Custom 16-bit RISC CPU", detail: "pipelined, 100 MHz, memory-mapped I/O" }],
          },
          {
            label: "Software",
            nodes: [{ name: "Game logic in assembly", detail: "scoring · timing · display control" }],
          },
        ],
      },
    },
  },
  {
    slug: "robotic-golf-arm",
    title: "Robotic Golf Arm",
    description:
      "A ROS 2 robotic putting system that uses computer vision and motion planning to sink shots from varied ball positions.",
    longDescription:
      "A simulated autonomous putting system for a Kinova Gen3 Lite 6-DOF arm. An OpenCV perception node locates the ball, projects its image coordinates into the world, and sends the ball-to-hole geometry to a MoveIt 2 trajectory planner that aligns the putter and executes a speed-scaled Cartesian stroke in Gazebo.",
    categories: ["Embedded Systems"],
    stack: ["ROS 2", "Python", "OpenCV", "MoveIt 2", "Gazebo", "Docker"],
    image: roboticGolfArmCover,
    coverVideo: roboticGolfArmVideo,
    role: "Designer & developer",
    timeline: "Completed",
    highlights: [
      "Built an HSV-based vision pipeline that detects the ball and converts camera pixels into world coordinates",
      "Planned joint and Cartesian motion for a Kinova Gen3 Lite arm, including gripper control and collision objects",
      "Aligned the putter with the ball-to-hole vector and generated velocity-scaled Cartesian putting strokes",
      "Modeled impact and rolling friction to estimate required ball speed, club speed, angular velocity, and torque",
    ],
    details: [
      {
        title: "Perception to motion",
        content:
          "The camera node filters frames in HSV space, rejects small contours, finds the ball centroid, and publishes the resulting world position and shot vector to the planner. The motion node uses that geometry to orient the putter, approach the ball, and execute the stroke.",
      },
      {
        title: "Simulation environment",
        content:
          "A ROS 2 launch system assembles the arm, gripper, camera, golf green, ball, and custom putter models across Gazebo and RViz, with ros_gz_bridge carrying camera data into the perception pipeline.",
      },
    ],
  },
  {
    slug: "dukehub-lite",
    title: "DukeHub Lite",
    description:
      "A cross-platform course discovery and schedule-planning app for Duke students, powered by Duke APIs and NetID sign-in.",
    longDescription:
      "DukeHub Lite is an Expo and React Native mobile app for browsing Duke courses, inspecting sections, saving favorites, and building conflict-free schedules. It integrates Duke Streamer curriculum data and uses a small Express service for the Duke OAuth authorization-code exchange and app sessions.",
    categories: ["Mobile"],
    stack: ["React Native", "Expo", "TypeScript", "Node.js", "Express", "OAuth/OIDC", "React Native Maps"],
    image: dukeHubLiteCover,
    imageFit: "contain",
    role: "Mobile developer",
    timeline: "Completed",
    highlights: [
      "Integrated Duke Streamer curriculum APIs for course browsing, subject filters, term data, and section details",
      "Built a deterministic schedule generator that pairs linked lecture and lab sections and diagnoses meeting conflicts",
      "Kept OAuth client credentials server-side while storing mobile sessions in Expo SecureStore",
      "Added recurring native-calendar export and classroom maps with Duke building lookup and navigation deep links",
    ],
    details: [
      {
        title: "Schedule planning",
        content:
          "Students can save planned courses, generate conflict-free section combinations, preview alternatives, and apply a selected schedule. The planner respects association numbers between course components and records overlap diagnostics when combinations fail.",
      },
      {
        title: "Mobile persistence and maps",
        content:
          "Favorites, planned courses, and selected sections persist through AsyncStorage. Classroom views combine campus building hints, device location and reverse geocoding with standard or satellite maps and native Apple or Google Maps links.",
      },
    ],
  },
  {
    slug: "pup-soap-dispenser",
    title: "P.U.P. (Piling Up Powder)",
    description:
      "An embedded system designed to automate the dispensing of powdered soap for lab testing.",
    longDescription:
      "P.U.P. is an embedded automation system built to dispense powdered soap consistently for a laboratory testing workflow.",
    categories: ["Embedded Systems"],
    stack: ["Embedded Systems", "Automation", "Sensors"],
    image: pupCover,
    coverVideo: pupDemoOne,
    videos: [
      { src: pupDemoTwo, caption: "A second view of the P.U.P. dispensing mechanism in action." },
    ],
    role: "Embedded systems developer",
    timeline: "Completed",
    highlights: [
      "Automated a repetitive material-dispensing workflow",
      "Designed for consistent operation in a lab-testing environment",
      "Integrated embedded control with a physical dispensing mechanism",
    ],
  },
  {
    slug: "ai-desk-assistant",
    title: "AI Desk Assistant",
    description:
      "A physical AI companion with voice, vision, task memory, timers, presence sensing, and servo control.",
    longDescription:
      "I built a full-stack IoT desk assistant around a StackChan robot, native ESP-IDF firmware, and a Raspberry Pi backend. The robot uses a FastAPI service and authenticated device messaging to coordinate touch, display, microphone, speaker, camera, PIR motion, and servo hardware. OpenAI handles voice and requested image understanding, while an in-process MCP server exposes bounded tools for timers, persistent tasks, focus sessions, desk-light control, camera movement, and live motion status.",
    categories: ["Full Stack", "Embedded Systems"],
    stack: ["Python", "FastAPI", "Raspberry Pi", "ESP-IDF", "C", "WebSockets", "OpenAI", "MCP"],
    image: aiDeskAssistantCover,
    imageFit: "contain",
    coverVideo: aiDeskAssistantArrival,
    role: "Full-stack & embedded systems engineer",
    timeline: "2026 — Present",
    status: "In progress",
    highlights: [
      "Built the end-to-end voice loop across native ESP-IDF firmware, a Raspberry Pi backend, and OpenAI",
      "Validated device messaging, touch/display, microphone/speaker playback, encrypted audio echo, and repeated cloud voice exchanges on hardware",
      "Added MCP tools for timers, persistent tasks, focus sessions, desk-light control, camera operations, and PIR motion status",
      "Designed bounded companion behavior with quiet hours, cooldowns, cancellation, motion limits, and explicit camera or microphone activation",
    ],
    images: [
      {
        src: aiDeskAssistantArchitecture,
        alt: "StackChan, Raspberry Pi, and OpenAI system architecture",
        caption:
          "The ESP32-S3 handles the physical interface, the Raspberry Pi owns state and bounded tools, and cloud services provide voice and requested vision.",
      },
      {
        src: aiDeskAssistantVoiceTask,
        alt: "Using StackChan's touch interface during a voice task-memory demo",
        caption:
          "Push-to-talk voice interaction can create, recall, and complete tasks stored by the Raspberry Pi backend.",
      },
      {
        src: aiDeskAssistantFocus,
        alt: "AI desk assistant focus-session phone reminder demo",
        caption:
          "An opt-in focus session uses fresh camera checks and bounded policy before issuing a phone-use reminder.",
      },
    ],
    repoUrl: "https://github.com/ajbull04/ECE-COMPSCI-655/tree/main/final_project",
    caseStudy: {
      context:
        "The goal was to turn a StackChan robot into a useful desk companion instead of a thin voice-demo wrapper. The system has to coordinate real sensors and actuators, preserve state across conversations, and expose useful actions without allowing cloud latency or model output to directly control hardware.",
      constraints: [
        "The ESP32-S3 owns real-time display, touch, audio, camera, PIR, and servo behavior while a Raspberry Pi owns application state and cloud integration.",
        "Microphone, speaker, camera, and head movement share limited device resources and must not execute conflicting work concurrently.",
        "Network and cloud calls can fail or arrive late, so device commands require authentication, acknowledgment, deadlines, and explicit failure states.",
        "Camera, microphone, and motion features need privacy and safety limits: no automatic recording, identity recognition, continuous tracking, or unbounded movement.",
      ],
      decisions: [
        {
          decision: "Split native device firmware from the Raspberry Pi application backend",
          why: "ESP-IDF keeps timing-sensitive hardware behavior local, while Python and FastAPI provide a safer environment for persistence, orchestration, and cloud APIs.",
          tradeoff: "The split creates a distributed system inside the robot, so protocol compatibility and device state have to be managed explicitly.",
        },
        {
          decision: "Require authenticated commands and physical acknowledgments",
          why: "A command is not treated as complete until the robot reports its result, preventing the backend from claiming a face, servo, or audio action that never happened.",
          tradeoff: "Acknowledgment tracking adds state, timeouts, and reconnect behavior to otherwise simple device calls.",
        },
        {
          decision: "Expose assistant actions through a constrained MCP tool layer",
          why: "Timers, task memory, lamp control, camera requests, and motion reads remain typed operations with validation instead of arbitrary model-generated device instructions.",
          tradeoff: "Every new capability needs a deliberately designed schema, policy, and failure path before the assistant can use it.",
        },
        {
          decision: "Keep initiative bounded by local policy",
          why: "Quiet hours, focus state, dismissal, cooldowns, recent engagement, and hardware freshness determine whether the companion may react or speak before any cloud generation begins.",
          tradeoff: "The assistant is intentionally less spontaneous, but its behavior is more predictable and respectful of the user.",
        },
      ],
      results: [
        { metric: "Voice loop", value: "Hardware validated", note: "touch · microphone · cloud response · speaker" },
        { metric: "Physical actions", value: "Timers + lamp + PIR", note: "tested through the mounted robot hardware" },
        { metric: "Task memory", value: "Persistent", note: "SQLite-backed MCP tools with active and completed state" },
        { metric: "Device protocol", value: "Authenticated + acknowledged", note: "bounded commands, heartbeats, and explicit results" },
      ],
      nextTime:
        "The next iteration would complete staged camera and companion-motion verification, add automatic service recovery on the Pi, and instrument end-to-end latency across speech, tool execution, hardware acknowledgment, and playback.",
      architecture: {
        tiers: [
          {
            label: "Physical interface",
            nodes: [
              { name: "StackChan", detail: "touch · display · microphone · speaker · camera · head servos" },
              { name: "External hardware", detail: "PIR presence sensor · desk-light servo" },
            ],
          },
          {
            label: "Native firmware",
            nodes: [
              { name: "ESP-IDF on ESP32-S3", detail: "device state · audio ownership · display · sensors · actuators" },
              { name: "Authenticated device protocol", detail: "events · commands · acknowledgments · heartbeat" },
            ],
          },
          {
            label: "Raspberry Pi backend",
            nodes: [
              { name: "FastAPI", detail: "device registry · orchestration · HTTPS and WebSocket endpoints" },
              { name: "Persistent state", detail: "tasks · timers · companion settings · cooldowns" },
              { name: "MCP server", detail: "validated assistant tools for software and hardware actions" },
            ],
          },
          {
            label: "AI services",
            nodes: [
              { name: "OpenAI voice", detail: "speech interaction and tool selection" },
              { name: "Requested vision", detail: "fresh snapshots with structured, bounded results" },
            ],
          },
        ],
        notes: [
          "Direct interaction remains push-to-talk; camera and microphone data are not collected automatically.",
          "The project distinguishes hardware-validated paths from camera and companion behaviors still awaiting staged physical verification.",
        ],
      },
    },
  },
  {
    slug: "java-computer-game",
    title: "NC By Train",
    description:
      "A Java train-route strategy game where players compete against deterministic computer opponents.",
    longDescription:
      "NC By Train is a route-building board game centered on collecting cards, claiming rail connections, completing hidden destinations, and competing for the longest path. Its design separates shared game models from player, referee, strategy, tournament, and observer components.",
    categories: ["Full Stack"],
    stack: ["Java", "Strategy Pattern", "JSON", "Game Development", "Computer Opponents"],
    image: ncByTrainCover,
    role: "Game developer",
    timeline: "Completed",
    highlights: [
      "Modeled a train-route game with cards, rails, destinations, route acquisition, endgame rules, and scoring",
      "Designed deterministic Hold-10 and Buy-Now computer strategies with stable tie-breaking behavior",
      "Separated player and referee protocols from game models and pluggable strategy implementations",
      "Specified JSON integration harnesses, dynamic strategy loading, and referee isolation for invalid or timed-out players",
    ],
    details: [
      {
        title: "Computer strategies",
        content:
          "Hold-10 collects cards until it has ten before attempting a connection, while Buy-Now purchases an available route as soon as it can. Deterministic destination and connection ordering makes both strategies repeatable and testable.",
      },
      {
        title: "Rules and scoring",
        content:
          "Players draw colored cards or acquire matching routes, score claimed segments and completed destinations, lose points for missed destinations, and compete for a longest-path bonus at the end of the game.",
      },
    ],
  },
  {
    slug: "dinosaur-robot",
    title: "Dinosaur Robot",
    description:
      "An autonomous dinosaur robot that follows a marked course, finds a hidden magnet, and exchanges game scores over XBee.",
    longDescription:
      "An Arduino-based dinosaur robot built for an interactive team game. Three QTI reflectance sensors guide it along a marked course, an analog Hall-effect sensor identifies a hidden magnetic target, and XBee wireless serial links the teams before the robot announces the result with light, motion, sound, and an onboard display.",
    categories: ["Embedded Systems"],
    stack: ["Arduino", "C++", "QTI Sensors", "Hall-effect Sensor", "XBee", "Servo Control"],
    image: dinosaurRobotCover,
    videos: [
      { src: dinosaurRobotVideo, caption: "The dinosaur robot navigating its marked course." },
    ],
    role: "Embedded systems developer",
    timeline: "",
    highlights: [
      "Converted three QTI reflectance readings into a compact sensor state for left, right, and straight line-following control",
      "Counted course markers and calculated magnetic flux to detect and report the hidden magnet's location",
      "Received four team scores over XBee serial, evaluated winners and ties, and broadcast the result",
      "Coordinated continuous-rotation servos, RGB feedback, a serial display, and a 30-note animated roar sequence",
    ],
    details: [
      {
        title: "Autonomous control",
        content:
          "The controller digitizes the three reflectance sensors into a three-bit state and maps each pattern to a steering response. Course hash marks provide progress checkpoints while the Hall-effect threshold captures the target location.",
      },
      {
        title: "Game feedback",
        content:
          "RGB colors communicate sensing and wireless states, the display reports location and scores, and the final routine combines turning, flashing, and a sequenced sound effect to give the robot a playful dinosaur personality.",
      },
    ],
  },
];

export const getFeaturedProjects = (): Project[] => projects.filter((p) => p.featured);

export const filterProjectsByCategories = (selected: ProjectCategory[]): Project[] => {
  if (selected.length === 0) return projects;
  return projects.filter((p) => p.categories.some((c) => selected.includes(c)));
};

export default projects;
