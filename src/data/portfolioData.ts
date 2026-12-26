import { Project, SkillCategory, EducationItem, Competition, SkillIconName } from "../types/portfolio";

export const EDUCATION_DATA: EducationItem[] = [
  {
    qualification: "Bachelor of Engineering",
    fieldStream: "Computer Science & Information Technology (CSIT)",
    institution: "MVSR Engineering College",
    duration: "2024 â€“ 2028\n(Currently Pursuing)"
  },
  {
    qualification: "Intermediate",
    fieldStream: "MPC",
    institution: "Narayana Junior College",
    duration: "2022 â€“ 2024"
  },
  {
    qualification: "S.S.C",
    fieldStream: "State Board",
    institution: "Bhashyam High School",
    duration: "May 2022"
  }
];

export const LANGUAGES_KNOWN: string[] = [
  "C",
  "Python",
  "DSA (Data Structures & Algorithms)",
  "Java",
  "HTML",
  "CSS",
  "RDBMS",
  "SQL"
];

export const COMPETITION_CERTIFICATES_DRIVE_URL = "https://drive.google.com/drive/folders/1kW6fo5xuhR7x9GVtyD-cKEr3H2yylgPt";

const COMPETITION_ENTRIES: Competition[] = [
  {
    id: "comp-1",
    startDate: "2025-12-05",
    title: "IEEE Cyber Ektha CTF Hackathon",
    organizer: "MVSR Engineering College & IEEE",
    venue: "MVSR Engineering College",
    date: "5th â€“ 6th December 2025",
    duration: "24 Hours Offline",
    type: "CTF Hackathon",
    result: "4th Place",
    awardRank: "4th",
    teamName: "Digital Piece",
    description: "A 24-hour Capture The Flag (CTF) cybersecurity hackathon conducted at MVSR Engineering College with IEEE. Tackled reverse engineering, web exploitation, network forensics and cryptography challenges as team Digital Piece, finishing 4th.",
    projectOrFocus: "Reverse Engineering, Web Exploitation & Cryptography",
    certificateUrl: "https://drive.google.com/file/d/15VaArUe63LCN3V8rYNDbmTbmMgtcf5BE/view?usp=drive_link",
    tags: ["4th Place", "CTF", "Cybersecurity", "24hr Hackathon", "IEEE"]
  },
  {
    id: "comp-2",
    startDate: "2026-02-27",
    title: "IEEE TKR Hackconquest 2.0",
    organizer: "TKR Engineering College & IEEE",
    venue: "TKR Engineering College",
    date: "27th â€“ 28th February 2026",
    duration: "24 Hours Offline",
    type: "Offline Hackathon",
    result: "Team Participation",
    awardRank: "Participant",
    description: "A 24-hour offline hackathon conducted at TKR Engineering College. Built the DeepSafe project, collaborating on high-speed ideation, software architecture design, and rapid sprint prototyping.",
    projectOrFocus: "DeepSafe â€” AI-Powered Media Analysis System",
    projectId: "proj-deepsafe",
    projectName: "DeepSafe",
    projectRole: "Frontend dev",
    certificateUrl: "https://drive.google.com/file/d/1XyQZIW7M9b_6idwH1eGQdj4cMZjalrdu/view?usp=drive_link",
    certificateImage: "https://i.ibb.co/hntps62/IMG-20260308-220536.jpg",
    tags: ["Offline Hackathon", "24hr Sprint", "IEEE", "DeepSafe"],
    images: [
      "https://i.ibb.co/RTB7MpXD/1788708407972-1.jpg",
      "https://i.ibb.co/DHmDMh3F/1788708414500.jpg",
      "https://i.ibb.co/N6Mbmb6x/1788708412392.jpg",
      "https://i.ibb.co/Rpn1zjRV/1000023362.jpg"
    ]
  },
  {
    id: "comp-3",
    startDate: "2026-02-17",
    title: "CodeSangram Online Hackathon",
    organizer: "QuizCred with WebTantra & CyberSudarshan",
    teamName: "Digital Piece",
    venue: "Online",
    date: "17th - 28th February 2026",
    duration: "Multi-Round Online Sprint",
    type: "Online Hackathon",
    result: "Team Participation",
    awardRank: "Participant",
    description: "An online hackathon organised by QuizCred with WebTantra and CyberSudarshan. Engineered the Localoop platform, solving competitive problem statements for seamless community-government interaction.",
    projectOrFocus: "Localoop â€” Citizen & Governance Connecting Platform",
    projectId: "proj-localoop",
    projectName: "Localoop",
    projectRole: "Full Stack dev",
    certificateUrl: "https://i.ibb.co/xSVFhzDj/98fc5781-f563-4257-a3a7-d4a2c6f03190.jpg",
    certificateImage: "https://i.ibb.co/xSVFhzDj/98fc5781-f563-4257-a3a7-d4a2c6f03190.jpg",
    tags: ["Online Hackathon", "Unstop", "Quizcred", "Localoop"]
  },
  {
    id: "comp-4",
    startDate: "2026-02-18",
    title: "National AI/ML Hackathon",
    organizer: "Vivriti Capital & Yuvaan, IIT Hyderabad",
    teamName: "Digital Piece",
    venue: "Online",
    date: "18th Feb â€“ 22nd March 2026",
    duration: "Month-long Hackathon",
    type: "Online Hackathon",
    result: "National Participant",
    awardRank: "Participant",
    description: "A competitive national-level AI/ML hackathon by Vivriti Capital, organised with Yuvaan at IIT Hyderabad. Built CredShield AI, an AI loan lending risk analysis prototype that assesses credit risk for applicants.",
    projectOrFocus: "CredShield AI â€” AI Loan Lending Risk Analysis",
    projectId: "proj-loan-risk",
    projectName: "CredShield AI",
    projectRole: "Full Stack dev",
    certificateUrl: "https://i.ibb.co/BVzmVZ7g/a18d241e-6d7f-4309-b8e9-0fede28c64c4.jpg",
    certificateImage: "https://i.ibb.co/BVzmVZ7g/a18d241e-6d7f-4309-b8e9-0fede28c64c4.jpg",
    tags: ["AI/ML", "Vivriti Capital", "Yuvaan", "Unstop", "Data Science"]
  },
  {
    id: "comp-5",
    startDate: "2026-03-10",
    title: "GFG Hackfest",
    organizer: "GeeksForGeeks (GFG)",
    venue: "GFG Institution, Madhapur",
    date: "10th â€“ 17th March 2026",
    duration: "1-Week Hackfest (Onsite Finale)",
    type: "Offline Hackathon",
    result: "1st Prize",
    isWinner: true,
    awardRank: "1st",
    description: "A college-level hackathon for MVSR Engineering College students, organised by GeeksforGeeks at its Madhapur centre. Engineered TruthNova â€” a comprehensive fake news detection and analysis system. Submitted and defended live on 17th March, securing 1st Prize.",
    projectOrFocus: "TruthNova â€” Fake News Detection & Analysis System (1st Prize)",
    projectId: "proj-truthnova",
    projectName: "TruthNova",
    projectRole: "Frontend dev",
    certificateUrl: "https://i.ibb.co/7JBqG6PS/2577ea0e03f220549358076b732e79ae.png",
    certificateImage: "https://i.ibb.co/7JBqG6PS/2577ea0e03f220549358076b732e79ae.png",
    certificateKind: "participation",
    tags: ["1st Prize", "GeeksForGeeks", "GFG Madhapur", "TruthNova"]
  },
  {
    id: "comp-6",
    startDate: "2026-03-27",
    title: "Forge Inspira 2026",
    organizer: "Forge Alumnus & IIT Hyderabad",
    venue: "IIT Hyderabad",
    date: "27th â€“ 29th March 2026",
    duration: "24 Hours Offline",
    type: "Offline Hackathon",
    result: "Team Participation",
    awardRank: "Participant",
    description: "An intensive 24-hour offline hackathon hosted at IIT Hyderabad by Forge Alumnus as part of Forge Inspira 2026. Developed OrbitHire â€” a full-stack platform tailored for job seekers to connect with employers.",
    projectOrFocus: "OrbitHire â€” Job Seeker & Employer Connection Platform",
    projectId: "proj-orbithire",
    projectName: "OrbitHire",
    projectRole: "Frontend dev",
    certificateUrl: "https://i.ibb.co/4ZBcv1Xn/Hackathon-Certificate-Kamchetty-Harshil-1.png",
    certificateImage: "https://i.ibb.co/4ZBcv1Xn/Hackathon-Certificate-Kamchetty-Harshil-1.png",
    tags: ["IIT Hyderabad", "Forge Inspira", "OrbitHire", "24hr Hackathon"]
  },
  {
    id: "comp-7",
    startDate: "2026-04-12",
    title: "MYBHARAT Budget Quest 2026",
    organizer: "Ministry of Youth Affairs / MyBharat, Govt. of India",
    venue: "Kanha Shanti Vanam, Hyderabad",
    date: "12th â€“ 13th April 2026",
    duration: "National Multi-Round Summit",
    teamName: "Individual Representation",
    type: "National Competition",
    result: "Telangana State Winner",
    isWinner: true,
    awardRank: "Winner",
    description: "A nationwide competitive event with over 12 Lakh (1.2+ Million) participants across India. Participated and won across both the national budget quiz and policy essay rounds, emerging as a Telangana State Winner, one of about 500 state winners nationwide. Attended the prestigious Budget Quest program held at Kanha Shanti Vanam on 12-13th April.",
    projectOrFocus: "National Budget Policy Essay & Grand Quiz Rounds",
    certificateUrl: "https://drive.google.com/drive/folders/1kW6fo5xuhR7x9GVtyD-cKEr3H2yylgPt",
    tags: ["State Winner", "MyBharat", "National Honor", "12+ Lakh Participants", "Govt of India"]
  },
  {
    id: "comp-8",
    startDate: "2026-04-17",
    title: "Aethronix Hackathon (Samavarthan 2k26)",
    organizer: "MVSR Engineering College",
    venue: "MVSR Engineering College",
    date: "17th â€“ 18th April 2026",
    duration: "24 Hours Offline",
    type: "Offline Hackathon",
    result: "Team Participation",
    awardRank: "Participant",
    description: "A 24-hour offline hackathon organized as part of the Samavarthan 2k26 national technical symposium at MVSR Engineering College. Developed PathPilot AI â€” an intelligent career guidance system.",
    projectOrFocus: "PathPilot AI â€” Career Guidance & Roadmap Platform",
    projectId: "proj-pathpilot",
    projectName: "PathPilot AI",
    projectRole: "Backend dev",
    certificateUrl: "https://drive.google.com/drive/folders/1kW6fo5xuhR7x9GVtyD-cKEr3H2yylgPt",
    tags: ["24hr Hackathon", "MVSR College", "PathPilot AI", "Samavarthan 2k26"]
  },
  {
    id: "comp-9",
    startDate: "2026-05-23",
    title: "Secleaf Q2 CTF 2026",
    organizer: "Secleaf",
    venue: "International / Online",
    date: "23rd â€“ 24th May 2026",
    duration: "24 Hours",
    teamName: "Ctrl Alt Defeat",
    type: "CTF Hackathon",
    result: "International CTF Participant",
    awardRank: "Participant",
    description: "A 24-hour international online CTF cybersecurity hackathon conducted by Secleaf. Competed in team Ctrl Alt Defeat, cracking challenges in cryptography, binary exploitation, web security, and network defenses.",
    projectOrFocus: "International Cybersecurity & CTF Exploitation",
    certificateUrl: "https://i.ibb.co/LhrgLd6R/SLQ2-0763.png",
    certificateImage: "https://i.ibb.co/LhrgLd6R/SLQ2-0763.png",
    tags: ["International CTF", "Secleaf", "Cybersecurity", "Ctrl Alt Defeat", "24hr CTF"]
  }
];

