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
        <h1>Project plan template</h1>
        <p>Use this free mind map to set a goal, give each milestone a deadline and list anything that could hold up the project. There’s a separate checklist for your first tasks.</p>
        <div className="site-actions"><a href={`${path}/download`} download className="site-button">Download the JSON template</a><Link href="/app/mindmap" className="site-button site-button-secondary">Open Mindmap</Link></div>
      </header>
      <section className="site-section">
        <h2>Import the template</h2>
        <ol className="site-copy list-decimal space-y-3 pl-6">
          <li>Download the template and open Mindmap. Importing replaces your current map. To keep a copy, choose <strong>Files &amp; settings → Export JSON</strong> first.</li>
          <li>Choose <strong>Files &amp; settings → Import JSON</strong>, select the downloaded file and confirm.</li>
          <li>Double-click <strong>Project plan</strong> to rename it. On the <strong>Tasks</strong> card, choose <strong>Open world</strong> to edit your checklist.</li>
        </ol>
      </section>
    </div>
  );
}
