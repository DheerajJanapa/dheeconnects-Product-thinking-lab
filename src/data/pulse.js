// Pulse feed data — live activity stream
// Ready for Supabase real-time subscription swap

export const PULSE_ALL = [
  {
    id: 1, cat: "New PTL Drop", icon: "🧪", color: "var(--or)", bg: "var(--or-d)",
    title: "PTL #04 — AI Search on Zomato",
    sub: "Mood-based intent search, LLM architecture layers, and CVR impact modelling.",
    time: "2 hrs ago", cta: "Read now", ptlId: 4, featured: true,
  },
  {
    id: 2, cat: "Session Announced", icon: "📅", color: "var(--gn)", bg: "var(--gn-d)",
    title: "Live Teardown: Blinkit Unit Economics",
    sub: "A live deconstruction of the dark store model. Limited to 30 seats.",
    time: "6 hrs ago", cta: "Register", expTab: "upcoming", isLive: false,
  },
  {
    id: 3, cat: "YouTube Release", icon: "▶️", color: "var(--re)", bg: "var(--re-d)",
    title: "PTL #02 — Dark Store Dilemma (Video)",
    sub: "Full breakdown of Blinkit's unit economics. 18 mins of dense PM content.",
    time: "1 day ago", cta: "Watch",
  },
  {
    id: 4, cat: "Community Poll", icon: "🗳️", color: "var(--pu)", bg: "var(--pu-d)",
    title: "What should PTL #13 cover?",
    sub: "Vote for the next case study.",
    time: "2 days ago", cta: "Vote", isPoll: true,
    opts: [
      { label: "Meesho Social Commerce Flywheel", pct: 38 },
      { label: "PhonePe Credit Launch Strategy", pct: 27 },
      { label: "CRED Gamification Mechanics", pct: 21 },
      { label: "Uber Pool Pricing Redesign", pct: 14 },
    ],
  },
  {
    id: 5, cat: "Framework Released", icon: "🏆", color: "var(--or)", bg: "var(--or-d)",
    title: "New: Marketplace Flywheel Template",
    sub: "A structured template to map supply, demand, and trust loops in any marketplace.",
    time: "3 days ago", cta: "Use framework", fwId: 5,
  },
  {
    id: 6, cat: "Podcast Clip", icon: "🎙️", color: "var(--bl)", bg: "var(--bl-d)",
    title: "Systems Thinking in Product — EP 03",
    sub: "How to map incentive structures before writing a single feature spec.",
    time: "4 days ago", cta: "Listen",
  },
  {
    id: 7, cat: "Session Replay", icon: "🔁", color: "var(--bl)", bg: "var(--bl-d)",
    title: "Creator Economy Deep Dive — Replay",
    sub: "Recording + slides from last month's 90-min live session now available.",
    time: "5 days ago", cta: "Watch replay",
  },
  {
    id: 8, cat: "Top Insight", icon: "💡", color: "var(--gn)", bg: "var(--gn-d)",
    title: "Demand Shaping vs Demand Serving",
    sub: "Why quick commerce apps should stop reacting to demand and start shaping it.",
    time: "6 days ago", cta: "Read thread",
  },
];