// Oldest first, so the book and the cards read as a timeline
export const COMPETITIONS_LIST: Competition[] = [...COMPETITION_ENTRIES].sort((a, b) =>
  a.startDate.localeCompare(b.startDate)
);

export const HARSHIL_BIO = {
  name: "Harshil",
  fullName: "HARSHIL KAMCHETTY",
  role: "Developer & CSIT Student",
  tagline: "Developer and CSIT student at MVSR Engineering College in Hyderabad, building web and AI projects.",
  aboutText: `I am a CSIT student at MVSR Engineering College in Hyderabad, with a deep fascination for interactive graphics, full-stack systems, and elegant user interfaces. I love taking complex technical challenges and turning them into intuitive, visually fluid digital experiences.`,
  whatsapp: "916304654185", // Used only for the wa.me link; number is not displayed
  email: "Harshilkamc@gmail.com",
  portfolioUrl: "https://harshil-kamc.github.io/Portfolio/",
  education: "B.E. in CSIT (MVSR Engineering College)",
  github: "https://github.com/harshil-kamc",
  linkedin: "https://in.linkedin.com/in/harshil-kamchetty-170a473bb",
  careerObjective: "Motivated and detail-oriented student pursuing a Engineering Degree with strong academic performance and a passion for Computer Science field. Eager to apply theoretical knowledge to real-world challenges, contribute to team success, and develop professional skills in a dynamic work environment.",
  stats: [
    { label: "Projects Built", value: "11" },
    { label: "Competitions & Hackathons", value: "9" },
    { label: "1st Prize & State Win", value: "2" },
    { label: "Projects Built at Hackathons", value: "6" },
  ]
};

