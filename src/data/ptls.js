// PTL Data — 12 Product Thinking Lab case studies
// Structured for easy Supabase API swap: replace this array with an API call.

export const PTLS = [
  {
    id: 1, num: "#01", title: "The Shorts Trap",
    domain: "social-media", dL: "Social Media",
    lens: "growth", lL: "Growth",
    type: "growth-strategy", tL: "Growth Strategy",
    diff: "intermediate",
    insight: "Can short-form discovery actually drive long-form engagement — or does it cannibalize it?",
    date: "Dec 2024", rt: "8 min", badge: "featured", icon: "▶",
    typeColor: "var(--or)", typeBg: "var(--or-d)",
    problem: "YouTube Shorts drives 70B daily views. But does it pull users deeper into the platform, or train them to leave faster?",
    why: "YouTube's long-term monetisation depends on watch time on long-form content. If Shorts kills long-form intent, it's a strategic trap.",
    layout: "growth-strategy",
    sections: [
      { id: "context", label: "Context", content: "YouTube launched Shorts in 2021 to counter TikTok. 70B daily views by 2023 — massive scale. But the product team faces a core tension: Shorts drives acquisition but might suppress the very behaviour (long-form watching) that drives revenue per user." },
      {
        id: "lever", label: "The Growth Lever", type: "comparison", rows: [
          { aspect: "Format", shortForm: "Shorts (< 60s)", longForm: "Long-form (> 5 min)" },
          { aspect: "Avg Session", shortForm: "3.2 minutes", longForm: "22 minutes" },
          { aspect: "Creator RPM", shortForm: "$0.04", longForm: "$2–$8" },
          { aspect: "Ad Load", shortForm: "Very low", longForm: "High" },
          { aspect: "Algorithm", shortForm: "Maximises replays", longForm: "Maximises watch time" },
        ],
      },
      { id: "hypothesis", label: "Hypothesis", type: "hypothesis", text: "We believe YouTube can increase cross-format viewing by 18% if it adds a 'Go Deeper' CTA at the end of Shorts linking to related long-form content, because the intent signal from topic engagement exists — only the path is missing. We'll know it's working when cross-format session rate exceeds 12%." },
      {
        id: "experiment", label: "Experiment Design", type: "experiment", items: [
          { step: "Control", desc: "Current Shorts end screen — subscribe, like, next Shorts." },
          { step: "Variant A", desc: "Add 'Watch Full Video' card linking to same-creator long-form content." },
          { step: "Variant B", desc: "Add 'Go Deeper' card linking to curated long-form on same topic (cross-creator)." },
          { step: "Primary Metric", desc: "Cross-format session rate (% of Shorts sessions that include ≥1 long-form view)." },
          { step: "Guardrail", desc: "Shorts completion rate must not drop > 5%." },
          { step: "Duration", desc: "3 weeks. Min detectable effect: 3% lift." },
        ],
      },
      {
        id: "metrics", label: "Key Metrics", type: "metrics", cards: [
          { v: "70B+", c: "+12% MoM", l: "Shorts Daily Views" },
          { v: "3.2 min", c: "vs 22 min long-form", l: "Avg Shorts Session" },
          { v: "~6%", c: "Opportunity: 18%+", l: "Cross-format Rate" },
          { v: "$0.04", c: "vs $2–$8 long-form", l: "Creator RPM (Shorts)" },
        ],
      },
      { id: "impact", label: "Expected Impact", content: "A Go Deeper feature could lift cross-format viewing 15–20%, increase watch time per session by 8–12 minutes, and directly improve creator revenue satisfaction — reducing churn of top creators to TikTok." },
      { id: "insight", label: "Bigger Insight", content: "The real issue is incentive misalignment. Shorts creators are incentivised to keep users in the Shorts feed. The algorithm optimises for that too. Until the incentive structure rewards cross-format journeys — for creators AND the algorithm — no single feature will fix the trap." },
    ],
  },

  {
    id: 2, num: "#02", title: "The Dark Store Dilemma",
    domain: "quick-commerce", dL: "Quick Commerce",
    lens: "unit-economics", lL: "Unit Economics",
    type: "system-pm", tL: "System PM",
    diff: "advanced",
    insight: "Why 10-minute delivery might be structurally unprofitable at scale — and what can fix it.",
    date: "Dec 2024", rt: "11 min", badge: "popular", icon: "◈",
    typeColor: "var(--bl)", typeBg: "var(--bl-d)",
    problem: "Blinkit and Zepto promise 10-minute delivery. But does the dark store model actually pencil out at unit economics level?",
    why: "Quick commerce is India's most hyped grocery segment. Understanding its unit economics is essential for any PM in commerce, logistics, or marketplace platforms.",
    layout: "system-pm",
    sections: [
      {
        id: "system", label: "The System", type: "system-map", layers: [
          { title: "Revenue Layer", color: "var(--gn)", items: ["AOV × Margin", "Delivery Fee", "Subscription Revenue"] },
          { title: "Variable Cost Layer", color: "var(--or)", items: ["Rider Cost/Order", "Packaging", "Spoilage & Wastage"] },
          { title: "Fixed Cost Layer", color: "var(--bl)", items: ["Dark Store Rent", "Warehouse Staff", "Tech & Ops"] },
          { title: "Break-even Constraint", color: "var(--re)", items: ["Orders/Day ≥ 700", "AOV ≥ ₹400", "Peak Density ≥ 40/hr"] },
        ],
      },
      {
        id: "unit-math", label: "The Unit Math", type: "funnel", steps: [
          { label: "Customer places order", val: "AOV: ₹300" },
          { label: "Gross margin after COGS (30%)", val: "₹90" },
          { label: "Minus delivery cost", val: "−₹90" },
          { label: "Contribution margin per order", val: "₹0 (break-even)" },
          { label: "Minus fixed cost allocation", val: "−₹20" },
          { label: "Net CM per order at low AOV", val: "−₹20 (burning)" },
        ],
      },
      { id: "failure", label: "Failure Points", content: "Three structural failure modes: (1) AOV too low — Indian consumer psychology resists large grocery baskets online. (2) Rider idle time — 30–40% of rider time is non-earning due to demand volatility. (3) Overstock + spoilage — wrong SKU selection driven by poor hyperlocal demand prediction causes 8–12% inventory write-off." },
      {
        id: "fix", label: "The Fix", type: "metrics", cards: [
          { v: "₹500+", c: "Target AOV for positive CM", l: "AOV Lever" },
          { v: "40+/hr", c: "Needed at peak density", l: "Order Density Lever" },
          { v: "+30%", c: "Via subscription & bundles", l: "Basket Size Growth" },
          { v: "<5%", c: "Target write-off rate", l: "Inventory Accuracy" },
        ],
      },
      { id: "insight", label: "PM Insight", content: "The dark store model isn't inherently broken — it's early. The bet is that habit formation + AOV growth will outpace the burn rate. The PM lever isn't delivery speed (already at ceiling) — it's demand prediction + AOV incentives. The PM who solves hyperlocal basket expansion wins the P&L game." },
    ],
  },

  {
    id: 3, num: "#03", title: "The Driver Supply Problem",
    domain: "mobility", dL: "Mobility",
    lens: "systems", lL: "Systems",
    type: "marketplace", tL: "Marketplace",
    diff: "advanced",
    insight: "Why surge pricing is a band-aid on a structural supply problem.",
    date: "Nov 2024", rt: "9 min", badge: "popular", icon: "⬡",
    typeColor: "var(--gn)", typeBg: "var(--gn-d)",
    problem: "Ola and Uber constantly face driver supply crunches during peak hours despite surge incentives. What's the actual systems failure?",
    why: "Two-sided marketplace dynamics, incentive design, and supply-demand balancing are core PM skills. Ride-hailing is the canonical case study.",
    layout: "marketplace",
    sections: [
      {
        id: "flywheel", label: "The Marketplace Flywheel", type: "flywheel", nodes: [
          { n: "Supply", title: "More Drivers Online", desc: "More supply → shorter ETAs" },
          { n: "Demand", title: "More Rider Demand", desc: "Short ETAs → more bookings" },
          { n: "Revenue", title: "More Rides Completed", desc: "More revenue → higher driver earnings" },
          { n: "Trust", title: "Higher Driver Retention", desc: "Better earnings → more drivers stay online" },
        ],
      },
      { id: "failure", label: "Where the Flywheel Breaks", content: "The flywheel breaks at supply timing, not supply volume. There are enough drivers — they're just not online at the right time in the right zones. Drivers optimise their hours based on yesterday's patterns. Peak zones have 2.4× more demand than supply at 6–8 PM. Surge kicks in, demand collapses, drivers earn less than if they'd been pre-positioned." },
      {
        id: "data", label: "Supply Intelligence Gap", type: "metrics", cards: [
          { v: "12–18 min", c: "Target: <6 min", l: "Peak Hour Wait Time" },
          { v: "58%", c: "Earning hours vs online time", l: "Driver Supply Efficiency" },
          { v: "34%", c: "Demand lost to surge", l: "Surge Cancellation Rate" },
          { v: "₹1,200/day", c: "High spend, low efficiency", l: "Incentive Spend/Driver" },
        ],
      },
      {
        id: "intervention", label: "The Intervention", type: "experiment", items: [
          { step: "Signal Layer", desc: "Build a 4-hour-ahead demand prediction model using historical rides, events, weather, and commute patterns." },
          { step: "Driver UI", desc: "Show demand heatmap in driver app: 'High demand expected in Koramangala at 6 PM — position now.'" },
          { step: "Incentive Alignment", desc: "Replace generic 'guarantee' bonuses with zone-specific positioning bonuses tied to supply prediction accuracy." },
          { step: "Primary Metric", desc: "Supply pre-positioning rate: % of predicted peak zones with sufficient supply 30 min before peak." },
          { step: "Guardrail", desc: "Driver earnings per online hour must not decrease." },
        ],
      },
      { id: "insight", label: "Bigger Insight", content: "Surge pricing is real-time symptom management. It treats the outcome (supply shortage) not the cause (supply timing). The actual fix is predictive supply allocation — a product problem, not a pricing problem. The PM who builds the demand forecasting layer that drivers trust will fundamentally change marketplace economics." },
    ],
  },

  {
    id: 4, num: "#04", title: "AI Search on Zomato",
    domain: "food-delivery", dL: "Food Delivery",
    lens: "ai", lL: "AI",
    type: "ai-use-case", tL: "AI Use Case",
    diff: "intermediate",
    insight: "What if Zomato search understood mood, not just keywords?",
    date: "Nov 2024", rt: "7 min", badge: "new", icon: "◎",
    typeColor: "var(--pu)", typeBg: "var(--pu-d)",
    problem: "Zomato search is keyword-based in a world where people think in moods. 'Something light but satisfying' — current search returns nothing useful.",
    why: "Search-to-order conversion is the most critical funnel event in food delivery. Better search = more orders, less friction, higher satisfaction.",
    layout: "ai-use-case",
    sections: [
      { id: "problem-space", label: "The Problem Space", content: "Current search architecture treats food discovery like a database query: keywords in → ranked restaurants out. But human food intent is contextual: time of day, weather, mood, past orders, occasion, health goals. A keyword model captures none of this. Result: 42% of food searches end with no order." },
      {
        id: "architecture", label: "AI Architecture", type: "arch", layers: [
          { icon: "🧠", label: "Intent Parser (LLM)", desc: "Parses natural language queries: 'warm comfort food not too heavy' → {mood: comfort, weight: light, temp: warm}" },
          { icon: "📍", label: "Context Layer", desc: "Injects signals: time, weather, last 5 orders, dietary prefs, delivery ETA for nearby restaurants" },
          { icon: "🔍", label: "Semantic Search", desc: "Matches parsed intent + context against dish embeddings, not keyword strings" },
          { icon: "🎯", label: "Re-ranking Layer", desc: "Applies business rules: availability, rating floor, promo eligibility, estimated delivery time" },
          { icon: "📊", label: "Feedback Loop", desc: "Tracks order/no-order, scroll depth, re-search rate to retrain intent model weekly" },
        ],
      },
      {
        id: "trust", label: "Trust Design", type: "experiment", items: [
          { step: "Transparency", desc: "Show users what the AI understood: 'Showing results for: light, warm, vegetarian-friendly' — editable chips." },
          { step: "Confidence Threshold", desc: "If intent confidence < 70%, fall back to hybrid keyword + semantic results. Never show empty state." },
          { step: "Bias Audit", desc: "Monthly audit for geographic, cuisine, and rating bias in AI-ranked results." },
          { step: "Override", desc: "Users can switch to 'keyword mode' anytime — respects user autonomy." },
        ],
      },
      {
        id: "metrics", label: "Success Metrics", type: "metrics", cards: [
          { v: "31%→39%", c: "+8pp target lift", l: "Search-to-Order CVR" },
          { v: "42%", c: "Users who search then exit", l: "Search Abandonment Rate" },
          { v: "12%→20%", c: "First-time dish tries", l: "Dish Discovery Rate" },
          { v: "<300ms", c: "Latency guardrail", l: "AI Response Time" },
        ],
      },
      { id: "insight", label: "PM Insight", content: "The real opportunity isn't semantic search — it's contextual personalisation. The same user on a rainy Tuesday evening has completely different intent than Sunday brunch. A system that understands context will outperform a system that only understands keywords. The data flywheel is the moat: more searches → better training data → better intent parsing → more orders → more searches." },
    ],
  },

  {
    id: 5, num: "#05", title: "Netflix Engagement Decay",
    domain: "creator-economy", dL: "Creator Economy",
    lens: "psychology", lL: "Psychology",
    type: "breakdown", tL: "Product Breakdown",
    diff: "beginner",
    insight: "Why Netflix users watch less after 3 months — and what the psychology reveals.",
    date: "Oct 2024", rt: "6 min", badge: "featured", icon: "◉",
    typeColor: "var(--re)", typeBg: "var(--re-d)",
    problem: "Netflix sees a predictable engagement cliff at the 90-day mark for new subscribers. Why does this happen and what product levers can counteract it?",
    why: "Subscription retention is the core metric for every SaaS and streaming product. The 90-day cliff is a universal pattern with a clear behavioural explanation.",
    layout: "breakdown",
    sections: [
      { id: "story", label: "The Story", content: "New subscriber signs up excited. Month 1: high engagement, binge-watching, exploring recommendations. Month 2: slower, completing shows they started. Month 3: they've exhausted their initial content goals. The algorithm keeps serving similar content. Novelty dies. They open the app, find nothing new, close it. Churn risk spikes." },
      {
        id: "teardown", label: "The Teardown", type: "loop", nodes: [
          { title: "Trigger Weakens", desc: "Habit-forming trigger (open Netflix when bored) loses association as content runs dry." },
          { title: "Variable Reward Collapses", desc: "Algorithm predicts too well — content becomes predictable, removing the pleasure of surprise." },
          { title: "Investment Stalls", desc: "User has watched all shows in their taste profile — nothing new to invest in discovering." },
          { title: "Churn Risk Peaks", desc: "At ~90 days: low trigger strength + low variable reward = subscriber questions subscription value." },
        ],
      },
      { id: "psychology", label: "The Psychology", content: "Hedonic Adaptation: the same stimulus produces declining pleasure over time. Netflix's algorithm is exceptional at matching stated preferences but terrible at challenging them. It optimises for click probability — which produces convergence on familiar genres — not for the feeling of discovery that makes a subscription feel worth paying for." },
      {
        id: "metrics", label: "Engagement Decay Data", type: "metrics", cards: [
          { v: "22%", c: "Industry benchmark", l: "90-Day Subscriber Churn" },
          { v: "52 hrs", c: "Highest engagement point", l: "Avg Watch Hours · Month 1" },
          { v: "28 hrs", c: "−46% decay vs Month 1", l: "Avg Watch Hours · Month 3" },
          { v: "74%", c: "Repeat genre rate at Month 3", l: "Content Familiarity Score" },
        ],
      },
      { id: "intervention", label: "The Intervention", content: "A 'Discovery Mode' feature — triggered at 60 days (before decay becomes a habit) — that deliberately surfaces genre-adjacent content based on emotional state signals (time of day, search history tone, recently completed show sentiment). Not random, not familiar — adjacent." },
      { id: "insight", label: "PM Insight", content: "Recommendation algorithms that optimise for immediate satisfaction create long-term disengagement. The paradox: the better Netflix predicts what you'll click, the sooner you leave. The PM insight is that retention and instant gratification are not always the same objective. Sometimes serving slightly less 'perfect' content builds far more durable retention." },
    ],
  },

  {
    id: 6, num: "#06", title: "GPay Merchant Network Effect",
    domain: "fintech", dL: "Fintech",
    lens: "metrics", lL: "Metrics",
    type: "guessmetrics", tL: "Guessmetrics",
    diff: "intermediate",
    insight: "Estimating GPay's merchant ecosystem and its structural lock-in flywheel.",
    date: "Oct 2024", rt: "8 min", badge: "new", icon: "◆",
    typeColor: "var(--or)", typeBg: "var(--or-d)",
    problem: "How many active merchants does GPay India have? And what's the network effect multiplier that makes it structurally hard for a new entrant to compete?",
    why: "Guessmetrics is a PM interview and product analysis skill — structured estimation under ambiguity. Market sizing + network effect analysis are core PM tools.",
    layout: "guessmetrics",
    sections: [
      { id: "approach", label: "Estimation Approach", content: "Guessmetrics means arriving at an order-of-magnitude number through structured reasoning — not looking it up. Two methods: top-down (market → share) and bottom-up (unit behaviour × population). We'll use both and triangulate." },
      {
        id: "top-down", label: "Top-Down Estimate", type: "funnel", steps: [
          { label: "Total Indian Merchants (formal + informal)", val: "~260M" },
          { label: "× Addressable (urban + semi-urban with smartphone)", val: "~40% → 104M" },
          { label: "× UPI-enabled (has any UPI QR or account)", val: "~58% → 60M" },
          { label: "× GPay share of UPI merchant base", val: "~35% → 21M" },
          { label: "× Active (≥1 GPay transaction in last 30 days)", val: "~75% → ~16M" },
          { label: "Top-Down Estimate", val: "~16M active GPay merchants" },
        ],
      },
      {
        id: "bottom-up", label: "Bottom-Up Cross-Check", type: "funnel", steps: [
          { label: "GPay monthly UPI transactions", val: "~5B" },
          { label: "Average transactions per merchant per month", val: "~280" },
          { label: "Implied merchant base", val: "~18M" },
          { label: "Discount for multi-merchant repeat users", val: "~85%" },
          { label: "Bottom-Up Estimate", val: "~15M active GPay merchants" },
        ],
      },
      {
        id: "network", label: "The Network Effect Math", type: "metrics", cards: [
          { v: "~16M", c: "Top-down + bottom-up triangulated", l: "Est. Active GPay Merchants" },
          { v: "~8%/yr", c: "vs 25% for new payment apps", l: "Merchant Annual Churn" },
          { v: "4.2×", c: "Switching cost vs new entrant", l: "Network Effect Multiplier" },
          { v: "2.8×", c: "User growth per 1% new merchant penetration", l: "Merchant→User Flywheel" },
        ],
      },
      { id: "insight", label: "PM Insight", content: "In payment networks, the product isn't the app — it's the acceptance network. GPay's defensible moat is merchant ubiquity, not consumer preference. A competitor winning 10M more users but failing to convert merchants will still lose the market. Consumer behaviour follows merchant acceptance, not app quality. The PM insight: in two-sided payments, supply (merchants) is the strategic variable, not demand (users)." },
    ],
  },

  {
    id: 7, num: "#07", title: "Swiggy Ads Layer",
    domain: "food-delivery", dL: "Food Delivery",
    lens: "growth", lL: "Growth",
    type: "growth-strategy", tL: "Growth Strategy",
    diff: "intermediate",
    insight: "How Swiggy could build a ₹2,000 Cr ads business without destroying user trust.",
    date: "Sep 2024", rt: "9 min", badge: "new", icon: "▣",
    typeColor: "var(--or)", typeBg: "var(--or-d)",
    problem: "Swiggy needs a path to profitability. Ads on the food feed are the obvious lever — but done wrong they destroy the UX that drives order frequency.",
    why: "Ads-on-marketplace is a massive product design challenge. Getting this right is the difference between Amazon Ads ($46B) and products that killed their monetisation with bad UX.",
    layout: "growth-strategy",
    sections: [
      { id: "context", label: "Context", content: "Amazon did it. Instacart did it. Zomato is building it. Swiggy's ads layer is inevitable. The question is architecture. Sponsored dishes? Promoted restaurants? Discovery feed injection? Each has a different trust implication and a different CPM ceiling." },
      {
        id: "lever", label: "Ads Format Comparison", type: "comparison", rows: [
          { aspect: "Format", shortForm: "Restaurant-Level Ads", longForm: "Dish-Level / Discovery Ads" },
          { aspect: "Trust Risk", shortForm: "Low", longForm: "Medium–High" },
          { aspect: "CPM Ceiling", shortForm: "₹300–400", longForm: "₹800–1,200" },
          { aspect: "Advertiser Intent", shortForm: "Brand awareness", longForm: "Direct conversion" },
          { aspect: "User Perception", shortForm: "'Sponsored restaurant'", longForm: "'This feels like a native result'" },
        ],
      },
      { id: "hypothesis", label: "Hypothesis", type: "hypothesis", text: "We believe a native ads layer matching ad format to user intent stage (discovery vs search vs cart) can generate ₹800 RPM for advertisers while maintaining <5% negative sentiment signal — measured via weekly user surveys — because native relevance removes the 'I'm being sold to' feeling." },
      {
        id: "guardrails", label: "Guardrail System", type: "experiment", items: [
          { step: "Ad-to-Organic Ratio", desc: "Maximum 1 ad per 8 organic results. Non-negotiable guardrail." },
          { step: "Relevance Floor", desc: "Ads only served if relevance score > 0.65. No irrelevant ads at any CPM." },
          { step: "Trust Monitoring", desc: "Weekly NPS split: ad-exposed vs control. Alert if gap exceeds 5 points." },
          { step: "Category Restrictions", desc: "No ads in search results for specific dietary restrictions (e.g. 'jain food', 'diabetic-friendly')." },
        ],
      },
      {
        id: "metrics", label: "Revenue & Trust Metrics", type: "metrics", cards: [
          { v: "₹2,000 Cr", c: "Projected by FY26", l: "Ads Revenue Opportunity" },
          { v: "₹600–1,200", c: "Intent-matched formats", l: "Advertiser CPM" },
          { v: "4.2/5", c: "Trust score target post-launch", l: "User Trust Score" },
          { v: "Max 1:8", c: "Ads to organic guardrail", l: "Ad-to-Organic Ratio" },
        ],
      },
      { id: "insight", label: "Bigger Insight", content: "The best marketplace ads product isn't built by the growth team — it's built by the search and discovery team. Ads that feel like discovery don't destroy trust. Ads that feel like interruption do. The PM insight: monetisation and user experience aren't at odds when the ad format matches the user's intent state." },
    ],
  },

  {
    id: 8, num: "#08", title: "Hyperlocal Demand Forecasting",
    domain: "quick-commerce", dL: "Quick Commerce",
    lens: "systems", lL: "Systems",
    type: "system-pm", tL: "System PM",
    diff: "advanced",
    insight: "Building the demand prediction engine that makes 10-minute delivery actually work.",
    date: "Sep 2024", rt: "12 min", badge: "popular", icon: "◈",
    typeColor: "var(--bl)", typeBg: "var(--bl-d)",
    problem: "Blinkit's inventory prediction fails on unexpected demand spikes. How do you build a forecasting engine that handles both regular patterns and anomalies?",
    why: "Demand forecasting at the dark store level is the unsexy technical PM problem that determines whether quick commerce actually works at scale.",
    layout: "system-pm",
    sections: [
      {
        id: "system", label: "The System", type: "system-map", layers: [
          { title: "Signal Layer", color: "var(--bl)", items: ["Historical Order Data", "Weather API", "Sports/Events Calendar", "Social Trends", "Competitor Promotions"] },
          { title: "Model Layer", color: "var(--pu)", items: ["Base Demand Model", "Anomaly Detector", "Zone-level Disaggregation", "SKU-level Prediction"] },
          { title: "Output Layer", color: "var(--gn)", items: ["Pre-position Inventory", "Trigger Supplier Reorder", "Rider Pre-positioning", "Dark Store Alert Dashboard"] },
        ],
      },
      { id: "failure", label: "The Failure Mode", content: "IPL final night. Blinkit's Koramangala dark store runs out of chips, cold drinks, and beer by 8 PM. Orders fail. Trust breaks. The failure wasn't logistics — it was prediction. The system didn't know IPL was happening in that microzone. Current model: historical average × seasonality. Missing: 12 categories of external signals." },
      {
        id: "fix", label: "The Fix Architecture", type: "arch", layers: [
          { icon: "📡", label: "External Signal Ingestion", desc: "Real-time: weather, events (BookMyShow API), trending searches, competitor out-of-stock signals" },
          { icon: "🔮", label: "Demand Forecasting Model", desc: "Zone-level predictions at SKU granularity, refreshing every 30 min (vs current 4-hour batch)" },
          { icon: "⚡", label: "Inventory Trigger Engine", desc: "Auto-reorder when predicted demand > current stock + pipeline × safety factor" },
          { icon: "📊", label: "Accuracy Dashboard", desc: "PM-visible: forecast vs actual, MAPE by zone, stockout attribution, model drift alerts" },
        ],
      },
      {
        id: "metrics", label: "Success Metrics", type: "metrics", cards: [
          { v: "12%→7%", c: "Target reduction", l: "Stockout Rate" },
          { v: "8%→5%", c: "Inventory waste reduction", l: "Overstock Write-off" },
          { v: "71%→88%", c: "Forecast accuracy target", l: "Demand Prediction MAPE" },
          { v: "4hr→30min", c: "Model refresh frequency", l: "Signal Latency" },
        ],
      },
      { id: "insight", label: "PM Insight", content: "Demand forecasting is a data network effect. More dark stores → more granular signal → better zone-level model → fewer stockouts → more orders → more data. The PM who builds the prediction flywheel builds the defensible moat. This is not a data science problem — it's a product problem that requires a PM to define the right signals, the right granularity, and the right stakeholder dashboards." },
    ],
  },

  {
    id: 9, num: "#09", title: "Creator Monetisation Gap",
    domain: "creator-economy", dL: "Creator Economy",
    lens: "unit-economics", lL: "Unit Economics",
    type: "breakdown", tL: "Product Breakdown",
    diff: "intermediate",
    insight: "Why 90% of creators make less than minimum wage — and what products could change that.",
    date: "Aug 2024", rt: "8 min", badge: null, icon: "◉",
    typeColor: "var(--re)", typeBg: "var(--re-d)",
    problem: "YouTube pays top creators very well. But 90% of the 50M+ creator base makes almost nothing. What's the structural problem?",
    why: "Creator economy is a $250B market. Understanding long-tail creator monetisation is essential for any PM working on creator, marketplace, or social products.",
    layout: "breakdown",
    sections: [
      { id: "story", label: "The Story", content: "A creator with 40,000 subscribers posts twice a week. Monthly YouTube revenue: ₹3,000–4,000. Below minimum wage in most Indian cities. They invested 80+ hours that month. The math doesn't work — so eventually, they quit." },
      {
        id: "teardown", label: "Revenue Structure Teardown", type: "loop", nodes: [
          { title: "Ad Model Rewards Scale", desc: "Top 1% of creators earn 70% of all YouTube ad revenue. CPM scales super-linearly with audience size." },
          { title: "Middle Tier Trapped", desc: "Too small for brand deals (< 100K subs). Too niche for virality. Too consistent to qualify for viral fund. Stuck." },
          { title: "Content Quality → Viewer Loyalty", desc: "Mid-tier creators often have the highest engagement rates and community trust — but no monetisation path." },
          { title: "Creator Exits Platform", desc: "Without a viable income, creators reduce post frequency or quit. Platform loses quality and trust." },
        ],
      },
      {
        id: "metrics", label: "The Numbers", type: "metrics", cards: [
          { v: "90%", c: "Of all monetised creators", l: "Creators Earning < $100/mo" },
          { v: "70%", c: "Of total platform ad revenue", l: "Top 1% Revenue Share" },
          { v: "1.8%", c: "Patreon benchmark", l: "Fan-to-Subscriber Conversion" },
          { v: "₹20,000+", c: "Viable monthly target", l: "Middle-tier Income Goal" },
        ],
      },
      { id: "intervention", label: "The Product Solution", content: "A micro-subscription product (₹49–99/month) for exclusive content — early videos, Q&As, community posts — can generate ₹15,000–20,000/month for a 10,000-subscriber creator at 1.8% fan conversion. This is a fundamentally different model than ads: it rewards consistency and community, not scale." },
      { id: "insight", label: "PM Insight", content: "The creator economy is optimised for hits, not professionals. A sustainable creator economy needs middle-class economics — stable income for consistent output. The PM insight: micro-subscriptions don't replace ads, they replace the exit decision. A creator who earns ₹18,000/month from 360 paying fans will stay. One earning ₹3,000 from 40M impressions will leave." },
    ],
  },

  {
    id: 10, num: "#10", title: "India Stack as Product Infrastructure",
    domain: "fintech", dL: "Fintech",
    lens: "systems", lL: "Systems",
    type: "system-pm", tL: "System PM",
    diff: "beginner",
    insight: "How Aadhaar + UPI + ONDC creates the world's most powerful product platform.",
    date: "Aug 2024", rt: "7 min", badge: null, icon: "◆",
    typeColor: "var(--bl)", typeBg: "var(--bl-d)",
    problem: "India Stack isn't just government infrastructure — it's a product platform. What does it enable, and why is every serious PM in India studying it?",
    why: "India Stack is the foundational layer for the next decade of Indian product innovation.",
    layout: "system-pm",
    sections: [
      {
        id: "system", label: "The Stack Architecture", type: "system-map", layers: [
          { title: "Identity Layer — Aadhaar", color: "var(--bl)", items: ["1.35B biometric identities", "eKYC in 2 seconds", "Digital signature infrastructure"] },
          { title: "Payments Layer — UPI", color: "var(--or)", items: ["14B+ transactions/month", "Real-time settlement", "Interoperable across all banks"] },
          { title: "Commerce Layer — ONDC", color: "var(--gn)", items: ["Open network protocol", "Any seller, any buyer app", "8L+ orders/day, growing 30% MoM"] },
        ],
      },
      {
        id: "flywheel", label: "The Compounding Flywheel", type: "metrics", cards: [
          { v: "1.35B", c: "Biometric identity enrollments", l: "Aadhaar Scale" },
          { v: "14B+", c: "Monthly UPI transactions", l: "UPI Volume" },
          { v: "8L+", c: "ONDC orders/day", l: "ONDC Traction" },
          { v: "180M", c: "Digital credit accounts enabled", l: "Credit Unlock" },
        ],
      },
      { id: "insight", label: "PM Insight", content: "The India Stack insight for PMs: the most powerful infrastructure is open and protocol-based, not closed and platform-based. Companies that build on open infrastructure — PhonePe on UPI, Meesho on ONDC — often outcompete those that try to own the infrastructure itself. The PM who deeply understands the Stack can identify where the next layer of product value will emerge before it's obvious." },
    ],
  },

  {
    id: 11, num: "#11", title: "Retention Loop Engineering",
    domain: "social-media", dL: "Social Media",
    lens: "psychology", lL: "Psychology",
    type: "breakdown", tL: "Product Breakdown",
    diff: "intermediate",
    insight: "The behavioural psychology of how Instagram and BeReal engineer habit — and what works long-term.",
    date: "Jul 2024", rt: "8 min", badge: null, icon: "▶",
    typeColor: "var(--re)", typeBg: "var(--re-d)",
    problem: "Every social app tries to build habit. Most fail after 18 months. What separates durable retention loops from hollow engagement metrics?",
    why: "Retention engineering is the most critical PM skill for consumer products. The behavioural science makes you 10× better at designing engagement systems.",
    layout: "breakdown",
    sections: [
      { id: "story", label: "The Story", content: "BeReal peaked in 2022 with 20M DAUs. By 2023, DAU fell 60%. The app had a viral hook but no durable loop. Instagram has held 500M+ DAUs for 6 years. The difference isn't features — it's loop architecture." },
      {
        id: "teardown", label: "Loop Architecture Teardown", type: "loop", nodes: [
          { title: "Trigger: Social Obligation", desc: "Instagram: 'Others are posting. Your story is missing.' BeReal: 'It's time to BeReal' — but no social cost if you skip." },
          { title: "Action: Content Creation", desc: "Both require an action. BeReal's friction is higher (simultaneous front/back camera). Instagram's is lower." },
          { title: "Variable Reward: Social Validation", desc: "Instagram: likes, comments, DM reactions — variable, unpredictable, addictive. BeReal: RealMojis only — predictable, weak." },
          { title: "Investment: Archive & Network", desc: "Instagram: 10 years of memories, followers, DMs. BeReal: no persistent archive. Zero switching cost to leaving." },
        ],
      },
      {
        id: "metrics", label: "Retention Data", type: "metrics", cards: [
          { v: "20M", c: "2022 peak", l: "BeReal Peak DAU" },
          { v: "−61%", c: "By mid-2023", l: "BeReal DAU Decline" },
          { v: "500M+", c: "Consistent 6+ years", l: "Instagram DAU Stability" },
          { v: "3.2×", c: "vs novelty-based loops", l: "Social Obligation Loop Durability" },
        ],
      },
      { id: "insight", label: "PM Insight", content: "The most durable retention isn't about making an app 'sticky' — it's about making users feel that others need them to show up. Social obligation is the most powerful behavioural retention mechanism. Design for felt responsibility, not just reward. The PM insight: when designing engagement systems, optimise for 'will they feel missed if they don't come back?' not just 'will they come back?'" },
    ],
  },

  {
    id: 12, num: "#12", title: "The AI PM Copilot",
    domain: "ai", dL: "AI Products",
    lens: "ai", lL: "AI",
    type: "ai-use-case", tL: "AI Use Case",
    diff: "beginner",
    insight: "What would an AI copilot for PMs actually do — and what's the right product architecture?",
    date: "Jul 2024", rt: "7 min", badge: "new", icon: "◎",
    typeColor: "var(--pu)", typeBg: "var(--pu-d)",
    problem: "PMs spend 40% of their time on synthesis tasks — writing PRDs, summarising user research, preparing metrics decks. What's the right AI product to reclaim that time?",
    why: "Every PM will work with AI tools in the next 2 years. Understanding the right architecture for AI copilots is a foundational PM skill for the AI era.",
    layout: "ai-use-case",
    sections: [
      { id: "problem-space", label: "The Problem Space", content: "A PM spends 3 hours writing a PRD from scratch. Then 2 hours on the metrics dashboard. Then 1 hour summarising 40 user interviews. Total synthesis time per week: 12–15 hours. That's 40% of working time on communication, not thinking. Wrong architecture: AI chatbot PMs have to prompt manually. Right architecture: AI copilot that proactively surfaces insights, drafts artifacts, flags risks, and learns context over time." },
      {
        id: "architecture", label: "Copilot Architecture", type: "arch", layers: [
          { icon: "🔗", label: "Integration Layer", desc: "Connects to Jira, Confluence, Amplitude, Notion, Slack — reads context across tools without manual copy-paste" },
          { icon: "🧠", label: "Context Memory", desc: "Maintains a rolling PM context: current sprint goals, team decisions log, user research themes, competitor moves" },
          { icon: "⚡", label: "Proactive Surface Layer", desc: "Pushes insights: 'Retention dropped 4% this week — 3 user interviews from last month mentioned this exact pain point'" },
          { icon: "📝", label: "Draft Engine", desc: "Generates PRD sections, metric summaries, stakeholder updates — as starting points, not final outputs" },
          { icon: "📊", label: "PM Dashboard", desc: "One-screen view: sprint health, metric trends, open decisions, upcoming reviews — no tool-switching" },
        ],
      },
      {
        id: "trust", label: "Trust & Override Design", type: "experiment", items: [
          { step: "Transparency", desc: "All AI suggestions are labelled with source: 'Based on 3 user interviews from Nov 2024.'" },
          { step: "Confidence Display", desc: "Low-confidence suggestions shown with uncertainty: 'This might need verification — I found conflicting signals.'" },
          { step: "Human Override", desc: "Every AI-drafted section has a visible 'Edit' prompt. The copilot learns from edits." },
          { step: "No Silent Actions", desc: "The copilot never takes actions (posting to Jira, sending Slack) without explicit PM approval." },
        ],
      },
      {
        id: "metrics", label: "Impact Metrics", type: "metrics", cards: [
          { v: "12–15 hrs", c: "Target: <5 hrs/week", l: "PM Synthesis Time" },
          { v: "3.2 avg", c: "Target: 1.8 cycles", l: "PRD Revision Cycles" },
          { v: "4.5 days", c: "Target: 1.5 days", l: "Time-to-Spec" },
          { v: "28%", c: "Target: <12%", l: "Eng Confusion Rate on PRDs" },
        ],
      },
      { id: "insight", label: "PM Insight", content: "The right AI PM tool isn't a writing assistant — it's a context engine. The value isn't generating text faster, it's surfacing the right information at the right moment in the PM workflow. The PM who builds the best context layer wins. The copilot that knows your sprint goals, your user research, your team's open decisions, and your product's metric trends will outperform any general-purpose AI no matter how much smarter the underlying model is." },
    ],
  },
];
