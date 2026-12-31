import Image from "next/image";
import Link from "next/link";
import { StructuredData } from "@/components/site/StructuredData";
import { breadcrumbs, pageMetadata } from "@/lib/site-seo";

const path = "/mindmap/templates/project-plan";
const title = "Free Project Planning Mind Map Template";
const description = "Preview and download a free project planning mind map with milestones, risks and a task checklist. Edit the template in your browser without signing up.";
const preview = {
  url: "/art/project-plan.webp",
  alt: "Project plan mind map with five branches for goals, milestones, risks, people and tasks.",
};
export const metadata = pageMetadata(path, title, description, preview);

export default function ProjectPlanTemplate() {
  return (
    <div className="site-shell">
      <StructuredData entities={[breadcrumbs([{ name: "Mindmap", path: "/mindmap" }, { name: "Project plan template", path }])]} />
      <Link href="/mindmap" className="site-back">← Mindmap</Link>
      <header className="site-intro">
        <h1>Project planning mind map</h1>
        <p>Use this free mind map to set a goal, give each milestone a deadline and list anything that could hold up the project. There’s a separate checklist for your first tasks.</p>
        <div className="site-actions"><a href={`${path}/download`} download className="site-button">Download the JSON template</a><Link href="/app/mindmap" className="site-button site-button-secondary">Open Mindmap</Link></div>
      </header>
      <Image
        src={preview.url}
        alt={preview.alt}
        width={1960}
        height={988}
        sizes="(max-width: 800px) 90vw, 768px"
        className="mt-8 h-auto w-full max-w-3xl rounded-lg"
      />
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