export const DEFAULT_PARTICLE_IMAGES = [
  "/monochrome-noir-portrait.png",
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "proj-multi-ai",
    title: "Multi AI",
    role: "Frontend Developer",
    description: "Multiple AI chatbots on a single dashboard with simultaneous responses to one user prompt.",
    longDescription: "A 3-credit academic theme project built in the 2nd year of B.Tech. Multi AI brings multiple AI chatbots together on a single dashboard, broadcasting one user prompt to all of them at once and displaying their simultaneous responses side by side for quick comparison.",
    category: "AI & Tools",
    tags: ["Multi-LLM", "Chatbots", "Dashboard", "React", "Academic Project"],
    featured: true,
    metrics: "B.Tech 2nd Year • 3 Credits",
    imageUrl: "/projects/multi-ai1.png",
    screenshots: [
      "/projects/multi-ai1.png",
      "/projects/multi-ai2.png",
      "/projects/multi-ai3.png",
      "/projects/multi-ai4.png",
      "/projects/multi-ai5.png",
      "/projects/multi-ai6.png"
    ]
  },
  {
    id: "proj-student-life-rpg",
    title: "Student Life RPG",
    role: "2D Game Developer",
    description: "An interactive 2D college campus life simulation and role-playing game set in MVSR Engineering College.",
    longDescription: "A browser-based 2D campus simulation and role-playing game modelling a student's academic life inside a virtual MVSR Engineering College campus. Play through a 12-day semester cycle following a weekly timetable, manage energy, hunger, water, preparation, social and fitness levels, talk to named NPCs, and take part in milestones like mid-term exams, a cricket match, fest night and semester finals. Includes an in-game economy, backpack and locker inventory, attendance tracking, CGPA calculation and browser persistence. Built with HTML5 Canvas, CSS3 and modular JavaScript.",
    category: "Web & Interactive",
    tags: ["HTML5 Canvas", "JavaScript", "2D Game", "Campus Simulation", "localStorage"],
    featured: true,
    metrics: "MVSR Campus Simulation",
    demoUrl: "https://mvsrrpg.vercel.app",
    imageUrl: "/projects/student-life-rpg1.png",
    screenshots: [
      "/projects/student-life-rpg1.png",
      "/projects/student-life-rpg2.png",
      "/projects/student-life-rpg3.png"
    ]
  },
  {
    id: "proj-missionathon",
    title: "Missionathon Website",
    role: "Technical Coordinator",
    description: "Public and operational website for Missionathon 2026, a 24-hour national hackathon at MVSR Engineering College.",
    longDescription: "Built the public-facing website for Missionathon 2026 (24-Hour National Hackathon, Sangamam 2K26) at MVSR Engineering College while serving as Technical Coordinator. The site handles event details, publicity and coordination for participants.",
    category: "Web & Interactive",
    tags: ["Event Website", "Frontend", "Hackathon", "Technical Coordinator", "Sangamam 2K26"],
    featured: false,
    metrics: "Technical Coordinator",
    demoUrl: "https://missionathon.vercel.app",
    imageUrl: "/projects/missionathon.png",
    screenshots: [
      "/projects/missionathon.png"
    ]
  },
  {
    id: "proj-intelliquery",
    title: "IntelliQuery",
    role: "Frontend Developer",
    description: "Conversational Business Intelligence dashboard using Google Gemini to turn natural-language questions into SQL queries and charts.",
    longDescription: "A conversational Business Intelligence dashboard powered by Google Gemini that translates natural-language questions into SQL queries and visual charts, making data exploration accessible without writing queries manually.",
    category: "AI & Tools",
    tags: ["Google Gemini", "Conversational BI", "SQL Generation", "Data Visualization", "Frontend"],
    featured: false,
    metrics: "Conversational BI",
    imageUrl: "/projects/intelli-query.jpg"
  },
  {
    id: "proj-deepsafe",
    title: "DeepSafe",
    role: "Frontend dev",
    description: "Forensic-grade synthetic media detection platform analyzing neural entropy, video temporal and acoustic spectral signals.",
    longDescription: "A forensic-grade synthetic media detection platform analyzing neural entropy, video temporal and acoustic spectral signals to combat misinformation online. Built during the IEEE TKR Hackconquest 24-hr hackathon, focusing on real-time spatial and facial forgery detection interface workflows.",
    category: "Full Stack",
    tags: ["React", "AI Detection", "Frontend", "Synthetic Media", "TKR Hackconquest"],
    featured: true,
    metrics: "IEEE TKR Hackathon",
    githubUrl: "https://github.com/harshil-kamc/DeepSafe",
    demoUrl: "https://deepsafe-dp.netlify.app/",
    hackathonName: "IEEE TKR Hackconquest",
    hackathonId: "comp-2",
    imageUrl: "/projects/deepsafe.jpg",
    screenshots: [
      "/projects/deepsafe.jpg"
    ]
  },
  {
    id: "proj-pathpilot",
    title: "PathPilot AI",
    role: "Backend dev",
    description: "An intelligent career guidance system providing personalized roadmaps for students and professionals.",
    longDescription: "An intelligent career guidance system providing personalized roadmaps for students and professionals. Developed during the Aethronix Hackathon (Samavarthan 2k26) at MVSR College, powering backend roadmap engines, data models, and adaptive recommendation APIs.",
    category: "AI & Tools",
    tags: ["Node.js", "AI Roadmaps", "Backend", "Career Guidance", "Samavarthan 2k26"],
    featured: true,
    metrics: "Aethronix Hackathon",
    githubUrl: "https://github.com/harshil-kamc/pathpilot-ai",
    demoUrl: "https://pathpilot-ai-ixzl.onrender.com/#",
    hackathonName: "Aethronix Hackathon (Samavarthan 2k26)",
    hackathonId: "comp-8",
    imageUrl: "/projects/pathpilot-ai.jpg",
    screenshots: [
      "/projects/pathpilot-ai.jpg"
    ]
  },
  {
    id: "proj-localoop",
    title: "Localoop",
    role: "Full Stack dev",
    description: "A dynamic platform bridging the gap between citizens and local governance for seamless communication.",
    longDescription: "A dynamic platform bridging the gap between citizens and local governance for seamless communication. Engineered during CodeSangram Online Hackathon by Quizcred & Unstop, creating full-stack community issue logging, verification, and civic engagement pipelines.",
    category: "Full Stack",
    tags: ["Full Stack", "Civic Tech", "Local Governance", "Community", "CodeSangram"],
    featured: true,
    metrics: "CodeSangram Hackathon",
    githubUrl: "https://github.com/harshil-kamc/LocaLoop",
    hackathonName: "CodeSangram Online Hackathon",
    hackathonId: "comp-3",
    imageUrl: "/projects/localoop1.jpg",
    screenshots: [
      "/projects/localoop1.jpg",
      "/projects/localoop2.jpg",
      "https://i.ibb.co/qL8bww5T/IMG-20260912-WA0003.jpg",
      "https://i.ibb.co/TMVFz1z4/IMG-20260912-WA0010.jpg",
      "https://i.ibb.co/bgcmDZBX/IMG-20260912-WA0009.jpg",
      "https://i.ibb.co/zh34XT7L/IMG-20260912-WA0008.jpg",
      "https://i.ibb.co/N6g90kR8/IMG-20260912-WA0007.jpg",
      "https://i.ibb.co/prPvPdDK/IMG-20260912-WA0006.jpg",
      "https://i.ibb.co/rRG2dxV7/IMG-20260912-WA0005.jpg",
      "https://i.ibb.co/pvHFgt70/IMG-20260912-WA0004.jpg"
    ]
  },
  {
    id: "proj-truthnova",
    title: "TruthNova",
    role: "Frontend dev",
    description: "Comprehensive Fake news detection and analysis system built to ensure information integrity.",
    longDescription: "Comprehensive Fake news detection and analysis system built to ensure information integrity. Developed during the GeeksForGeeks Hackfest at GFG Madhapur, successfully solving the official GFG problem statement to win 1st Prize.",
    category: "AI & Tools",
    tags: ["Frontend", "NLP", "Fake News Detection", "1st Prize", "GFG Hackfest"],
    featured: true,
    metrics: "1st Prize Winner",
    hackathonName: "GFG Hackfest (1st Prize Winner)",
    hackathonId: "comp-5",
    imageUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "proj-orbithire",
    title: "OrbitHire",
    role: "Frontend dev",
    description: "A robust full-stack platform tailored for job seekers to connect efficiently with employers.",
    longDescription: "A robust full-stack platform tailored for job seekers to connect efficiently with employers. Engineered during Forge Inspira 2026 at IIT Hyderabad, featuring streamlined candidate workflows and talent-matching UI.",
    category: "Full Stack",
    tags: ["Frontend", "Recruitment Hub", "Job Seeker Platform", "IIT Hyderabad", "Forge Inspira"],
    featured: false,
    metrics: "Forge Inspira (IIT-H)",
    hackathonName: "Forge Inspira 2026",
    hackathonId: "comp-6",
    imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "proj-loan-risk",
    title: "CredShield AI",
    role: "Full Stack dev",
    description: "AI loan lending risk analysis prototype that assesses credit risk for applicants.",
    longDescription: "AI loan lending risk analysis prototype that assesses credit risk for applicants, built with React, Node.js and Express.js. Created during the National AI/ML Hackathon by Vivriti Capital and Yuvaan, IIT Hyderabad.",
    category: "AI & Tools",
    tags: ["React", "Node.js", "Express.js", "Full Stack", "Credit Risk", "Vivriti Hackathon"],
    featured: false,
    metrics: "National AI/ML Hackathon",
    hackathonName: "National AI/ML Hackathon",
    hackathonId: "comp-4",
    imageUrl: "https://i.ibb.co/TDzy8Sj5/image.png",
    screenshots: [
      "https://i.ibb.co/TDzy8Sj5/image.png"
    ]
  },
  {
    id: "proj-clock",
    title: "Analog Clock using MATLAB",
    role: "MATLAB Developer",
    description: "A visually accurate and programmed analog clock interface designed purely utilizing MATLAB scripting.",
    longDescription: "A visually accurate and programmed analog clock interface designed purely utilizing MATLAB scripting with mathematical precision, trigonometric hand rotation transforms, and real-time refresh rendering.",
    category: "Web & Interactive",
    tags: ["MATLAB", "Scripting", "Mathematical Simulation", "Graphics"],
    featured: false,
    metrics: "Mathematical Simulation",
    isOther: true,
    imageUrl: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80"
  }
];

