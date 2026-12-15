import Link from "next/link";
import { StructuredData } from "@/components/site/StructuredData";
import { breadcrumbs, pageMetadata, siteUrl } from "@/lib/site-seo";

const title = "Free Online Mind Map Maker";
const description = "Make a mind map in your browser without an account. Connect ideas, group them into worlds, and export your map as a PNG or JSON file.";
export const metadata = pageMetadata("/mindmap", `${title} – No Sign-Up, PNG Export`, description);

export default function MindmapLanding() {
  return (
    <div className="site-shell">
      <StructuredData entities={[
        breadcrumbs([{ name: "Snoxium Games", path: "/" }, { name: "Mindmap", path: "/mindmap" }]),
        { "@type": "WebApplication", name: "Snoxium Mindmap", url: siteUrl("/mindmap"), description, applicationCategory: "ProductivityApplication", offers: { "@type": "Offer", price: 0, priceCurrency: "GBP" } },
      ]} />
      <header className="site-intro">
        <h1>{title}</h1>
        <p>{description}</p>
        <div className="site-actions"><Link href="/app/mindmap" className="site-button">Open Mindmap <span aria-hidden>→</span></Link></div>
      </header>
      <section className="site-section">
        <h2>Make your first mind map</h2>
        <ol className="site-copy list-decimal space-y-3 pl-6">
          <li>Use <strong>+ Node</strong> to add your main idea, then add related notes and connect them.</li>
          <li>Use <strong>+ World</strong> when part of the map needs its own canvas. Use the world path at the top to go back to the main map.</li>
          <li>Open <strong>Files &amp; settings</strong> to export the current world as a PNG or save all worlds as a JSON backup.</li>
        </ol>
      </section>
      <section className="site-section site-columns" aria-label="Saving and sharing">
        <div><h2>Where your map lives</h2><p>Mindmap saves in the browser you’re using. Download a JSON backup before clearing your browser data or moving to another device.</p></div>
        <div><h2>Share a map or keep editing</h2><p>Share a PNG when someone only needs to see the map. Send the JSON file if they need to import it and make changes in their own browser.</p></div>
      </section>
      <section className="site-section">
        <h2>Start with a project plan</h2>
        <p className="site-copy">The template includes goals, milestones, people, risks and a separate task checklist.</p>
        <Link href="/mindmap/templates/project-plan" className="site-back">Get the project planning mind map template →</Link>
      </section>
    </div>
  );
}
