import { projectMindmap } from "@/lib/project-mindmap-template";

export const dynamic = "force-static";

export function GET() {
  return Response.json(projectMindmap, {
    headers: {
      "Content-Disposition": 'attachment; filename="snoxium-project-mind-map.json"',
      "X-Robots-Tag": "noindex",
    },
  });
}