export type SkillGroup = "Languages" | "Web" | "Backend" | "Data" | "Foundations" | "Tools";

export const SKILL_GROUP_COLORS: Record<SkillGroup, string> = {
  Languages: "#00F0FF",
  Web: "#A78BFA",
  Backend: "#34D399",
  Data: "#FBBF24",
  Foundations: "#F472B6",
  Tools: "#94A3B8",
};

/** Where a skill has actually been used: a project id, a competition id, or this site itself */
export type SkillEvidence =
  | { kind: "project"; id: string }
  | { kind: "event"; id: string }
  | { kind: "site"; label: string };

export interface Skill {
  icon: SkillIconName;
  name: string;
  group: SkillGroup;
  summary: string;
  usedIn: SkillEvidence[];
}

export const SKILLS: Skill[] = [
  {
    icon: "c",
    name: "C",
    group: "Languages",
    summary: "Low-level programming, memory management and pointer arithmetic.",
    usedIn: [],
  },
  {
    icon: "python",
    name: "Python",
    group: "Languages",
    summary: "Scripting, algorithmic solutions and modular programs.",
    usedIn: [],
  },
  {
    icon: "java",
    name: "Java",
    group: "Languages",
    summary: "Object-oriented programming with classes and the standard library.",
    usedIn: [],
  },
  {
    icon: "html",
    name: "HTML",
    group: "Web",
    summary: "Semantic structure, the DOM and accessible markup.",
    usedIn: [{ kind: "site", label: "This portfolio" }],
  },
  {
    icon: "css",
    name: "CSS",
    group: "Web",
    summary: "Responsive layouts, 3D transforms and motion.",
    usedIn: [{ kind: "site", label: "This portfolio, including the flipbook" }],
  },
  {
    icon: "react",
    name: "React",
    group: "Web",
    summary: "Component-driven interfaces with hooks and state.",
    usedIn: [
      { kind: "project", id: "proj-deepsafe" },
      { kind: "site", label: "This portfolio" },
    ],
  },
  {
    icon: "nodejs",
    name: "Node.js",
    group: "Backend",
    summary: "Server-side JavaScript for APIs and recommendation logic.",
    usedIn: [
      { kind: "project", id: "proj-pathpilot" },
      { kind: "site", label: "This portfolio's server" },
    ],
  },
  {
    icon: "sql",
    name: "SQL",
    group: "Data",
    summary: "Queries, joins, aggregations and indexing.",
    usedIn: [],
  },
  {
    icon: "rdbms",
    name: "RDBMS",
    group: "Data",
    summary: "Relational models, normalisation and integrity rules.",
    usedIn: [],
  },
  {
    icon: "dsa",
    name: "DSA",
    group: "Foundations",
    summary: "Data structures, complexity analysis and algorithmic problem solving.",
    usedIn: [],
  },
  {
    icon: "git",
    name: "Git & GitHub",
    group: "Tools",
    summary: "Version control and collaboration during hackathon sprints.",
    usedIn: [
      { kind: "project", id: "proj-deepsafe" },
      { kind: "project", id: "proj-pathpilot" },
      { kind: "project", id: "proj-localoop" },
    ],
  },

];
