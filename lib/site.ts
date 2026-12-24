export type Entry = {
  title: string;
  year: string;
  summary: string;
  href?: string;
  highlight?: string;
};

export type Collection = {
  id: string;
  title: string;
  entries: Entry[];
};

export const profile = {
  first: "Lionel",
  last: "Arce",
  title: "Software & research engineer",
  place: "Buenos Aires",
  subtitle: "Research and software engineering, self-improving AI agents and training language models.",
  email: "lioarce1@gmail.com",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Papers", href: "#papers" },
  { label: "Lab", href: "https://seriora.ai/" },
  { label: "GitHub", href: "https://github.com/lzvxck" },
  { label: "Email", href: `mailto:${profile.email}` },
];

export const work: Collection = {
  id: "work",
  title: "Work",
  entries: [
    {
      title: "Seri Desktop",
      year: "2026",
      summary:
        "A local-first desktop AI agent built with Tauri, Rust, and React. Use your own keys, subscriptions, or local models with no account.",
      href: "https://github.com/Seriora-Research/seri-desk",
    },
    {
      title: "Chainforge",
      year: "2026",
      summary: "A Go framework for agents. The core has no external dependencies, and it speaks MCP.",
      href: "https://github.com/lzvxck/chainforge",
    },
    {
      title: "GRPO",
      year: "2026",
      summary: "Post-training a 1.7B model with GRPO on GSM8K. Accuracy moved from 66.9% to 87.3%.",
      highlight: "87.3%",
    },
  ],
};

export const papers: Collection = {
  id: "papers",
  title: "Papers",
  entries: [
    {
      title: "Most Self-Improving LLM-Agent Papers Fail Two or More Evaluation Traps",
      year: "2026",
      summary: "39 of 41 papers fail two or more known eval traps.",
      href: "https://www.alphaxiv.org/abs/2609.self-improving-llm-agent-evaluation-audits",
    },
    {
      title: "The Plurality Paradox",
      year: "2026",
      summary: "When disagreement between providers stops working as an alarm.",
      href: "https://www.alphaxiv.org/abs/2610.plurality-paradox-multi-provider-oversight",
    },
    {
      title: "The Plausibility Trap",
      year: "2026",
      summary:
        "Past a reviewer's frontier, plausibility can make acceptance favor false claims. A pre-registered test did not find that reversal.",
      href: "https://www.alphaxiv.org/abs/2610.plausibility-trap-anti-informative-review",
    },
    {
      title: "A Machine-Checked Counterexample to Jaeger's Modular Orientation Conjecture for k = 3",
      year: "2026",
      summary:
        "A Lean 4 proof that a 12-edge-connected, 13-regular multigraph on 170 vertices has no modulo-7 orientation.",
      href: "https://www.alphaxiv.org/abs/2611.formal-proof-modular-orientation-counterexample",
    },
    {
      title: "Coevolution Has a Speed Limit",
      year: "2026",
      summary:
        "When AI uplift hits a skill ceiling, faster AI growth can bring earlier loss of unaided oversight. A pre-registered audit was inconclusive.",
      href: "https://www.alphaxiv.org/abs/2612.ai-uplift-capability-growth-oversight",
    },
    {
      title: "Recurrent-State Dynamics and Trust-Region Anchoring in Hybrid Linear-Attention LLMs Under RLVR",
      year: "2026",
      summary:
        "Across 29 RLVR runs, state anchoring cuts drift 10.5× to 13.7× and runs 16.3% faster than output KL. Stabilized low-LR training stops RULER forgetting.",
      href: "https://www.alphaxiv.org/abs/2612.recurrent-state-dynamics-trust-region-anchoring-hybrid-rlvr",
    },
  ],
};

export const labNotes = "https://seriora.ai/blog";
