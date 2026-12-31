import Link from "next/link";
import { StructuredData } from "@/components/site/StructuredData";
import { breadcrumbs, pageMetadata, siteUrl } from "@/lib/site-seo";

const title = "Free Online Mind Map Maker";
const description = "Make a mind map in your browser without signing up. Connect ideas, give each branch its own canvas and export a PNG or an editable JSON file.";
export const metadata = pageMetadata("/mindmap", `${title} – No Sign-Up`, description);

export default function MindmapLanding() {
  return (
    <div className="site-shell">
      <StructuredData entities={[
        breadcrumbs([{ name: "Snoxium Games", path: "/" }, { name: "Mindmap", path: "/mindmap" }]),
        { "@type": "WebApplication", name: "Snoxium Mindmap", url: siteUrl("/mindmap"), description, applicationCategory: "ProductivityApplication", offers: { "@type": "Offer", price: 0, priceCurrency: "GBP" } },
      ]} />
      <header className="site-intro">
        <h1>{title}</h1>
        <p>Draw a mind map without signing up. Your work stays in this browser.</p>
        <div className="site-actions">
          <Link href="/app/mindmap" className="site-button">Open Mindmap <span aria-hidden>→</span></Link>
          <Link href="/mindmap/templates/project-plan" className="site-button site-button-secondary">Project planning mind map</Link>
        </div>
      </header>
      <section className="site-section">
        <h2>How to make a mind map</h2>
        <ol className="site-copy list-decimal space-y-3 pl-6">
          <li>Choose <strong>+ Node</strong> to add an idea. Double-click the note to edit it.</li>
          <li>Add a second note, then drag a dot from one note to the other to connect them.</li>
          <li>Choose <strong>+ World</strong> to give a branch its own canvas. Use <strong>Open world</strong> to go inside and the path at the top to return.</li>
        </ol>
      </section>
      <section className="site-section">
        <h2>Plan a project with a mind map</h2>
        <p className="site-copy">For a game launch, put the game’s name in the centre. Add branches for the demo, playtests and release. Give playtests their own world so you can track bugs and feedback without crowding the launch plan.</p>
      </section>
      <section className="site-section">
        <h2>Save or share your map</h2>
        <p className="site-copy">In <strong>Files &amp; settings</strong>, choose <strong>PNG</strong> for an image of the current world. Choose <strong>Export JSON</strong> to back up all your worlds or keep editing on another device.</p>
      </section>
    </div>
  );
}
