import Link from "next/link";
import type { Metadata } from "next";
import { MindMapPageShell } from "@/components/mindmap/MindMapPageShell";
import { mindmapTransferPath, oldSiteOrigin } from "@/lib/site-domain";

export const metadata: Metadata = {
  title: "Mindmap",
  description: "Draw a mind map, connect notes and save a copy in your browser.",
  robots: { index: false, follow: true },
};

export default function MindMapPage() {
  return (
    <div className="mx-auto w-full max-w-[1600px] px-3 py-3 md:px-5 md:py-4">
      <div className="mb-2 px-2 pt-2">
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">Mindmap</h1>
        <p className="mt-1 text-sm leading-6 text-zinc-200/70">
          <Link className="text-cyan-200 underline underline-offset-4" href="/mindmap">Mindmap guide</Link>{" · "}
          <a className="text-cyan-200 underline underline-offset-4" href={`${oldSiteOrigin}${mindmapTransferPath}`}>
            Recover a map saved on www
          </a>
        </p>
      </div>
      <MindMapPageShell />
    </div>
  );
}
