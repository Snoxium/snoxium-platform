import Link from "next/link";
import { StructuredData } from "@/components/site/StructuredData";
import { breadcrumbs, pageMetadata } from "@/lib/site-seo";

const path = "/mindmap/templates/project-plan";
const title = "Free Project Planning Mind Map Template";
const description = "Download a free project planning mind map template with goals, milestones, people, risks and a task checklist. Edit it in your browser without signing up.";
export const metadata = pageMetadata(path, title, description);

export default function ProjectPlanTemplate() {
  return (
    <div className="site-shell">
      <StructuredData entities={[breadcrumbs([{ name: "Mindmap", path: "/mindmap" }, { name: "Project plan template", path }])]} />
      <Link href="/mindmap" className="site-back">← Mindmap</Link>
      <header className="site-intro">
        <h1>{title}</h1>
        <p>Put the goal, deadlines, people and risks on one map. Open the Tasks world to break the first milestone into a checklist.</p>
        <div className="site-actions"><a href={`${path}/download`} download className="site-button">Download the JSON template</a><Link href="/app/mindmap" className="site-button site-button-secondary">Open Mindmap</Link></div>
      </header>
      <section className="site-section site-columns" aria-label="Inside the template">
        <div><h2>Plan the project</h2><p>Write one goal and choose a date for the first draft and review. Give each milestone an owner. Use Risks to list decisions or dependencies that could hold up the plan.</p></div>
        <div><h2>Plan the next actions</h2><p>Double-click Tasks to open a separate canvas with a checklist. Keep unfinished work under Next actions. Add blockers to Waiting on with someone to follow up with.</p></div>
      </section>
      <section className="site-section">
        <h2>Import the template</h2>
        <ol className="site-copy list-decimal space-y-3 pl-6">
          <li>Download the JSON file and open Mindmap. If you already have a map, back it up from <strong>Files &amp; settings → Export JSON</strong>.</li>
          <li>Choose <strong>Files &amp; settings → Import JSON</strong> and select the template file. Confirm when you’re ready to replace the map in your browser.</li>
          <li>Rename the main card and edit each branch. Export a PNG of the current world to share an image or a JSON file to keep editing later.</li>
        </ol>
      </section>
    </div>
  );
}
