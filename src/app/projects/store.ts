export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  featured?: boolean;
  category?: string;
  duration?: string;
  team?: string;
  highlights?: string[];
}

export const projects: Project[] = [
  {
    id: "raincouver",
    title: "Raincouver",
    description:
      "Explore Vancouver’s rain history and check live radar.",
    longDescription:
      "How much of a rainy day in Vancouver is actually wet? I built Raincouver to find out. Using hourly weather records from Vancouver Harbour, I found that 67% of rainy days still had four or more dry hours in a row between 9 am and 5 pm.",
    technologies: ["JavaScript", "Node.js", "Python", "Vercel"],
    liveUrl: "https://raincouver.app/",
    githubUrl: "https://github.com/ktalebian/raincover",
    imageUrl: "https://raincouver.app/assets/raincouver.jpg",
    category: "Web Development",
    team: "Solo project",
    highlights: [
      "Explore a rain calendar built from 3,469 days of complete observations from 2016 to 2025.",
      "Compare travel dates or check how often a specific time stayed dry for an outdoor event.",
      "Check live radar and the last 24 hours of rainfall from Environment Canada.",
    ],
  },
  {
    id: "sogi123",
    title: "SOGI 123 Archive",
    description:
      "Search SOGI 123 teaching materials in English and French.",
    longDescription:
      "I built an independent archive of the SOGI 123 website so teachers and families can keep finding lesson plans, classroom tools and answers to common questions about sexual orientation and gender identity. The original materials and credits are preserved in both languages.",
    technologies: ["Node.js", "Python", "Cheerio", "Vercel"],
    liveUrl: "https://sogi123archive.org/",
    githubUrl: "https://github.com/ktalebian/sogi123",
    imageUrl: "https://sogi123archive.org/wp-content/uploads/2024/05/sogihero.jpg",
    category: "Digital Preservation",
    team: "Solo project",
    highlights: [
      "Kept the original HTML and file checksums so the archive can be verified.",
      "Built resource indexes that work without JavaScript.",
      "Created a guide to updated links for references in archived PDFs.",
    ],
  },
  {
    id: "twilio-signature-cli",
    title: "Twilio Signature CLI",
    description: "A command-line tool for generating Twilio signatures.",
    longDescription:
      "A command-line tool for generating Twilio signatures. This tool is useful for developers who need to generate signatures for Twilio API requests.",
    technologies: ["Node.js", "TypeScript"],
    githubUrl: "https://github.com/ktalebian/twilio-signature-cli",
    featured: false,
    category: "Command-Line Tools",
    duration: "1 day",
    team: "Solo project",
  },
  {
    id: "resume-builder",
    title: "Resume Builder",
    description: "A web application for building professional resumes.",
    longDescription:
      "A web application for building professional resumes. My personal resume on this website is built using this tool.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://www.koushatalebian.com/public/resume.pdf",
    githubUrl: "https://github.com/ktalebian/resume-builder",
    featured: false,
    category: "Web Development",
    duration: "1 day",
    team: "Solo project",
  },
  {
    id: "personal-website",
    title: "Personal Website",
    description: "iOS-themed personal portfolio website.",
    longDescription:
      "A modern, responsive personal portfolio website that mimics the iOS interface. Features include a dock-based navigation system, interactive contact information with copy-to-clipboard features, and a showcase of professional experience and projects.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "React Icons"],
    liveUrl: "https://ousha.me",
    githubUrl: "https://github.com/ktalebian/website",
    featured: true,
    category: "Web Development",
    duration: "2 weeks",
    team: "Solo project",
  },
  {
    id: "common-ground",
    title: "Common Ground",
    description:
      "Full-stack event platform with 2,000+ users, 3,000+ tickets sold, and $50k+ revenue. Built on Ts.Ed, React and Aurora MySQL.",
    longDescription:
      "Built a comprehensive event platform from scratch over 2 years that has grown to serve over 2,000+ users and generated $50k+ in revenue through 3,000+ ticket sales. The platform features a complete AWS deployment pipeline, TsEd backend infrastructure, and React frontend distributed via CloudFront. Includes a full backend management system for employees and a dedicated portal for hosts to manage their events and users.",
    technologies: [
      "TsEd",
      "React",
      "AWS",
      "CloudFront",
      "Node.js",
      "TypeScript",
      "ElasticSearch",
      "OpenAI",
    ],
    liveUrl: "https://joincommonground.com",
    featured: true,
    category: "Full-Stack Platform",
    duration: "2 years",
    team: "Co-Founder",
    highlights: [
      "2,000+ active users on the platform",
      "3,000+ tickets sold through the system",
      "$50k+ revenue generated",
      "Built entire AWS deployment pipeline from scratch",
      "TsEd backend with React frontend on CloudFront",
      "Full backend management system for employees",
      "Host portal for event and user management",
    ],
  },
  {
    id: "sk-cloud-computing",
    title: "S&K Cloud Computing",
    description:
      "Co-founded cloud computing solution for municipal governments with automatic Excel exporting and calendar syncing capabilities.",
    longDescription:
      "Co-founded a cloud computing startup focused on providing digital solutions for municipal governments. Working with three customers, most notably a municipality government, with two additional districts showing interest. The platform revolutionized office practices by providing intuitive digital interfaces that eliminated staff learning curves while maintaining familiar workflows.",
    technologies: [
      "AngularJS",
      "Laravel",
      "Excel Integration",
      "Calendar Sync",
    ],
    featured: false,
    category: "Enterprise Software",
    duration: "2 years",
    team: "Co-Founder",
    highlights: [
      "Successfully onboarded 3 customers, including a municipality government agency.",
      "Developed intuitive UX/UI that mimics existing office practices",
      "Implemented MVW pattern frontend with AngularJS",
      "Built MVC pattern backend with Laravel",
      "Created automatic Excel export functionality",
      "Integrated Google/Apple calendar syncing",
      "Eliminated staff learning curve through familiar interface design",
    ],
  },
];
