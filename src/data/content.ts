// Single source of truth for all portfolio copy — sourced from Mukul's resume.
// Keeping content data-driven makes every section a reusable, prop-fed component.

export const profile = {
  name: "Mukul Chauhan",
  roles: ["AI Developer", "Machine Learning Enthusiast", "Python Developer"],
  location: "Panchkula, Haryana",
  email: "mukulchauhan036@gmail.com",
  phone: "+91-7986846227",
  linkedin: "https://www.linkedin.com/in/mukul-chauhan-42331b28a",
  github: "https://github.com/mukulchauhan", // placeholder — update with real handle
  summary:
    "Bachelor of Computer Applications graduate with a 6-month AI internship through Samsung Innovation Campus. Skilled in basic SQL, MS Office, and problem-solving. Strong communicator with a collaborative mindset and eagerness to learn new technologies.",
};

export const timeline = [
  {
    year: "2023",
    title: "Started Bachelor of Computer Applications",
    detail: "Chandigarh University — laid the groundwork in programming, data structures and computer fundamentals.",
  },
  {
    year: "2025",
    title: "Completed Samsung Innovation Campus AI Program",
    detail:
      "A structured 6-month Artificial Intelligence program run by Samsung and the Telecom Sector Skill Council, demanding consistent attendance and follow-through.",
  },
  {
    year: "2025",
    title: "Built AI House Price Predictor",
    detail: "Collaborated in a 5-person team to build a machine learning model, improving accuracy through careful data preprocessing.",
  },
  {
    year: "2026",
    title: "Built Deepfake Detector",
    detail: "Designed and shipped a deep learning-based web application for detecting manipulated video content, independently.",
  },
  {
    year: "Now",
    title: "Seeking Software Developer Opportunities",
    detail: "Looking to bring reliability, curiosity and applied AI skills to a product engineering team.",
  },
];

export const skills = {
  technical: [
    "Python",
    "Machine Learning",
    "Deep Learning",
    "OpenCV",
    "PyTorch",
    "Flask",
    "Basic SQL",
    "Git",
    "HTML",
    "CSS",
    "JavaScript",
    "Tailwind CSS",
  ],
  soft: ["Problem Solving", "Communication", "Leadership", "Time Management", "Teamwork"],
};

export const projects = [
  {
    id: "deepfake-detector",
    title: "Deepfake Detector",
    year: "2026",
    kind: "Individual Project",
    description:
      "A deep learning-based web application that detects manipulated videos — frame by frame — and returns a confidence-scored verdict through a clean results dashboard.",
    tech: ["Python", "OpenCV", "PyTorch", "Flask"],
    features: ["Video upload", "Frame extraction", "AI prediction", "Results dashboard"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "house-price-predictor",
    title: "AI House Price Predictor",
    year: "2025",
    kind: "Team Project · 5 members",
    description:
      "A machine learning model trained to predict house prices from structured housing data, with prediction accuracy improved through deliberate data preprocessing.",
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy"],
    features: ["Data preprocessing pipeline", "Regression model", "Accuracy tuning", "Team collaboration"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

export const certifications = [
  {
    title: "Machine Learning with Python",
    issuer: "Samsung Innovation Campus",
  },
  {
    title: "Machine Learning and Deep Learning",
    issuer: "Samsung Innovation Campus",
  },
  {
    title: "Foundations: Data, Data, Everywhere",
    issuer: "Google · Coursera",
  },
  {
    title: "Preparing Data for Analysis with Microsoft Excel",
    issuer: "Microsoft · Coursera",
  },
  {
    title: "Microsoft Office",
    issuer: "LinkedIn Learning",
  },
  {
    title: "Power BI",
    issuer: "LinkedIn Learning",
  },
  {
    title: "Leadership",
    issuer: "LinkedIn Learning",
  },
  {
    title: "Design Thinking",
    issuer: "LinkedIn Learning",
  },
];
