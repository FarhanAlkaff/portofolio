// data/tools.ts — Tools & tech stack for marquee section

export interface ToolGroup {
  label: string;
  tools: string[];
}

export const toolGroups: ToolGroup[] = [
  {
    label: "Dev",
    tools: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Laravel",
      "CodeIgniter",
      "MySQL",
      "AppScript",
      "Vercel",
    ],
  },
  {
    label: "Creative & Growth",
    tools: [
      "Adobe Photoshop",
      "CapCut Pro",
      "Canva",
      "OBS Studio",
      "Threads",
      "Meta Ads",
    ],
  },
  {
    label: "AI & Workspace",
    tools: [
      "LLM",
      "Gemini",
      "GPT",
      "AI Prompting Workflows",
      "Antigravity",
      "Google Workspace",
    ],
  },
];

export const rowOneTools = toolGroups[0].tools;
export const rowTwoTools = [...toolGroups[1].tools, ...toolGroups[2].tools];

// Flat list for screen readers / metadata
export const allTools = toolGroups.flatMap((g) => g.tools);
