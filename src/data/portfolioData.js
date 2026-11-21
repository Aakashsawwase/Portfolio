export const personalInfo = {
  name: "Aakash Sawwase",
  title: "Full Stack Developer",
  email: "akashsawwase12345@gmail.com",
  phone: "+91 7498995707",
  location: "Pune, India",
  github: "https://github.com/Aakashsawwase",
  linkedin: "https://www.linkedin.com/in/aakashsawwase/",
  resumeUrl: "/resume.pdf",
  profileImage: "/aakash.jpg",
  summary:
    "Full Stack Developer with hands-on experience building end-to-end web applications using JavaScript, React.js, Node.js, Express.js, MongoDB, and FastAPI. Developed a server-rendered listing platform and a real-time WebRTC video conferencing application with features including RESTful APIs, database modelling, real-time communication, authentication, and responsive interfaces. Familiar with Data Structures and Algorithms, Object-Oriented Programming, DBMS, and Computer Networks. Seeking an entry-level Full Stack Developer role to contribute to scalable web applications and deliver complete features across the frontend and backend.",
  tagline:
    "Transforming ideas into scalable web applications with modern full-stack architectures. Passionate about real-time communications, responsive frontends, and robust backend engineering.",
};

export const technicalSkills = [
  { name: "React.js", category: "Frontend", icon: "react" },
  { name: "JavaScript", category: "Languages", icon: "javascript" },
  { name: "Node.js", category: "Backend", icon: "nodejs" },
  { name: "Express.js", category: "Backend", icon: "express" },
  { name: "MongoDB", category: "Databases", icon: "mongodb" },
  { name: "FastAPI", category: "Backend", icon: "fastapi" },
  { name: "HTML5", category: "Frontend", icon: "html5" },
  { name: "CSS3", category: "Frontend", icon: "css3" },
  { name: "Bootstrap", category: "Frontend", icon: "bootstrap" },
  { name: "SQL / MySQL", category: "Databases", icon: "mysql" },
];

export const toolsAndPlatforms = [
  { name: "Git", category: "Version Control", icon: "git" },
  { name: "GitHub", category: "Collaboration", icon: "github" },
  { name: "VS Code", category: "Development", icon: "vscode" },
  { name: "RESTful APIs", category: "Architecture", icon: "api" },
  { name: "Firebase Auth & FCM", category: "Cloud Services", icon: "firebase" },
  { name: "Firebase Realtime DB", category: "Databases", icon: "firebasedb" },
  { name: "ESP32 Firmware", category: "IoT & Hardware", icon: "cpu" },
  { name: "Mongoose ODM", category: "Databases", icon: "database" },
];

export const projects = [
  {
    id: "zoom-clone",
    title: "ZoomClone: Real-Time WebRTC Video Conferencing Platform",
    shortTitle: "ZoomClone WebRTC",
    tagline: "High-performance multi-user video conferencing with custom Socket.io signaling",
    description:
      "A full-stack real-time video conferencing application supporting multi-user audio, video, and screen sharing using WebRTC peer connections and a custom Socket.io signaling server. Features live event broadcasting for participant status synchronization, floating reaction animations, and raise-hand notifications across active rooms.",
    details: [
      "Developed a full-stack video conferencing application supporting multi-user audio, video, and screen sharing using WebRTC peer connections and a custom Socket.io signaling server.",
      "Implemented real-time event broadcasting for participant status synchronization, floating reaction animations, and raise-hand notifications across active meeting rooms.",
      "Integrated hardware device switching using the browser enumerateDevices() API for camera and microphone selection, along with client-side call recording using the MediaRecorder API.",
      "Developed RESTful APIs using Express.js and MongoDB for authentication and meeting history, and built a responsive pre-call lobby, live meeting interface, and chat functionality.",
    ],
    technologies: ["WebRTC", "Socket.io", "React.js", "Node.js", "Express.js", "MongoDB", "MediaRecorder API"],
    github: "https://github.com/Aakashsawwase/video-conferencing-.git",
    liveDemo: "https://github.com/Aakashsawwase/video-conferencing-.git",
    badge: "Featured Full-Stack",
    color: "from-blue-600/30 to-red-600/30",
  },
  {
    id: "wanderlust",
    title: "WanderLust: Full-Stack Travel and Listing Platform",
    shortTitle: "WanderLust Travel Platform",
    tagline: "Comprehensive travel and accommodation listing system with RESTful MVC architecture",
    description:
      "A full-stack travel and listing platform implementing complete CRUD operations through GET, POST, PUT, and DELETE routes. Structured with modular controllers, Express.js middleware, MongoDB schemas, and dynamic server-rendered interfaces.",
    details: [
      "Built a full-stack travel and listing platform implementing CRUD operations through GET, POST, PUT, and DELETE routes.",
      "Structured the backend using Express.js routes, controllers, and middleware to separate request handling from business logic.",
      "Designed and implemented MongoDB data models using Mongoose schemas for listing and user information.",
      "Developed dynamic server-rendered interfaces using EJS for listing discovery, detail views, creation, and editing workflows.",
      "Used Git and GitHub for version control, collaboration, and project management.",
    ],
    technologies: ["Node.js", "Express.js", "MongoDB", "Mongoose", "EJS", "RESTful APIs", "Git & GitHub"],
    github: "https://github.com/Aakashsawwase",
    liveDemo: "https://github.com/Aakashsawwase",
    badge: "Full-Stack CRUD",
    color: "from-orange-600/30 to-red-600/30",
  },
];

