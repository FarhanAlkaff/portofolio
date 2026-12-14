// data/projects.ts — Curated portfolio projects

export type Category = "web" | "design" | "video" | "ai";

export interface Project {
  slug: string;
  title: string;
  category: Category;
  categoryLabel: string;
  summary: string;
  tools: string[];
  thumbnail: string; // path relative to /public
  year: number;
  role: string;
  challenge: string;
  solution: string;
  outcome: string;
  url?: string;
}

export const projects: Project[] = [
  {
    slug: "alazhar-cairo-plg",
    title: "Al-Azhar Cairo Palembang — School Website",
    category: "web",
    categoryLabel: "Web Dev",
    summary: "Full development and ongoing maintenance of an institutional school website.",
    tools: ["Next.js", "Laravel", "MySQL", "Tailwind CSS"],
    thumbnail: "/images/projects/alazhar-plg.svg",
    year: 2024,
    role: "Full-Stack Developer & Maintainer",
    challenge:
      "The institution needed a modern, fast website that non-technical staff could update and that served students, parents, and teachers reliably.",
    solution:
      "Built a performant Next.js front-end connected to a Laravel CMS back-end, with a MySQL database and clear content workflows.",
    outcome:
      "Reduced page load time significantly and enabled staff to publish news independently without developer involvement.",
    url: "https://alazharcairoplg.sch.id",
  },
  {
    slug: "alazhar-cairo-ungaran",
    title: "Al-Azhar Cairo Ungaran — School Website",
    category: "web",
    categoryLabel: "Web Dev",
    summary: "Developed and maintained the sister institution's web presence.",
    tools: ["CodeIgniter", "MySQL", "Bootstrap"],
    thumbnail: "/images/projects/alazhar-ungaran.svg",
    year: 2024,
    role: "Web Developer",
    challenge: "Matching brand consistency across two sister institutions while accommodating different content needs.",
    solution: "Shared design tokens and component patterns, with separate CMS instances for independent management.",
    outcome: "Both sites now share a consistent visual identity and are managed independently by their respective staff.",
    url: "https://alazharcairoungaran.sch.id",
  },
  {
    slug: "event-portal-registration",
    title: "Event Registration Portal",
    category: "web",
    categoryLabel: "Web Dev",
    summary: "Custom registration portal for large-scale institutional events with real-time capacity management.",
    tools: ["Laravel", "MySQL", "Google Apps Script", "Tailwind CSS"],
    thumbnail: "/images/projects/event-portal.svg",
    year: 2024,
    role: "Back-End Developer",
    challenge: "Manual registration processes caused bottlenecks and data errors for high-volume events.",
    solution:
      "Built a Laravel portal with live capacity counters, automated confirmation emails via Google Apps Script, and an admin dashboard.",
    outcome: "Processed hundreds of registrations without errors, with automated reporting delivered to organizers.",
  },
  {
    slug: "moodle-lms",
    title: "Moodle LMS Platform",
    category: "web",
    categoryLabel: "Web Dev",
    summary: "Deployment, customization, and ongoing maintenance of a Moodle-based learning management system.",
    tools: ["Moodle", "PHP", "MySQL"],
    thumbnail: "/images/projects/moodle.svg",
    year: 2023,
    role: "LMS Administrator & Developer",
    challenge: "The institution needed a scalable eLearning platform tailored to their assessment and course structure.",
    solution:
      "Installed, themed, and configured Moodle with custom quiz flows and grading logic matched to institutional requirements.",
    outcome: "Supported active courses for hundreds of students across multiple academic years.",
  },
  {
    slug: "livestream-visual-package",
    title: "Live-Streaming Visual Package",
    category: "design",
    categoryLabel: "Design",
    summary: "Complete overlay and graphic asset package for multi-platform live broadcasts.",
    tools: ["Adobe Photoshop", "Canva", "OBS Studio"],
    thumbnail: "/images/projects/livestream.svg",
    year: 2024,
    role: "Visual Designer",
    challenge: "Events needed a consistent, professional broadcast look across Instagram, YouTube, and TikTok simultaneously.",
    solution:
      "Designed a full overlay system: lower thirds, animated transitions, end screens, and thumbnail templates adaptable per platform.",
    outcome: "Events consistently received feedback on broadcast quality; templates reused across subsequent events.",
  },
  {
    slug: "event-graphic-design",
    title: "Event Graphic Design System",
    category: "design",
    categoryLabel: "Design",
    summary: "End-to-end visual identity and publication graphics for multi-day institutional events.",
    tools: ["Adobe Photoshop", "Canva"],
    thumbnail: "/images/projects/event-design.svg",
    year: 2024,
    role: "Graphic Designer",
    challenge: "Events needed cohesive visual assets from invitation to post-event recap — all within tight deadlines.",
    solution:
      "Established a minimal design system (palette, type, layout grid) and produced all assets from a single source of truth.",
    outcome: "Delivered 20+ assets per event cycle with zero revision loops after system adoption.",
  },
  {
    slug: "video-editing-capcut",
    title: "Video Editing & CapCut Pro Templates",
    category: "video",
    categoryLabel: "Video & Live",
    summary: "Shot, edited, and packaged reusable CapCut Pro templates for institutional social-media content.",
    tools: ["CapCut Pro", "Adobe Premiere (export)"],
    thumbnail: "/images/projects/video-editing.svg",
    year: 2024,
    role: "Video Editor",
    challenge: "Content teams needed consistent, fast-turnaround video formats that non-editors could operate.",
    solution:
      "Produced a library of CapCut Pro templates with locked sections for brand assets and open sections for variable content.",
    outcome: "Team turnaround for social-media videos dropped from two days to under two hours.",
  },
  {
    slug: "live-broadcast-operations",
    title: "Live Broadcast Operations",
    category: "video",
    categoryLabel: "Video & Live",
    summary: "Full multi-camera live event production using OBS Studio for simultaneous streaming to multiple platforms.",
    tools: ["OBS Studio", "ATEM Mini", "Photoshop"],
    thumbnail: "/images/projects/live-broadcast.svg",
    year: 2024,
    role: "Live Production Operator",
    challenge: "Events required professional-quality live streams to multiple platforms without specialist broadcast hardware.",
    solution:
      "Configured OBS multi-output with custom scenes, overlays, and failover sources; ran real-time direction during events.",
    outcome: "Zero stream drops across multiple high-attendance live events.",
  },
  {
    slug: "ai-workflow-automation",
    title: "AI-Assisted Workflow Automation",
    category: "ai",
    categoryLabel: "AI & Digital",
    summary: "Integrated AI prompting and Google Apps Script automation to cut repetitive production work.",
    tools: ["Google Apps Script", "AI Prompting", "Google Sheets", "Antigravity"],
    thumbnail: "/images/projects/ai-workflow.svg",
    year: 2024,
    role: "Workflow Designer",
    challenge:
      "Repetitive tasks — report generation, content drafts, data aggregation — consumed significant staff time each week.",
    solution:
      "Built AI-assisted prompt workflows and Apps Script automations connected to Google Sheets for data pipelines.",
    outcome: "Reduced weekly manual admin time by an estimated 40% per department using the system.",
  },
];
