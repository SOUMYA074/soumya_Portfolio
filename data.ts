import { Project, Service } from './types';

// --- Personal Details ---
export const personalDetails = {
  name: "SoumyaRanjan Sahoo",
  role: "Software Developer",
  subRole: "BCA Graduate",
  location: "India",
  email: "sahoosoumyaranjan074@gmail.com",
  phone: "+91 8018598092",
  whatsapp: "wa.me/8018598092",
  education: "Bachelor of Computer Applications (BCA)",
  // Reliable 3D Robot Image
  avatar: "https://static.vecteezy.com/system/resources/previews/024/698/304/original/3d-cute-robot-ai-character-png.png", 
  tagline: "Specializing in Web Development, IoT Systems, and Artificial Intelligence.",
  bio: "I am a passionate Software Developer and BCA graduate. I build real-world projects that bridge the gap between software and hardware. My journey involves everything from Web Development and Android Apps to AI-driven assistants and IoT systems. I have a self-improving mindset and a knack for problem-solving. I am currently seeking a full-time role where I can contribute my diverse skill set.",
  leadership: "Member of college’s tech team. Responsible for handling & maintaining the college website. Works with cPanel and server administration.",
  social: {
    github: "https://github.com/SOUMYA074",
    linkedin: "https://linkedin.com/in/soumyaranjan-sahoo-8b4978229",
    twitter: "https://twitter.com/Soumyaranjan074",
    instagram: "https://instagram.com/incredible__soumya",
    telegram: "https://t.me/+918018598092"
  }
};

// --- Website Text Configuration (Edit this to change site text) ---
export const siteConfig = {
  hero: {
    statusText: "Available for Hire",
    scrollText: "Scroll to explore"
  },
  marquee: {
    top: "OPEN FOR WORK • SOFTWARE DEVELOPER • IOT SPECIALIST • AI ENTHUSIAST",
    bottom: "INNOVATION • CREATIVITY • PROBLEM SOLVING • DEDICATION"
  },
  about: {
    sectionNumber: "01",
    title: "About Me",
    subtitle: "Profile",
    skillsTitle: "Technical Arsenal"
  },
  philosophy: { // Strengths Section
    sectionNumber: "02",
    title: "My Strengths",
    subtitle: "Core Values"
  },
  work: {
    sectionNumber: "03",
    title: "Selected Projects",
    subtitle: "Portfolio",
    viewGithubBtn: "View GitHub"
  },
  services: {
    sectionNumber: "04",
    title: "Expertise",
    subtitle: "What I Do"
  },
  contact: {
    title: "Let's work",
    subtitle: "Contact",
    description: "I am actively searching for job opportunities. I can join immediately and contribute to your team's success.",
    socialTitle: "Socials",
    emailTitle: "Drop a line",
    copyright: "Built with React, Tailwind & Gemini."
  },
  aiChat: {
    initialMessage: "Hi! I'm SR-Bot. Ask me about SoumyaRanjan's projects, technical skills, or resume!",
    placeholder: "Ask about Soumya..."
  }
};

// --- Content Data ---

export const philosophy = [
  {
    title: "Quick Learner",
    description: "I don't just write code; I absorb concepts. I adapt rapidly to new tech stacks, ensuring I'm always ready for the job."
  },
  {
    title: "Real Projects",
    description: "I believe in learning by building. From Smart Water Management to AI Nurses, my portfolio is built on practical, working solutions."
  },
  {
    title: "Problem Solver",
    description: "Whether it's debugging a React app or soldering an ESP32, I enjoy the challenge of fixing complex systems."
  },
  {
    title: "Tech Agnostic",
    description: "I use the right tool for the job. Python, Java, JS, or C++ — I focus on the logic and architecture first."
  }
];

// Note: Experience section was removed from UI but data kept for AI Context
export const experience = [
  {
    year: "2024",
    title: "BCA Graduate",
    role: "Education",
    description: "Completed Bachelor of Computer Applications with a strong foundation in programming and system design."
  },
  {
    year: "2023 - 2024",
    title: "College Tech Team",
    role: "Leadership",
    description: "Managed and maintained the college website via cPanel. Led technical initiatives and server administration."
  },
  {
    year: "2024",
    title: "Competitive Coding Platform",
    role: "Major Project",
    description: "Developed a full-stack coding platform for students to practice and compile code in real-time."
  }
];

export const skills = [
  "Python", "Java", "C / C++", "React", "PHP / MySQL",
  "IoT / ESP32", "Android Studio", "AI & NLP", "Firebase",
  "Cyber Security", "Data Science", "Power BI"
];

export const projects: Project[] = [
  {
    id: 1,
    title: "Competitive Coding Platform",
    category: "Web System",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1000&auto=format&fit=crop",
    year: "2024",
    description: "Final Year Project. Allows users to submit code online, auto-tested against multiple test cases. Supports Python, C, C++, Java, JavaScript."
  },
  {
    id: 2,
    title: "Smart Water Mgmt",
    category: "IoT & Web",
    image: "https://images.unsplash.com/photo-1581092921461-eab62496096b?q=80&w=1000&auto=format&fit=crop",
    year: "2023",
    description: "IoT project with ESP32 & Firebase. Features real-time water level monitoring, quality detection, and visual dashboards."
  },
  {
    id: 3,
    title: "Savey AI Nurse",
    category: "AI / NLP",
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=1000&auto=format&fit=crop",
    year: "2023",
    description: "Advanced personal AI system with caring personality, health monitoring, symptom analysis, and voice-based communication."
  },
  {
    id: 4,
    title: "Face Recognition System",
    category: "Python / CV",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1000&auto=format&fit=crop",
    year: "2022",
    description: "Built using Python + MySQL. Detects faces via webcam and matches with database records to display user details."
  },
  {
    id: 5,
    title: "Shopping Data Science",
    category: "Data Science",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    year: "2023",
    description: "User behavior insights using clustering evaluation (Silhouette Score) and Power BI dashboards."
  },
  {
    id: 6,
    title: "Simple Java Chat",
    category: "Desktop App",
    image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?q=80&w=1000&auto=format&fit=crop",
    year: "2022",
    description: "A simple chat application built to help juniors learn networking concepts."
  }
];

export const services: Service[] = [
  {
    id: 1,
    title: "Web Development",
    description: "Building functional websites and systems using PHP, MySQL, HTML, CSS, and React.",
    tags: ["PHP", "React", "Full Stack"]
  },
  {
    id: 2,
    title: "IoT Solutions",
    description: "Integrating hardware with software. Experience with ESP32, sensors, and smart monitoring systems.",
    tags: ["ESP32", "Sensors", "Automation"]
  },
  {
    id: 3,
    title: "Android Development",
    description: "Developing native Android applications using Java and Android Studio.",
    tags: ["Android Studio", "Java", "Mobile"]
  },
  {
    id: 4,
    title: "AI & Machine Learning",
    description: "Creating intelligent features, NLP based assistants, and data visualizations.",
    tags: ["NLP", "Data Science", "Python"]
  },
  {
    id: 5,
    title: "Cyber Security",
    description: "Ethical hacking fundamentals, networking knowledge, and secure system operations.",
    tags: ["Security", "Network", "Ethical Hacking"]
  }
];