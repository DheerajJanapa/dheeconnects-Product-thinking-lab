// Frameworks data — 8 reusable PM frameworks
// Ready for Supabase query swap

export const FRAMEWORKS = [
  {
    id: 1, icon: "🎯", title: "RICE Prioritisation",
    desc: "Score features by Reach, Impact, Confidence, and Effort to make defensible prioritisation decisions.",
    tag: "Prioritisation",
    ptls: ["#07 Swiggy Ads", "#04 AI Search"],
    steps: [
      "Define Reach: users affected per period",
      "Define Impact: effect size (0.5–3×)",
      "Define Confidence: certainty % (0–100)",
      "Define Effort: person-months",
      "Score: (R × I × C) / E",
    ],
  },
  {
    id: 2, icon: "⭐", title: "North Star Metrics",
    desc: "Identify the single metric that best captures the core value your product delivers to users.",
    tag: "Metrics Design",
    ptls: ["#01 Shorts Trap", "#11 Retention Loops"],
    steps: [
      "Define what value your product creates",
      "Pick the metric capturing that value",
      "Check: does optimising this always mean users are better off?",
      "Align sub-metrics as leading indicators",
    ],
  },
  {
    id: 3, icon: "🔍", title: "Root Cause Analysis",
    desc: "A structured 5-Why technique to find the real cause of a problem — not just the surface symptom.",
    tag: "Problem Solving",
    ptls: ["#03 Driver Supply", "#08 Demand Forecasting"],
    steps: [
      "State the problem precisely with numbers",
      "Ask Why until you reach a controllable root cause",
      "Test: would fixing this actually solve the original problem?",
      "Design the solution at root level, not symptom level",
    ],
  },
  {
    id: 4, icon: "🔄", title: "Retention Loop Design",
    desc: "Map trigger, action, variable reward, and investment before designing any engagement feature.",
    tag: "Retention",
    ptls: ["#05 Netflix Decay", "#11 Retention Loops"],
    steps: [
      "Define the Trigger: what brings users back?",
      "Define Variable Reward: unpredictable is more addictive",
      "Design Investment: what makes leaving costly?",
      "Check: does the loop strengthen over time?",
    ],
  },
  {
    id: 5, icon: "🌀", title: "Marketplace Flywheel",
    desc: "Map supply-demand-trust flywheel in any marketplace. Identify the weakest link and highest-leverage intervention.",
    tag: "Marketplace",
    ptls: ["#03 Driver Supply", "#02 Dark Store"],
    steps: [
      "Map supply side: who are providers and what motivates them?",
      "Map demand side: what do consumers want?",
      "Identify the trust layer",
      "Find the weakest link in the flywheel",
      "Design interventions at the weakest link first",
    ],
  },
  {
    id: 6, icon: "💰", title: "Unit Economics Framework",
    desc: "Calculate and stress-test LTV, CAC, contribution margin, and payback period for any product.",
    tag: "Unit Economics",
    ptls: ["#02 Dark Store", "#09 Creator Gap"],
    steps: [
      "Revenue per Unit: AOV × margin %",
      "Variable Cost per Unit: delivery, packaging",
      "Contribution Margin: Revenue − Variable Cost",
      "Fixed Cost allocation per unit",
      "Break-even volume: Fixed Cost / CM",
      "Payback Period: CAC / monthly CM per customer",
    ],
  },
  {
    id: 7, icon: "🧪", title: "Experiment Design",
    desc: "Design valid A/B tests with clear hypotheses, guardrail metrics, and minimum detectable effects.",
    tag: "Experimentation",
    ptls: ["#04 AI Search", "#07 Swiggy Ads"],
    steps: [
      "Write the hypothesis with a measurable outcome",
      "Define primary metric and guardrail metrics",
      "Calculate MDE and required sample size",
      "Set experiment duration (account for novelty effects)",
      "Define success criteria before starting",
    ],
  },
  {
    id: 8, icon: "🤖", title: "AI Product Evaluation",
    desc: "Structured framework to evaluate, design, and critique AI-powered product features.",
    tag: "AI Products",
    ptls: ["#04 AI Search", "#12 AI PM Copilot"],
    steps: [
      "Data Quality: fresh, diverse, representative?",
      "Latency: fast enough for the UX?",
      "Confidence Threshold: what happens when uncertain?",
      "Failure Mode Design: how does it fail gracefully?",
      "Trust Layer: do users know AI is involved?",
      "Feedback Loop: how does the model improve?",
    ],
  },
];
