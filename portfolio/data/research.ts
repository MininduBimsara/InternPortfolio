// portfolio/data/research.ts

export interface Contribution {
  label: string;
  subtitle: string;
  metric: {
    value: string;
    label: string;
  };
  description: string;
  findings: string[];
}

export interface ResearchItem {
  id: number;
  title: string;
  affiliation: string;
  period: string;
  status: string;
  statusColor: "cyan" | "purple";
  badge: string;
  contributions: Contribution[];
  tech: string[];
}

export const researchData: ResearchItem[] = [
  {
    id: 1,
    title:
      "An Agentic Generative AI Framework for Industrial Predictive Maintenance: Physics-Aware Anomaly Detection with Multimodal RAG",
    affiliation: "IEEE IES Generative AI Challenge 2026",
    period: "Mar 2026 – Jun 2026",
    status: "Completed",
    statusColor: "cyan",
    badge: "Presented at IEEE IRAI 2026, La Trobe University, Melbourne (3 Sep 2026)",
    contributions: [
      {
        label: "Anomaly Detection Engine",
        subtitle: "Per-asset dual-architecture autoencoders",
        metric: { value: "90.15%", label: "Detection precision" },
        description:
          "Per-machine Dense and LSTM autoencoders trained exclusively on nominal sensor data. A physics-aware hybrid confidence layer fuses reconstruction error with manufacturer-specified operational constraints, temporal trend reinforcement, and EMI spike suppression — reducing false positives to 3.35% FPR versus 12–15% for SCADA baselines.",
        findings: [
          "Dense Autoencoder (5→32→16→32→5) for point anomaly detection via MSE reconstruction",
          "LSTM Autoencoder (64-unit, 10×5 windows) for temporal drift characterisation",
          "183× MSE separation ratio between nominal and fault states confirms robust latent-space discriminability",
          "3.35% FPR — outperforming SCADA rule-based thresholds by 4× on the same sensor suite",
        ],
      },
      {
        label: "6-Node LangGraph Pipeline",
        subtitle: "Multi-agent diagnostic reasoning DAG",
        metric: { value: "~6.8 s", label: "Fault-to-procedure" },
        description:
          "A six-node LangGraph DAG with shared immutable state for full audit traceability. Sensor Analyst, AI Validation Engineer, Diagnostic Classifier, Knowledge Retriever, Execution Strategist, and Safety Critic operate sequentially — with a bounded two-retry refinement loop enforcing LOTO/PPE compliance before any procedure is surfaced to the operator.",
        findings: [
          "Neuro-symbolic validation integrates autoencoder scores, physics constraints, and LLM classification",
          "Safety Critic enforces LOTO/PPE compliance with deterministic fail-safe posture on exhaustion",
          "300× faster fault-to-procedure resolution versus 35-minute manual diagnostic baseline",
          "F1 > 0.71 across four heterogeneous asset types with only per-asset threshold recalibration",
        ],
      },
      {
        label: "Multimodal RAG Engine",
        subtitle: "GPT-4o Vision captioning + pgvector",
        metric: { value: "1536-dim", label: "Unified embed space" },
        description:
          "Document ingestion through four stages: YOLOv8/DocLayNet layout detection → GPT-4o Vision captioning of engineering schematics into domain prose → 500-token sliding-window chunking → indexing into PostgreSQL/pgvector. A unified 1536-dimensional embedding space enables cross-modal retrieval of text, tables, and diagrams without auxiliary visual indices.",
        findings: [
          "V4 pipeline: GPT-4o + Voronoi tessellation + Mobile SAM for agentic figure decomposition",
          "Dual-source retrieval: text/table chunks (top-3), image captions (top-3), historical resolutions (top-2)",
          "Five retrieval modes: SUMMARY, WIZARD, CLARIFICATION, EVALUATION, PROCEDURE",
          "Iterative V1→V4 evolution driven by observed production retrieval failures",
        ],
      },
      {
        label: "Institutional Intelligence",
        subtitle: "5-gate quality pipeline for org memory",
        metric: { value: "HITL", label: "Continuous learning" },
        description:
          "Resolved incidents traverse a five-gate quality pipeline before archival: Safety Critic approval → per-step AI verification → operator resolution confirmation → GPT-4o summarisation → vectorisation into pgvector interaction memory. Operator field expertise is captured into queryable organisational memory without model retraining.",
        findings: [
          "Bidirectional institutional learning validated via centrifugal pump impeller clearance experiment",
          "Operator-validated resolutions surface automatically alongside manufacturer manuals on recurrence",
          "Five quality gates prevent low-confidence or unresolved incidents from contaminating org memory",
          "Continuous improvement without model fine-tuning or retraining cycles",
        ],
      },
    ],
    tech: [
      "Python",
      "FastAPI",
      "LangGraph",
      "LangChain",
      "TensorFlow/Keras",
      "OpenAI GPT-4o",
      "PostgreSQL",
      "pgvector",
      "YOLOv8",
      "Mobile SAM",
      "Docker",
    ],
  },
  {
    id: 2,
    title:
      "A Multi-Agent AI Framework for Real-Time Flood Disaster Response Using Satellite Imagery and Geospatial Analysis",
    affiliation: "ZYNAPTRIX Team Research",
    period: "Apr 2026 – Aug 2026",
    status: "Completed",
    statusColor: "cyan",
    badge: "Poster presented — iPURSE 2026, Univ. of Peradeniya (21 Aug 2026)",
    contributions: [
      {
        label: "Multi-Agent Orchestration",
        subtitle: "CrewAI + Llama 3.2 reasoning backbone",
        metric: { value: "4", label: "Specialised agents" },
        description:
          "Four specialised agents orchestrated through CrewAI with a Llama 3.2 reasoning backbone, collectively performing 14 integrated response functions. Transforms fragmented GIS workflows into a unified, minutes-long autonomous operation accessible to non-expert first responders through a single natural-language interaction.",
        findings: [
          "Hazard detection agent: satellite damage classification and GeoJSON polygon generation",
          "Live-data agent: Open-Meteo precipitation → flood polygons → OSM road intersection via GeoPandas",
          "Routing agent: optimal hazard-avoidant evacuation paths via NetworkX shortest-path algorithms",
          "Complete flood situational reports produced end-to-end in under 60 seconds",
        ],
      },
      {
        label: "Vision–Language Model",
        subtitle: "Qwen2-VL-7B fine-tuned via LoRA",
        metric: { value: "<5 s", label: "Damage GeoJSON" },
        description:
          "Qwen2-VL-7B vision–language model fine-tuned via Low-Rank Adaptation on AMD Instinct MI300X GPU for satellite image damage classification. Generates damage-zone GeoJSON polygons from satellite captures in under five seconds per image — enabling precise, real-time flood extent mapping integrated directly into the multi-agent pipeline.",
        findings: [
          "LoRA fine-tuning on AMD Instinct MI300X GPU for compute-efficient domain adaptation",
          "Satellite image damage classification with GeoJSON polygon output in under 5 seconds",
          "Damage zones fed directly into GeoPandas for spatial road network impact assessment",
          "Caption-style outputs enable seamless integration with downstream text-based agents",
        ],
      },
      {
        label: "Geospatial Analytics",
        subtitle: "GeoPandas + OpenStreetMap + NetworkX",
        metric: { value: "<60 s", label: "Situational report" },
        description:
          "Live hourly precipitation from Open-Meteo API is converted into flood polygons and spatially intersected with OpenStreetMap road networks via GeoPandas to identify blocked segments. NetworkX computes topologically valid evacuation routes around dynamically computed flood zones, served through FastAPI to a Folium-powered Streamlit interface.",
        findings: [
          "Real-time flood polygon generation from hourly Open-Meteo API precipitation data",
          "Spatial intersection of flood zones with OSM networks to identify blocked road segments",
          "Offline-resilient mapping: road graphs cached, exported as self-contained HTML maps",
          "Multi-layer Folium map visualisation with damage, flood, and evacuation route overlays",
        ],
      },
      {
        label: "Emergency Response Modules",
        subtitle: "14 integrated response functions",
        metric: { value: "14", label: "Response functions" },
        description:
          "Beyond core analytics, supplementary modules deliver early warning alerts from precipitation thresholds, seven-day predictive flood forecasting, emergency shelter and supply-point localisation via Overpass API, crowd-sourced geotagged incident reporting, missing-person tracking, emergency SOS dispatching, and offline-resilient HTML map export for connectivity-degraded environments.",
        findings: [
          "Early warning system with configurable precipitation threshold alerting",
          "7-day predictive flood forecasting for proactive emergency resource pre-positioning",
          "Crowd-sourced geotagged incident reporting and missing-person tracking modules",
          "Emergency SOS dispatch and offline HTML map export for degraded connectivity environments",
        ],
      },
    ],
    tech: [
      "Python",
      "CrewAI",
      "Llama 3.2",
      "Qwen2-VL-7B",
      "LoRA",
      "FastAPI",
      "Streamlit",
      "Folium",
      "GeoPandas",
      "OSMnx",
      "NetworkX",
      "Open-Meteo API",
      "AMD MI300X",
      "Docker",
    ],
  },
  {
    id: 3,
    title:
      "Designing Disaster Early Warning Systems for Users with Cognitive Impairments",
    affiliation:
      "University of Kelaniya · Supervised by Dr. Anuradha Madugalla (Deakin) & Dr. Nalin Warnajith",
    period: "Mar 2026 – Present",
    status: "In Progress",
    statusColor: "purple",
    badge: "SENG 43216 Research Project",
    contributions: [
      {
        label: "Elicitation & Guidelines",
        subtitle: "Systematic review + participatory workshops",
        metric: { value: "WCAG 2.2", label: "Accessibility baseline" },
        description:
          "Systematic extraction of cognitive digital accessibility guidelines from major academic repositories (IEEE, ACM, Scopus) and WCAG 2.2 standards. Elicits primary user requirements through interactive participatory workshops with neurodivergent individuals (living with dementia, autism, MCI, or ADHD) and semi-structured interviews with domain experts.",
        findings: [
          "Extraction of 10 evidence-based cognitive accessibility design guidelines mapped to EWS features",
          "Motor forgiveness, sensory redundancy, and cognitive support identified as core design pillars",
          "Conducted participatory design workshops at partner hospital and treatment centers",
          "Validation of guidelines via interviews with accessibility specialists and cognitive psychologists",
        ],
      },
      {
        label: "Inclusive Requirements Engineering",
        subtitle: "Requirements catalog + persona creation",
        metric: { value: "10 Guidelines", label: "EWS feature mapping" },
        description:
          "Translates user insights and accessibility guidelines into functional and non-functional requirements. Organises specifications across five key dimensions (cognitive load, error tolerance, multimodal feedback, simplified navigation, and stress-responsive design) prioritized using the MoSCoW framework and mapped to 4-6 evidence-based personas.",
        findings: [
          "Organises requirements across 5 dimensions: cognitive load, error tolerance, multimodal feedback, navigation, and stress-response",
          "Applies MoSCoW prioritization with measurable criteria (e.g., minimum 16pt font, 44x44px touch targets)",
          "EWS mapping: flashing screens, audible sirens, simplified linear navigation, and large spaced controls",
          "4–6 evidence-based personas covering varying cognitive profiles and technical proficiencies",
        ],
      },
      {
        label: "Adaptive EWS Prototype",
        subtitle: "Figma + functional mobile MVP",
        metric: { value: "Dual-Stream", label: "Parallel development" },
        description:
          "Parallel design and development of a high-fidelity Figma prototype and a functional mobile MVP. Implements simplified linear navigation, multimodal alerts (visual, audio, haptic), error-tolerant interfaces, and offline-resilient capabilities. Features an iterative, impairment-specific adaptation approach where features are progressively tested and added for specific cognitive profiles.",
        findings: [
          "High-fidelity Figma prototypes and functional cross-platform mobile application development",
          "Implements offline-resilient alerts ensuring usability during network connectivity failures",
          "Iterative, impairment-specific development starting with a unified baseline accessibility version",
          "Features progressive adaptation loops to refine specific cognitive accommodations one-by-one",
        ],
      },
      {
        label: "Empirical User Validation",
        subtitle: "Controlled usability testing + expert walkthroughs",
        metric: { value: "N = 15-20", label: "Empirical cohort size" },
        description:
          "Empirical evaluation of the prototype with 15-20 participants in a controlled environment, tracking task success and error rates across core EWS scenarios like locating evacuation routes, acknowledging alerts, and contacting emergency services. Conducts expert persona-led cognitive walkthroughs to evaluate system usability under simulated emergency stress levels safely and ethically.",
        findings: [
          "Controlled usability testing with 15–20 participants across core EWS disaster scenarios",
          "Quantified system effectiveness using the industry-standard System Usability Scale (SUS) assessment",
          "Ethical stress evaluation via expert cognitive walkthroughs using persona-led simulations",
          "Synthesis of findings into a generalizable design guidelines framework and academic research paper",
        ],
      },
    ],
    tech: [
      "React Native",
      "TypeScript",
      "Expo",
      "Figma",
      "WCAG 2.2",
      "System Usability Scale",
      "Node.js",
      "Git",
    ],
  },
];

