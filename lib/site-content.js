export const navigation = [
  { label: "Demo", href: "#demo" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Toolkit", href: "#toolkit" },
  { label: "Solutions", href: "#solutions" },
  { label: "Trust", href: "#trust" },
];

export const heroStats = [
  { value: "92%", label: "Noise attenuation" },
  { value: "<10ms", label: "Pipeline latency" },
  { value: "24/7", label: "Production readiness" },
];

export const capabilities = [
  {
    title: "Noise Reduction",
    description: "Suppresses broadband and non-stationary noise while preserving vocal detail.",
  },
  {
    title: "Echo Cancellation",
    description: "Controls room reflections and speaker-loop echo for cleaner communication.",
  },
  {
    title: "Voice Clarity Boost",
    description: "Improves intelligibility and articulation across low-quality microphones.",
  },
  {
    title: "Real-time Processing",
    description: "Optimized for streaming, telephony, gaming, and live production chains.",
  },
  {
    title: "Adaptive DSP",
    description: "Balances suppression depth, spectral balance, and vocal naturalness dynamically.",
  },
  {
    title: "Model + Rule Hybrid",
    description: "Combines learned inference and deterministic audio controls for stability.",
  },
];

export const toolkit = [
  {
    step: "01",
    title: "Signal Profiling",
    description: "Capture room conditions, speaker traits, and background signatures before tuning.",
  },
  {
    step: "02",
    title: "Processing Strategy",
    description: "Set gain structure, denoise depth, EQ contour, and dynamic control per scenario.",
  },
  {
    step: "03",
    title: "Quality Validation",
    description: "Review clarity, latency, and artifact balance using repeatable evaluation presets.",
  },
];

export const solutions = [
  {
    title: "Podcast Production",
    description: "Deliver consistent voice presence, cleaner edits, and faster post-production cycles.",
    tags: ["Voice polish", "Room cleanup", "Delivery consistency"],
  },
  {
    title: "Call Center Optimization",
    description: "Reduce noise fatigue and improve speech recognition accuracy in dense environments.",
    tags: ["Telephony", "Low latency", "Agent clarity"],
  },
  {
    title: "Gaming & Streaming",
    description: "Keep team voice intelligible under keyboard, fan, and ambient noise pressure.",
    tags: ["Live comms", "Streaming", "Competitive voice"],
  },
];

export const proofPoints = [
  {
    title: "Production-ready pipeline",
    description: "Designed for stable runtime behavior across consumer and professional input chains.",
  },
  {
    title: "Measured performance",
    description: "Built around latency, consistency, and artifact control targets instead of vague claims.",
  },
  {
    title: "Flexible integration",
    description: "Suitable for website demos, SDK packaging, or API delivery in downstream products.",
  },
];

export const waveformSets = {
  before: [32, 68, 24, 78, 48, 86, 34, 70, 27, 82, 44, 74, 53, 88, 39, 75, 31, 67, 28, 81, 43, 73, 36, 69],
  after: [18, 34, 20, 42, 30, 45, 24, 40, 19, 38, 22, 36, 27, 44, 21, 37, 18, 33, 17, 39, 20, 35, 21, 34],
};
