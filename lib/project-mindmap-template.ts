import { DEFAULT_SETTINGS, type MMProject } from "@/components/mindmap/types";

const date = Date.UTC(2026, 11, 15);
const timestamps = { created: date, updated: date };

function node(id: string, worldId: string, title: string, subtitle: string, x: number, y: number) {
  return { id, worldId, title, subtitle, x, y, w: 240, h: 114, kind: "text" as const, tags: [], ...timestamps };
}

const nodes: MMProject["nodes"] = {
  project: node("project", "root", "Project plan", "Replace this with your project name.", -120, -58),
  goal: node("goal", "root", "Goal", "What will be different when this is finished?", -120, -255),
  milestones: node("milestones", "root", "Milestones", "Pick dates for a first draft, review and release.", 210, -155),
  risks: node("risks", "root", "Risks", "Which decisions or dependencies could hold it up?", 210, 45),
  people: node("people", "root", "People", "Who owns the work? Who should review it?", -450, -155),
  tasks: { ...node("tasks", "root", "Tasks", "Open this world to plan your next actions.", -450, 45), kind: "world", isWorld: true, childWorldId: "task-world" },
  next: { ...node("next", "task-world", "Next actions", "Turn the first milestone into a few small tasks.", -260, -55), kind: "checklist", h: 220, checklist: [
    { id: "task-scope", text: "Agree on what the first draft includes", done: false },
    { id: "task-owner", text: "Pick a person to own the first draft", done: false },
    { id: "task-review", text: "Book time to review it", done: false },
  ] },
  waiting: node("waiting", "task-world", "Waiting on", "Write down the blocker, who can clear it and when to follow up.", 65, -55),
};

export const projectMindmap: MMProject = {
  version: 1,
  name: "Project plan",
  ...timestamps,
  rootWorldId: "root",
  currentWorldId: "root",
  worlds: {
    root: { id: "root", name: "Project plan", ...timestamps },
    "task-world": { id: "task-world", name: "Tasks", parentWorldId: "root", ...timestamps },
  },
  nodes,
  edges: Object.fromEntries([
    ...["goal", "milestones", "risks", "people", "tasks"].map(to => ({ from: "project", to, worldId: "root" })),
    { from: "next", to: "waiting", worldId: "task-world" },
  ].map(edge => {
    const id = `${edge.from}-${edge.to}`;
    return [id, { id, ...edge, style: "straight", direction: "none", ...timestamps }];
  })),
  tags: {},
  bookmarks: [],
  history: [],
  settings: DEFAULT_SETTINGS,
};
