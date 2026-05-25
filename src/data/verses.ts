export type Verse = {
  name: string;
  icon: string;
  description: string;
  hue: string;
  team: { name: string; role: "Beginner" | "Intermediate" | "Advanced"; project: string }[];
};

export const VERSES: Verse[] = [
  {
    name: "DataVerse",
    icon: "📊",
    description: "Where raw data becomes living intelligence.",
    hue: "from-neon-blue to-neon-cyan",
    team: [
      { name: "Aanya", role: "Beginner", project: "Sales Dashboard" },
      { name: "Rohit", role: "Intermediate", project: "Customer Churn Prediction" },
      { name: "Meera", role: "Advanced", project: "AI-Powered Insight Engine" },
    ],
  },
  {
    name: "EcoVerse",
    icon: "🌱",
    description: "Analytics for a living, breathing planet.",
    hue: "from-emerald-400 to-neon-cyan",
    team: [
      { name: "Kabir", role: "Beginner", project: "Carbon Tracker" },
      { name: "Isha", role: "Intermediate", project: "Air Quality Forecast" },
      { name: "Vikram", role: "Advanced", project: "Climate Risk AI" },
    ],
  },
  {
    name: "CyberVerse",
    icon: "🛡️",
    description: "Threat intelligence at the speed of thought.",
    hue: "from-neon-purple to-neon-pink",
    team: [
      { name: "Neha", role: "Beginner", project: "Intrusion Dashboard" },
      { name: "Arjun", role: "Intermediate", project: "Anomaly Detection" },
      { name: "Sara", role: "Advanced", project: "Zero-Day Predictor" },
    ],
  },
  {
    name: "HealthVerse",
    icon: "🧬",
    description: "Predictive medicine, personalized care.",
    hue: "from-neon-pink to-rose-400",
    team: [
      { name: "Dev", role: "Beginner", project: "Patient Vitals" },
      { name: "Tara", role: "Intermediate", project: "Disease Risk Model" },
      { name: "Imran", role: "Advanced", project: "Diagnostic Co-Pilot" },
    ],
  },
  {
    name: "TravelVerse",
    icon: "✈️",
    description: "Mapping every journey across the world.",
    hue: "from-sky-400 to-neon-blue",
    team: [
      { name: "Lia", role: "Beginner", project: "Trip Analytics" },
      { name: "Omar", role: "Intermediate", project: "Price Forecasting" },
      { name: "Riya", role: "Advanced", project: "Smart Itinerary AI" },
    ],
  },
  {
    name: "EduVerse",
    icon: "🎓",
    description: "Learning that adapts to every mind.",
    hue: "from-amber-300 to-neon-pink",
    team: [
      { name: "Ayaan", role: "Beginner", project: "Student Performance" },
      { name: "Zoya", role: "Intermediate", project: "Dropout Prediction" },
      { name: "Karan", role: "Advanced", project: "Personalized Tutor AI" },
    ],
  },
  {
    name: "FinVerse",
    icon: "💹",
    description: "Markets, modeled in real time.",
    hue: "from-emerald-300 to-neon-cyan",
    team: [
      { name: "Aman", role: "Beginner", project: "Expense Tracker" },
      { name: "Priya", role: "Intermediate", project: "Stock Forecast" },
      { name: "Yash", role: "Advanced", project: "Algorithmic Trader" },
    ],
  },
  {
    name: "SocialVerse",
    icon: "💬",
    description: "Decoding the pulse of conversation.",
    hue: "from-neon-pink to-neon-purple",
    team: [
      { name: "Maya", role: "Beginner", project: "Engagement Dashboard" },
      { name: "Ishaan", role: "Intermediate", project: "Sentiment Analyzer" },
      { name: "Nisha", role: "Advanced", project: "Trend Forecast AI" },
    ],
  },
  {
    name: "SmartVerse",
    icon: "🏙️",
    description: "Cities that learn, adapt, evolve.",
    hue: "from-neon-cyan to-neon-blue",
    team: [
      { name: "Rahul", role: "Beginner", project: "Traffic Monitor" },
      { name: "Sneha", role: "Intermediate", project: "Energy Optimizer" },
      { name: "Vivek", role: "Advanced", project: "Smart City Brain" },
    ],
  },
  {
    name: "VisionVerse",
    icon: "👁️",
    description: "Seeing intelligence in every pixel.",
    hue: "from-fuchsia-400 to-neon-purple",
    team: [
      { name: "Anika", role: "Beginner", project: "Image Classifier" },
      { name: "Faraz", role: "Intermediate", project: "Object Detection" },
      { name: "Pooja", role: "Advanced", project: "Real-Time Vision AI" },
    ],
  },
  {
    name: "CommerceVerse",
    icon: "🛒",
    description: "Where every click becomes insight.",
    hue: "from-orange-300 to-neon-pink",
    team: [
      { name: "Aditya", role: "Beginner", project: "Sales Pulse" },
      { name: "Sanya", role: "Intermediate", project: "Recommendation Engine" },
      { name: "Harsh", role: "Advanced", project: "Dynamic Pricing AI" },
    ],
  },
  {
    name: "MetricVerse",
    icon: "📈",
    description: "Every KPI, beautifully orchestrated.",
    hue: "from-neon-purple to-neon-cyan",
    team: [
      { name: "Diya", role: "Beginner", project: "KPI Dashboard" },
      { name: "Raghav", role: "Intermediate", project: "Goal Forecaster" },
      { name: "Tanvi", role: "Advanced", project: "Autonomous Analyst" },
    ],
  },
];
