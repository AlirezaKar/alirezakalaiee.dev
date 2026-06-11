export interface Project {
  title: string;
  description: string;
  thumbnail: string;
  images: string[];
  demoGif?: string;
  features: string[];
  ctaText: string;
  ctaLink: string;
}

export interface Skill {
  name: string;
  icon: string;
}

export interface EducationEntry {
  institution: string;
  period: string;
  degree?: string;
  details?: string[];
}

export interface LanguageEntry {
  name: string;
  proficiency: string;
}

export const profile = {
  name: "Alireza Kalaiee",
  headline:
    "Electrical Engineering Student @ K. N. Toosi University | Full-Stack Web Development",
  location: "Tehran, Tehran Province, Iran",
  image: "/images/me.png",
};

export const contact = {
  linkedin: "https://www.linkedin.com/in/alireza-kalaie-a57389278/",
  github: "https://github.com/AlirezaKar",
  phone: "09106165392",
  email: "alireza.k.python1384@gmail.com",
};

export const about = [
  "I am a second-year Electrical Engineering student at K. N. Toosi University of Technology with a strong passion for software development, web technologies, and computer vision.",
  "Over the past several years, I have focused primarily on Python development and have built a solid foundation in backend engineering using Django and Django REST Framework. I have completed multiple Django training programs and applied these skills in real-world projects involving web application development, database design, and deployment.",
  "My experience includes developing full-stack web applications using Django, React, Next.js, PostgreSQL, and REST APIs with the assistance of AI tools and Vibe Coding.",
  "Currently, I am seeking opportunities to further develop my skills in backend development, full-stack web engineering, and software development while continuing my academic studies.",
];

export const technicalSkills = [
  "Python",
  "Django & Django REST Framework",
  "PostgreSQL & SQLite",
  "REST APIs",
  "HTML5, CSS, Bootstrap",
  "React & Next.js",
  "OpenCV & YOLO",
  "Git & GitHub",
  "Vibe Coding",
  "Linux & Windows",
  "WordPress Headless WordPress Implementation",
];

export const skills: Skill[] = [
  { name: "Vibe Coding", icon: "/icons/skills/vs_code.svg" },
  { name: "Next.js", icon: "/icons/skills/nextjs.svg" },
  { name: "WordPress", icon: "/icons/skills/wordpress.svg" },
  { name: "SQLite", icon: "/icons/skills/sqlite.svg" },
  { name: "PostgreSQL", icon: "/icons/skills/postgresql.svg" },
  { name: "Full-Stack Development", icon: "/icons/skills/web.svg" },
  { name: "React.js", icon: "/icons/skills/react.svg" },
  { name: "Open CV", icon: "/icons/skills/eye.svg" },
  { name: "Git", icon: "/icons/skills/git.svg" },
  { name: "GitHub", icon: "/icons/skills/github.svg" },
  { name: "Bootstrap (Framework)", icon: "/icons/skills/bootstrap.svg" },
  { name: "Django", icon: "/icons/skills/django.svg" },
  { name: "Django REST Framework", icon: "/icons/skills/rest.svg" },
  { name: "Django ORM", icon: "/icons/skills/query.svg" },
  { name: "Database Architecture", icon: "/icons/skills/database.svg" },
  { name: "HTML5", icon: "/icons/skills/html5.svg" },
  { name: "Python (Programming Language)", icon: "/icons/skills/python.svg" },
];

export const education: EducationEntry[] = [
  {
    institution: "K. N. Toosi University of Technology",
    period: "Present",
    degree: "Bachelor's degree, Electrical Engineering",
    details: [
      "MATLAB",
      "Circuit Analysis",
      "Full-Stack Development",
      "React.js",
      "Vibe Coding",
    ],
  },
  {
    institution: "Salam High School",
    period: "Jan 2018 - Aug 2024",
    details: ["Grade: 19.86"],
  },
];

export const languages: LanguageEntry[] = [
  { name: "English", proficiency: "Professional working proficiency" },
  { name: "German", proficiency: "Limited working proficiency" },
  { name: "Persian", proficiency: "Native" },
];

export const projects: Project[] = [
  {
    title: "Cluna CustomerClub",
    description:
      "A project built with Django (backend) and Next.JS (Frontend) for the goal of providing customer club service to our customers across all the supported resturants. Both online and in person services are available.",
    thumbnail: "/images/cc1.png",
    images: [
      "/images/cc1.png",
      "/images/cc2.png",
      "/images/cc3.png",
      "/images/ccm1.png",
      "/images/ccm2.png",
    ],
    features: [
      "SMS verification login",
      "Authentication using NFC tags",
      "Shop / Branch management",
      "AI predicted customer product offer",
      "PostgreSQL",
      "Django REST API",
    ],
    ctaText: "Visit",
    ctaLink: "#",
  },
  {
    title: "E-Commerce Sweats online shop",
    description:
      "A project built with Django & Next.JS. The main product of this website is Sweats, candies and cakes.",
    thumbnail: "/images/no-image.png",
    images: [
      "/images/no-image.png",
      "/images/no-image.png",
      "/images/no-image.png",
      "/images/no-image.png",
    ],
    features: [
      "SMS Verification login",
      "SMPT Email notification",
      "Wallet",
      "Blog",
      "Courses and Tutorials",
      "In-App superuser managemnet",
      "Custom Product Feature",
      "chat Widget",
    ],
    ctaText: "Visit",
    ctaLink: "#",
  },
];