export const experienceData = [
  {
    role: "Project Team Lead & Development Coordinator",
    organization: "Project Teams & Competition Initiatives",
    period: "2023 – Present",
    type: "Leadership & Development",
    location: "Pune, India",
    description:
      "Led technical project teams and competition initiatives, coordinating development milestones, sprint tasks, and delivering functional full-stack web applications on schedule.",
    highlights: [
      "Coordinated cross-functional tasks across frontend and backend modules.",
      "Ensured code quality, Git version control, and timely delivery of working prototypes.",
    ],
  },
  {
    role: "Peer Counselor (Certified)",
    organization: "GHRCEM, Pune",
    period: "Academic Initiative",
    type: "Counseling & Leadership",
    location: "Pune, India",
    description:
      "Completed a rigorous 100-hour peer counselling training program involving theoretical and practical training, developing high-level communication, conflict resolution, and active-listening skills.",
    highlights: [
      "100 hours of structured theoretical and practical human interaction training.",
      "Fostered empathetic communication, student mentorship, and collaborative problem-solving.",
    ],
  },
];

export const educationData = [
  {
    degree: "B.Tech in Electronics and Telecommunication Engineering",
    institution: "G.H. Raisoni College of Engineering and Management (GHRCEM), Pune",
    period: "2023 – 2027",
    location: "Pune, India",
    status: "Pursuing",
    description:
      "Engineering coursework and practical lab work with strong emphasis on software engineering, computer science fundamentals, and full-stack development. Active in technical projects, competition initiatives, and peer counselling.",
    coursework: [
      "Data Structures and Algorithms",
      "Object-Oriented Programming (OOP)",
      "Database Management Systems (DBMS)",
      "Computer Networks",
    ],
  },
];

export const leadershipAndActivities = [
  {
    title: "Project Teams & Competition Initiatives",
    organization: "Academic & Tech Competitions",
    description:
      "Led development teams and competition initiatives, coordinating architecture tasks and delivering working software products on schedule.",
    category: "Leadership",
  },
  {
    title: "100-Hour Peer Counseling Program",
    organization: "GHRCEM, Pune",
    description:
      "Completed a comprehensive 100-hour peer counselling training program involving theoretical and practical training, strengthening active listening and peer guidance.",
    category: "Mentorship",
  },
  {
    title: "Open Source Development & Version Control",
    organization: "GitHub Community",
    description:
      "Authored and maintained open-source repositories including WebRTC video conferencing systems and full-stack web platforms using Git workflows.",
    category: "Engineering",
  },
];

export const certifications = [
  {
    id: "deloitte-data-analytics",
    title: "Data Analytics",
    issuer: "Deloitte",
    description:
      "Credential demonstrating proficiency in Data Analytics methodologies, data interpretation, analytical problem solving, and business intelligence.",
  },
];

export const coreCompetencies = [
  {
    title: "Data Structures & Algorithms",
    description: "Algorithmic problem solving, complexity analysis, data organization, and efficient computation.",
    icon: "code",
  },
  {
    title: "Object-Oriented Programming",
    description: "Modularity, encapsulation, inheritance, polymorphism, and reusable architectural design.",
    icon: "layers",
  },
  {
    title: "Database Management Systems",
    description: "Relational schema design, NoSQL document modeling, indexing, ACID transactions, and Mongoose schemas.",
    icon: "database",
  },
  {
    title: "Computer Networks",
    description: "Network protocols, WebSockets, WebRTC peer-to-peer streaming, TCP/IP, and RESTful client-server models.",
    icon: "network",
  },
];
