import { RECOVERY_KEY, SNAPSHOT_KEY, STORAGE_KEY } from "@/components/mindmap/storage-keys";
import { siteOrigin } from "@/lib/site-domain";

export function GET() {
  return new Response(`<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Recover a saved Mindmap | Snoxium</title>
<style>
  :root { color-scheme: dark; font: 1rem/1.6 system-ui, sans-serif; background: #131517; color: #eee; }
  main { max-width: 40rem; margin: 12vh auto; padding: 0 1.4rem; }
  a { color: #b5dbc7; }
  label { display: block; }
  select, button { font: inherit; padding: .5rem .65rem; max-width: 100%; margin: .4rem 0; }
</style>
<main>
  <h1>Recover a saved Mindmap</h1>
  <p>Use the same browser and profile where you last saved your map on www.snoxium.com.</p>
  <p id="status" role="status"></p>
  <div id="downloads" hidden>
    <label for="backup">Saved map or snapshot</label>
    <select id="backup"></select>
    <button id="download" type="button">Download JSON</button>
  </div>
  <noscript>Enable JavaScript to read your saved maps from this browser.</noscript>
  <p>Then <a href="${siteOrigin}/app/mindmap">open Mindmap on snoxium.com</a> and choose <strong>Files &amp; settings → Import JSON</strong>.</p>
</main>
<script>
  const status = document.getElementById("status");
  const select = document.getElementById("backup");
  const backups = [];

  function addBackup(label, raw) {
    if (typeof raw !== "string" || !raw) return;
    select.add(new Option(label, String(backups.length)));
    backups.push(raw);
  }

  try {
    addBackup("Last saved map", localStorage.getItem(${JSON.stringify(STORAGE_KEY)}));
    addBackup("Recovery copy", localStorage.getItem(${JSON.stringify(RECOVERY_KEY)}));
    const snapshots = JSON.parse(localStorage.getItem(${JSON.stringify(SNAPSHOT_KEY)}) ?? "[]");
    if (Array.isArray(snapshots)) {
      for (const snapshot of snapshots.slice().reverse()) {
        addBackup(snapshot?.name || "Snapshot", snapshot?.data);
      }
    }
  } catch {
    status.textContent = "Some saved data could not be read from this browser.";
  }

  if (backups.length) {
    document.getElementById("downloads").hidden = false;
    document.getElementById("download").addEventListener("click", () => {
      const url = URL.createObjectURL(new Blob([backups[Number(select.value)]], { type: "application/json" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = "snoxium-mindmap.json";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  } else if (!status.textContent) {
    status.textContent = "No saved maps or snapshots were found in this browser profile.";
  }
</script>
</html>`, {
    headers: {
      "Cache-Control": "no-store",
      "Content-Security-Policy": "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex",
    },
  });
}
