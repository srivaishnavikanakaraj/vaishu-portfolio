// Set githubUrl / liveUrl to a real link when available.
// Leave as null to hide the corresponding button — never fabricate a URL.
export const projects = [
  {
    id: "mini-crm",
    name: "Mini CRM System",
    categories: ["Full Stack"],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    description:
      "Mini CRM is a customer relationship management application designed to manage users and leads through a web-based interface.",
    features: [
      "User registration",
      "Login",
      "JWT authentication",
      "Lead management",
      "Frontend and backend integration",
      "Database integration",
      "REST API communication",
    ],
    githubUrl: "https://github.com/srivaishnavikanakaraj/mini-crm-project",
    liveUrl: "https://mini-crm-project-rust.vercel.app",
  },
  {
    id: "study-buddy",
    name: "Study Buddy",
    categories: ["Full Stack", "AI"],
    stack: ["Node.js", "Express.js", "JavaScript", "Gemini API"],
    description:
      "Study Buddy is an AI-based learning application that helps students summarize notes and generate quizzes from their study materials.",
    features: [
      "PDF upload",
      "AI-based notes summarization",
      "Quiz generation",
      "Progress tracking dashboard",
      "API integration",
      "Student-focused learning experience",
    ],
    githubUrl: "https://github.com/srivaishnavikanakaraj/Studybuddy",
    liveUrl: "https://studybuddy-jq78.onrender.com",
  },
];

export const projectFilters = ["All", "Full Stack", "Frontend", "AI"];
