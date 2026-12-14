// data/experience.ts — Professional experience highlights

export interface Experience {
  id: string;
  domain: string;
  title: string;
  description: string;
  highlights: string[];
  tools: string[];
}

export const experiences: Experience[] = [
  {
    id: "web",
    domain: "Web Development & System Maintenance",
    title: "Website & Platform Developer",
    description:
      "Built, developed, and maintained institutional websites, event registration portals, and Moodle LMS deployments. Also handled periodic software and hardware maintenance.",
    highlights: [
      "Developed and maintained school websites for two Al-Azhar Cairo institutions",
      "Built a custom event registration portal handling high-volume participant data",
      "Deployed and configured a Moodle LMS platform for institutional assessment",
      "Set up Google Apps Script automations connected to institutional workflows",
    ],
    tools: ["Next.js", "Laravel", "CodeIgniter", "TypeScript", "MySQL", "Google Apps Script", "Vercel"],
  },
  {
    id: "design",
    domain: "Event & Live-Streaming Visual Design",
    title: "Graphic & Visual Designer",
    description:
      "Designed visual systems for events, social media publications, and live-streaming packages — overlays, lower thirds, animated transitions, and thumbnail templates.",
    highlights: [
      "Produced complete overlay and graphic asset packages for multi-platform live streams",
      "Designed end-to-end visual identities for multi-day institutional events",
      "Maintained design consistency across Instagram, YouTube, and TikTok broadcasts",
    ],
    tools: ["Adobe Photoshop", "Canva"],
  },
  {
    id: "video",
    domain: "Video Shooting, Editing & Live Production",
    title: "Video Producer & Live Operator",
    description:
      "Produced content from shooting through to final edit, built reusable CapCut Pro templates, and operated multi-camera live broadcasts using OBS Studio.",
    highlights: [
      "Shot and edited institutional video content for social media and documentation",
      "Built a CapCut Pro template library that reduced team turnaround from two days to under two hours",
      "Operated zero-downtime live streams across multiple high-attendance events",
    ],
    tools: ["CapCut Pro", "OBS Studio", "ATEM Mini"],
  },
  {
    id: "ai",
    domain: "AI-Assisted Workflows & Digital Automation",
    title: "Workflow Designer",
    description:
      "Integrated AI prompting and scripting to accelerate creative, operational, and product-development workflows.",
    highlights: [
      "Built AI-assisted prompt workflows that reduced content-draft time significantly",
      "Created Google Apps Script automations for data aggregation and report generation",
      "Developed digital products using Antigravity and AI-assisted development pipelines",
    ],
    tools: ["AI Prompting", "Google Apps Script", "Antigravity", "Google Sheets"],
  },
];
