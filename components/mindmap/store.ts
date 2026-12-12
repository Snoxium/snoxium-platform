"use client";

import type {
  MMProject,
  MMNode,
  MMEdge,
  MMWorld,
  MMUIState,
  MMTag,
  NodeKind,
  MMColor,
  NodeStatus,
  ChecklistItem,
  MMCameraBookmark,
} from "./types";
import { DEFAULT_SETTINGS } from "./types";
import { uid, clamp, colorForString } from "./engine";
import { useSyncExternalStore } from "react";
import { parseProject } from "./validation";

const STORAGE_KEY = "snoxium.mindmap.v1";
const SNAPSHOT_KEY = "snoxium.mindmap.snapshots.v1";
const AUTOSAVE_KEY = "snoxium.mindmap.autosave";
const RECOVERY_KEY = `${STORAGE_KEY}.recovery`;
const MAX_HISTORY = 200;

export interface StoreShape {
  project: MMProject;
  ui: MMUIState;
  camera: { x: number; y: number; zoom: number };
  version: number;
  saveError: string | null;
  lastSavedAt: number | null;
  dirty: boolean;
  recoveryRaw: string | null;
  needsInitialFit: boolean;
}

function makeDefaultWorlds(): Record<string, MMWorld> {
  const root = uid();
  const now = Date.now();
  return {
    [root]: {
      id: root,
      name: "Root World",
      emoji: "🌍",
      camera: { x: 0, y: 0, zoom: 1 },
      created: now,
      updated: now,
    },
  };
}

function seededProject(): MMProject {
  const worlds = makeDefaultWorlds();
  const rootWorldId = Object.keys(worlds)[0];
  const project: MMProject = {
    version: 1,
    name: "My Mindmap",
    created: Date.now(),
    updated: Date.now(),
    rootWorldId,
    currentWorldId: rootWorldId,
    worlds,
    nodes: {},
    edges: {},
    tags: {},
    bookmarks: [],
    history: [],
    settings: { ...DEFAULT_SETTINGS },
  };
  const centerNode = createNode(project, {
    worldId: rootWorldId,
    title: "Welcome to Snoxium Mindmap",
    subtitle: "Double-click to edit · Drag a connection dot to link",
    kind: "text",
    x: -120,
    y: -60,
    w: 300,
    h: 140,
  });
  const idea = createNode(project, {
    worldId: rootWorldId,
    title: "Ideas",
    subtitle: "Branch out with child nodes",
    kind: "text",
    x: -360,
    y: -240,
    w: 220,
    h: 110,
    color: { fill: "#22d3ee14", stroke: "#22d3ee" },
    tags: [],
  });
  const todo = createNode(project, {
    worldId: rootWorldId,
    title: "Todo Board",
    kind: "checklist",
    x: 240,
    y: -240,
    w: 260,
    h: 160,
    color: { fill: "#f472b614", stroke: "#f472b6" },
  });
  todo.checklist = [
    { id: uid(), text: "Explore nodes", done: true },
    { id: uid(), text: "Connect worlds", done: false },
    { id: uid(), text: "Export to JSON", done: false },
  ];
  const worldNode = createNode(project, {
    worldId: rootWorldId,
    title: "Sub-World",
    subtitle: "Double-click to enter its infinite canvas",
    kind: "world",
    x: -40,
    y: 180,
    w: 240,
    h: 120,
    color: { fill: "#a78bfa14", stroke: "#a78bfa" },
  });
  worldNode.isWorld = true;
  worldNode.childWorldId = createChildWorld(project, rootWorldId, "Sub-World", "🧩");
  createEdge(project, { from: centerNode.id, to: idea.id });
  createEdge(project, { from: centerNode.id, to: todo.id });
  createEdge(project, { from: centerNode.id, to: worldNode.id });
  return project;
}

export function createNode(
  project: MMProject,
  partial: Partial<MMNode> & Pick<MMNode, "worldId" | "title">,
): MMNode {
  const now = Date.now();
  const id = partial.id ?? uid();
  const node: MMNode = {
    id,
    worldId: partial.worldId,
    parentId: partial.parentId,
    linkedToId: partial.linkedToId,
    title: partial.title,
    subtitle: partial.subtitle,
    description: partial.description,
    notes: partial.notes,
    kind: partial.kind ?? "text",
    x: partial.x ?? 0,
    y: partial.y ?? 0,
    w: partial.w ?? 240,
    h: partial.h ?? 110,
    rotation: partial.rotation,
    locked: partial.locked ?? false,
    editLocked: partial.editLocked ?? false,
    pinned: partial.pinned ?? false,
    favourite: partial.favourite ?? false,
    hidden: partial.hidden ?? false,
    color: partial.color,
    shape: partial.shape ?? "card",
    opacity: partial.opacity,
    glass: partial.glass,
    tags: partial.tags ?? [],
    status: partial.status,
    priority: partial.priority,
    progress: partial.progress,
    dueDate: partial.dueDate,
    reminder: partial.reminder,
    created: now,
    updated: now,
    checklist: partial.checklist,
    attachments: partial.attachments,
    textColors: partial.textColors,
    linkPreviews: partial.linkPreviews ? structuredClone(partial.linkPreviews) : undefined,
    comments: partial.comments,
    custom: partial.custom,
    isWorld: partial.isWorld,
    isPortal: partial.isPortal,
    portalTarget: partial.portalTarget,
    childWorldId: partial.childWorldId,
    linkedWorldId: partial.linkedWorldId,
    chart: partial.chart ? { type: partial.chart.type, data: partial.chart.data.map(row => ({ ...row })) } : undefined,
    icon: partial.icon,
    font: partial.font,
    order: partial.order,
  };
  project.nodes[id] = node;
  project.updated = now;
  pushHistory(project, "node.create", id);
  return node;
}

export function createEdge(
  project: MMProject,
  partial: Partial<MMEdge> & Pick<MMEdge, "from" | "to">,
): MMEdge | null {
  if (partial.from === partial.to) return null;
  const fromNode = project.nodes[partial.from];
  const toNode = project.nodes[partial.to];
  if (!fromNode || !toNode || fromNode.worldId !== toNode.worldId) return null;
  // Prevent exact duplicates (same world, from, to)
  for (const e of Object.values(project.edges)) {
    if (
      e.worldId === (partial.worldId ?? project.currentWorldId) &&
      e.from === partial.from &&
      e.to === partial.to
    ) {
      return e;
    }
  }
  const now = Date.now();
  const id = partial.id ?? uid();
  const edge: MMEdge = {
    id,
    worldId: partial.worldId ?? project.currentWorldId,
    from: partial.from,
    to: partial.to,
    label: partial.label,
    style: partial.style ?? "bezier",
    direction: partial.direction ?? "forward",
    color: partial.color,
    thickness: partial.thickness ?? 2,
    dashed: partial.dashed,
    weight: partial.weight,
    created: now,
    updated: now,
  };
  project.edges[id] = edge;
  project.updated = now;
  pushHistory(project, "edge.create", id);
  return edge;
}

export function createChildWorld(
  project: MMProject,
  parentId: string | undefined,
  name: string,
  emoji?: string,
): string {
  const now = Date.now();
  const id = uid();
  project.worlds[id] = {
    id,
    name,
    emoji: emoji ?? "🧭",
    parentWorldId: parentId,
    camera: { x: 0, y: 0, zoom: 1 },
    created: now,
    updated: now,
  };
  project.updated = now;
  pushHistory(project, "world.create", id);
  return id;
}

export function ensureTag(project: MMProject, name: string): MMTag {
  for (const t of Object.values(project.tags)) {
    if (t.name.toLowerCase() === name.toLowerCase()) return t;
  }
  const id = uid();
  const tag: MMTag = { id, name, color: colorForString(name) };
  project.tags[id] = tag;
  project.updated = Date.now();
  return tag;
}

function pushHistory(project: MMProject, kind: string, id: string) {
  project.history.push({ id: uid(), at: Date.now(), kind, targetId: id });
  if (project.history.length > MAX_HISTORY) {
    project.history.splice(0, project.history.length - MAX_HISTORY);
  }
}

type Listener = () => void;
let recoveryRaw: string | null = null;
let preserveStoredMap = false;
let loadError: string | null = null;
let needsInitialFit = false;
let savedProjectRaw: string | null = null;
let savedProjectIsValid = false;
let autoSavePreference: boolean | undefined;

function applyAutoSavePreference(project: MMProject) {
  if (autoSavePreference !== undefined) project.settings.autoSave = autoSavePreference;
  return project;
}

function loadProject(): MMProject {
  if (typeof window === "undefined") return seededProject();
  try {
    const preference = localStorage.getItem(AUTOSAVE_KEY);
    if (preference === "true" || preference === "false") autoSavePreference = preference === "true";
    recoveryRaw = localStorage.getItem(RECOVERY_KEY);
    const raw = localStorage.getItem(STORAGE_KEY);
    savedProjectRaw = raw;
    if (raw) {
      try {
        const project = parseProject(raw);
        savedProjectIsValid = true;
        return applyAutoSavePreference(project);
      }
      catch {
        recoveryRaw = raw;
        try { localStorage.setItem(RECOVERY_KEY, raw); }
        catch { preserveStoredMap = true; }
        loadError = "Your saved map could not be read. Its original data has been kept; download the recovery file before starting again.";
        needsInitialFit = true;
        return applyAutoSavePreference(seededProject());
      }
    }
  } catch { loadError = "Browser storage is unavailable. Download backups to keep your map."; }
  const fresh = applyAutoSavePreference(seededProject());
  needsInitialFit = true;
  try {
    const raw = JSON.stringify(fresh);
    localStorage.setItem(STORAGE_KEY, raw);
    savedProjectRaw = raw;
    savedProjectIsValid = true;
  } catch {}
  return fresh;
}

const initial: MMProject = (() => {
  try {
    return loadProject();
  } catch {
    return seededProject();
  }
})();

let version = 1;
const store: StoreShape = {
  project: initial,
  saveError: loadError,
  recoveryRaw,
  needsInitialFit,
  lastSavedAt: null,
  dirty: false,
  ui: {
    selectedNodeIds: [],
    selectedEdgeIds: [],
    inspectorOpen: false,
    atlasOpen: false,
    searchOpen: false,
    commandPaletteOpen: false,
    presentation: { active: false, nodeIds: [], index: 0 },
    matches: [],
  },
  camera: initial.worlds[initial.currentWorldId]?.camera ?? {
    x: 0,
    y: 0,
    zoom: 1,
  },
  get version() {
    return version;
  },
} as StoreShape;

function bump() {
  version++;
}

export function touchNode(n: MMNode) {
  n.updated = Date.now();
  n._v = ((n._v as number) ?? 0) + 1;
}

const undoStack: string[] = [];
const redoStack: string[] = [];
let undoSessionId = 0;
let undoSessionToken: null | { id: number; count: number } = null;
function pushUndo(groupToken?: number | null) {
  if (undoSessionToken && (groupToken == null || undoSessionToken.id === groupToken)) {
    undoSessionToken.count++;
    return;
  }
  undoStack.push(JSON.stringify(store.project));
  if (undoStack.length > 100) undoStack.shift();
  redoStack.length = 0;
}
export function beginUndoGroup(): number {
  const id = ++undoSessionId;
  pushUndo();
  undoSessionToken = { id, count: 0 };
  return id;
}
export function endUndoGroup(token: number) {
  if (undoSessionToken?.id === token) undoSessionToken = null;
}

const listeners = new Set<Listener>();
function emit() {
  bump();
  listeners.forEach((l) => l());
}

let autoSaveTimer: ReturnType<typeof setTimeout> | null = null;
let contentDirty = false;

function cancelAutoSave() {
  if (autoSaveTimer !== null) clearTimeout(autoSaveTimer);
  autoSaveTimer = null;
}

function scheduleAutoSave() {
  cancelAutoSave();
  if (typeof window === "undefined" || !store.dirty || !store.project.settings.autoSave) return;
  autoSaveTimer = setTimeout(saveAutomatically, store.project.settings.autoSaveIntervalMs);
}

function saveAutomatically() {
  if (store.dirty && store.project.settings.autoSave) persist();
}

function setProject(project: MMProject, keepSelection = false) {
  const sameWorld = store.project.currentWorldId === project.currentWorldId;
  const worldId = project.currentWorldId;
  store.project = applyAutoSavePreference(project);
  store.camera = project.worlds[worldId]?.camera ?? { x: 0, y: 0, zoom: 1 };
  const selectedNodeIds = keepSelection && sameWorld
    ? store.ui.selectedNodeIds.filter(id => project.nodes[id]?.worldId === worldId && !project.nodes[id].hidden)
    : [];
  const selectedEdgeIds = keepSelection && sameWorld
    ? store.ui.selectedEdgeIds.filter(id => project.edges[id]?.worldId === worldId)
    : [];
  store.ui = {
    ...store.ui,
    selectedNodeIds,
    selectedEdgeIds,
    inspectorOpen: store.ui.inspectorOpen && (selectedNodeIds.length > 0 || selectedEdgeIds.length > 0),
    tempEdge: undefined,
    connectFromId: undefined,
    connectAwaitFirst: false,
    marquee: undefined,
  };
}

function savedContent(project: MMProject) {
  // Canvas position and the Autosave switch do not change the map's contents.
  const worlds = Object.values(project.worlds).map(world => ({ ...world, camera: undefined, updated: undefined }));
  return JSON.stringify({
    ...project,
    worlds,
    currentWorldId: undefined,
    updated: undefined,
    settings: { ...project.settings, autoSave: undefined },
  });
}

function syncStoredProject(raw: string | null): "current" | "loaded" | "conflict" {
  if (raw === savedProjectRaw) return "current";
  if (raw !== null) {
    try {
      const project = parseProject(raw);
      if (savedProjectIsValid && savedProjectRaw !== null && savedContent(project) === savedContent(parseProject(savedProjectRaw))) {
        savedProjectRaw = raw;
        return "current";
      }
      if (!preserveStoredMap && !contentDirty && !undoSessionToken) {
        setProject(project);
        savedProjectRaw = raw;
        savedProjectIsValid = true;
        cancelAutoSave();
        undoStack.length = 0;
        redoStack.length = 0;
        store.needsInitialFit = false;
        store.saveError = null;
        store.dirty = false;
        emit();
        return "loaded";
      }
    } catch {
      // Leave the active map intact if the other tab's saved data cannot be read.
    }
  }
  store.saveError = "Another tab changed the saved map. Export JSON to keep your edits, then reload to open the saved map.";
  emit();
  return "conflict";
}

function persist() {
  if (typeof window === "undefined") return false;
  cancelAutoSave();
  try {
    if (preserveStoredMap) throw new Error("Preserve recovery data");
    const sync = syncStoredProject(localStorage.getItem(STORAGE_KEY));
    if (sync !== "current") return sync === "loaded";
    const raw = JSON.stringify(store.project);
    localStorage.setItem(STORAGE_KEY, raw);
    savedProjectRaw = raw;
    savedProjectIsValid = true;
    store.saveError = store.recoveryRaw ? loadError : null;
    store.lastSavedAt = Date.now();
    store.dirty = false;
    contentDirty = false;
    emit();
    return true;
  } catch {
    store.saveError = "Could not save in this browser. Download a JSON backup to keep your changes.";
    emit();
    return false;
  }
}

function notify(viewOnly = false) {
  if (!viewOnly) {
    contentDirty = true;
    store.project.updated = Date.now();
  }
  store.dirty = true;
  scheduleAutoSave();
  emit();
}

export function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getState(): StoreShape {
  return store;
}

export function bumpVersion() {
  bump();
  emit();
}

export function bumpSilent() {
  bump();
}

export function flushNotify() {
  notify();
}

function setPartial(partial: Partial<StoreShape>) {
  Object.assign(store, partial);
  emit();
}

export function useSnapshot<T>(sel: (s: StoreShape) => T): T {
  useSyncExternalStore(
    subscribe,
    () => version,
    () => version,
  );
  return sel(store);
}

export function useStore<T>(sel: (s: StoreShape) => T): T {
  return useSnapshot(sel);
}

export function worldNodesBoundingBox() {
  const nodes = Object.values(store.project.nodes).filter(
    (n) => n.worldId === store.project.currentWorldId && !n.hidden,
  );
  if (!nodes.length) return null;
  let x1 = Infinity,
    y1 = Infinity,
    x2 = -Infinity,
    y2 = -Infinity;
  for (const n of nodes) {
    x1 = Math.min(x1, n.x);
    y1 = Math.min(y1, n.y);
    x2 = Math.max(x2, n.x + n.w);
    y2 = Math.max(y2, n.y + n.h);
  }
  return { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
}

export const actions = {
  setCamera(x: number, y: number, zoom: number) {
    if (![x, y, zoom].every(Number.isFinite) || zoom <= 0 || zoom > 12) return;
    store.camera = { x, y, zoom };
    const w = store.project.worlds[store.project.currentWorldId];
    if (w) {
      w.camera = { x, y, zoom };
      w.updated = Date.now();
    }
    notify(true);
  },
  nudgeCamera(dx: number, dy: number) {
    actions.setCamera(
      store.camera.x + dx,
      store.camera.y + dy,
      store.camera.zoom,
    );
  },
  resetCamera() {
    const bbox = worldNodesBoundingBox();
    if (!bbox) {
      actions.setCamera(0, 0, 1);
      return;
    }
    actions.fitRect(bbox.x - 80, bbox.y - 80, bbox.w + 160, bbox.h + 160);
  },
  fitNode(nodeId: string) {
    const n = store.project.nodes[nodeId];
    if (!n) return;
    actions.fitRect(n.x - 40, n.y - 40, n.w + 80, n.h + 80, 1);
  },
  fitSelection() {
    const nodes = store.ui.selectedNodeIds
      .map((id) => store.project.nodes[id])
      .filter(Boolean) as MMNode[];
    if (!nodes.length) {
      actions.resetCamera();
      return;
    }
    let x1 = Infinity,
      y1 = Infinity,
      x2 = -Infinity,
      y2 = -Infinity;
    for (const n of nodes) {
      x1 = Math.min(x1, n.x);
      y1 = Math.min(y1, n.y);
      x2 = Math.max(x2, n.x + n.w);
      y2 = Math.max(y2, n.y + n.h);
    }
    actions.fitRect(x1 - 40, y1 - 40, x2 - x1 + 80, y2 - y1 + 80);
  },
  fitRect(x: number, y: number, w: number, h: number, maxZoom = 3) {
    const viewport = viewportSizeRef.current;
    const vw = viewport?.w ?? 1200;
    const vh = viewport?.h ?? 800;
    if (vw <= 0 || vh <= 0) return;
    const scale = Math.min(vw / Math.max(1, w), vh / Math.max(1, h), maxZoom);
    const nx = -x * scale + (vw - w * scale) / 2;
    const ny = -y * scale + (vh - h * scale) / 2;
    actions.setCamera(nx, ny, scale);
  },
  zoomAt(
    sx: number,
    sy: number,
    newZoom: number,
    viewport?: { w: number; h: number },
  ) {
    const { x, y, zoom } = store.camera;
    const vz = clamp(newZoom, Math.min(0.05, zoom), 12);
    const ratio = vz / zoom;
    void viewport;
    const nx = sx - (sx - x) * ratio;
    const ny = sy - (sy - y) * ratio;
    actions.setCamera(nx, ny, vz);
  },
  setZoom(z: number) {
    const viewport = viewportSizeRef.current ?? { w: 1200, h: 800 };
    actions.zoomAt(viewport.w / 2, viewport.h / 2, z, viewport);
  },
  selectNode(id: string | string[] | null, additive = false, openInspector = true) {
    if (id == null) {
      setPartial({
        ui: { ...store.ui, selectedNodeIds: [], selectedEdgeIds: [] },
      });
      return;
    }
    const ids = Array.isArray(id) ? Array.from(new Set(id)) : [id];
    const next = additive
      ? Array.from(new Set([...store.ui.selectedNodeIds, ...ids]))
      : ids;
    setPartial({
      ui: {
        ...store.ui,
        selectedNodeIds: next,
        selectedEdgeIds: [],
        inspectorOpen: next.length === 1 && openInspector ? true : store.ui.inspectorOpen,
      },
    });
  },
  selectEdge(id: string | string[] | null, additive = false) {
    if (id == null) {
      setPartial({
        ui: { ...store.ui, selectedEdgeIds: [] },
      });
      return;
    }
    const ids = Array.isArray(id) ? Array.from(new Set(id)) : [id];
    const next = additive
      ? Array.from(new Set([...store.ui.selectedEdgeIds, ...ids]))
      : ids;
    setPartial({
      ui: {
        ...store.ui,
        selectedEdgeIds: next,
        selectedNodeIds: [],
        inspectorOpen: next.length > 0 ? true : store.ui.inspectorOpen,
      },
    });
  },
  clearSelection() {
    setPartial({
      ui: { ...store.ui, selectedNodeIds: [], selectedEdgeIds: [] },
    });
  },
  setMarquee(m: { x1: number; y1: number; x2: number; y2: number } | undefined) {
    setPartial({ ui: { ...store.ui, marquee: m } });
  },
  setTempEdge(e: { from: string; toX: number; toY: number } | undefined) {
    setPartial({ ui: { ...store.ui, tempEdge: e } });
  },
  createNodeAt(wx: number, wy: number, partial: Partial<MMNode> = {}) {
    pushUndo();
    const p = store.project;
    const kind: NodeKind = (partial.kind as NodeKind) ?? "text";
    const n = createNode(p, {
      worldId: p.currentWorldId,
      title: partial.title ?? "New Node",
      subtitle: partial.subtitle,
      notes: partial.notes,
      description: partial.description,
      textColors: partial.textColors,
      linkPreviews: partial.linkPreviews,
      kind,
      x: wx - (((partial.w as number) ?? 240) / 2),
      y: wy - (((partial.h as number) ?? 110) / 2),
      w: partial.w ?? 240,
      h: partial.h ?? 110,
      tags: partial.tags ?? [],
      color: partial.color,
      icon: partial.icon,
    });
    if (kind === "world") {
      n.isWorld = true;
      n.childWorldId = createChildWorld(p, p.currentWorldId, n.title, "◈");
    }
    touchNode(n);
    notify();
    actions.selectNode(n.id);
    return n.id;
  },
  updateNode(id: string, patch: Partial<MMNode>) {
    pushUndo();
    const n = store.project.nodes[id];
    if (!n || n.editLocked) return;
    Object.assign(n, patch);
    touchNode(n);
    notify();
  },
  mutateNodesRaw(mutator: () => void) {
    mutator();
    notify();
  },
  moveNodesRaw(ids: string[], dx: number, dy: number, snap = false, grid = 40) {
    const snapV = (v: number) => (snap ? Math.round(v / grid) * grid : v);
    for (const id of ids) {
      const n = store.project.nodes[id];
      if (!n || n.locked) continue;
      n.x = snapV(n.x + dx);
      n.y = snapV(n.y + dy);
      touchNode(n);
    }
    bump();
  },
  moveNodes(ids: string[], dx: number, dy: number, snap = false, grid = 40) {
    pushUndo();
    actions.moveNodesRaw(ids, dx, dy, snap, grid);
    notify();
  },
  resizeNode(id: string, w: number, h: number) {
    pushUndo();
    const n = store.project.nodes[id];
    if (!n || n.locked) return;
    n.w = Math.max(80, w);
    n.h = Math.max(60, h);
    touchNode(n);
    notify();
  },
  deleteNodes(ids: string[]) {
    const { currentWorldId, nodes } = store.project;
    const localIds = ids.filter(id => nodes[id]?.worldId === currentWorldId);
    if (!localIds.length) return;
    pushUndo();
    const setIds = new Set(localIds);
    for (const id of localIds) delete nodes[id];
    for (const e of Object.values(store.project.edges)) {
      if (setIds.has(e.from) || setIds.has(e.to)) delete store.project.edges[e.id];
    }
    notify();
    actions.clearSelection();
  },
  duplicateNodes(ids: string[]) {
    if (!ids.length) return;
    pushUndo();
    const p = store.project;
    const idMap: Record<string, string> = {};
    const newIds: string[] = [];
    const originalNodes = Object.values(p.nodes);
    const originalEdges = Object.values(p.edges);
    const copyWorld = (worldId: string, parentId: string): string => {
      const source = p.worlds[worldId];
      const nextId = createChildWorld(p, parentId, source.name, source.emoji);
      p.worlds[nextId].camera = source.camera ? { ...source.camera } : undefined;
      p.worlds[nextId].background = source.background;
      const mapping: Record<string, string> = {};
      for (const child of originalNodes.filter(node => node.worldId === worldId)) {
        const next = createNode(p, { ...child, id: uid(), worldId: nextId });
        mapping[child.id] = next.id;
        if (child.childWorldId) next.childWorldId = copyWorld(child.childWorldId, nextId);
      }
      for (const edge of originalEdges.filter(edge => edge.worldId === worldId)) {
        if (mapping[edge.from] && mapping[edge.to]) createEdge(p, { ...edge, id: uid(), worldId: nextId, from: mapping[edge.from], to: mapping[edge.to] });
      }
      return nextId;
    };
    for (const id of ids) {
      const n = p.nodes[id];
      if (!n) continue;
      const clone = createNode(p, {
        ...n,
        id: uid(),
        x: n.x + 30,
        y: n.y + 30,
        worldId: n.worldId,
      });
      clone.created = Date.now();
      if (n.childWorldId) clone.childWorldId = copyWorld(n.childWorldId, n.worldId);
      touchNode(clone);
      idMap[id] = clone.id;
      newIds.push(clone.id);
    }
    for (const e of Object.values(p.edges)) {
      if (idMap[e.from] && idMap[e.to]) {
        createEdge(p, {
          ...e,
          id: uid(),
          from: idMap[e.from],
          to: idMap[e.to],
          worldId: p.currentWorldId,
        });
      }
    }
    notify();
    actions.selectNode(newIds);
    return newIds;
  },
  linkNodes(ids: string[]) {
    if (ids.length < 2) return;
    pushUndo();
    const p = store.project;
    for (let i = 1; i < ids.length; i++) {
      createEdge(p, { from: ids[i - 1], to: ids[i], worldId: p.currentWorldId });
    }
    notify();
  },
  cloneAsLinked(id: string, wx: number, wy: number) {
    pushUndo();
    const src = store.project.nodes[id];
    if (!src) return;
    const n = createNode(store.project, {
      ...src,
      id: uid(),
      linkedToId: id,
      x: wx - src.w / 2,
      y: wy - src.h / 2,
      worldId: store.project.currentWorldId,
    });
    notify();
    actions.selectNode(n.id);
    return n.id;
  },
  createEdgeFromTo(from: string, to: string) {
    if (from === to) return;
    const a = store.project.nodes[from], b = store.project.nodes[to];
    if (!a || !b || a.worldId !== b.worldId || a.worldId !== store.project.currentWorldId) return;
    pushUndo();
    createEdge(store.project, { from, to, worldId: store.project.currentWorldId });
    notify();
  },
  startConnect(nodeId?: string) {
    if (nodeId) {
      setPartial({ ui: { ...store.ui, connectFromId: nodeId, connectAwaitFirst: false } });
    } else {
      setPartial({ ui: { ...store.ui, connectFromId: undefined, connectAwaitFirst: true } });
    }
  },
  cancelConnect() {
    setPartial({ ui: { ...store.ui, connectFromId: undefined, connectAwaitFirst: false, tempEdge: undefined } });
  },
  updateEdge(id: string, patch: Partial<MMEdge>) {
    pushUndo();
    const e = store.project.edges[id];
    if (!e) return;
    Object.assign(e, patch, { updated: Date.now() });
    notify();
  },
  deleteEdges(ids: string[]) {
    const { currentWorldId, edges } = store.project;
    const localIds = ids.filter(id => edges[id]?.worldId === currentWorldId);
    if (!localIds.length) return;
    pushUndo();
    for (const id of localIds) delete edges[id];
    notify();
    actions.clearSelection();
  },
  setNodeColor(id: string, color: MMColor) {
    actions.updateNode(id, { color });
  },
  setNodeStatus(id: string, status: NodeStatus) {
    actions.updateNode(id, { status });
  },
  setNodeProgress(id: string, progress: number) {
    actions.updateNode(id, { progress: clamp(progress, 0, 1) });
  },
  setChecklistItem(id: string, itemId: string, patch: Partial<ChecklistItem>) {
    const n = store.project.nodes[id];
    if (!n) return;
    pushUndo();
    const list = n.checklist ?? [];
    n.checklist = list.map((it) => (it.id === itemId ? { ...it, ...patch } : it));
    touchNode(n);
    notify();
  },
  addChecklistItem(id: string, text: string) {
    const n = store.project.nodes[id];
    if (!n) return;
    pushUndo();
    n.checklist = [...(n.checklist ?? []), { id: uid(), text, done: false }];
    touchNode(n);
    notify();
  },
  removeChecklistItem(id: string, itemId: string) {
    const n = store.project.nodes[id];
    if (!n) return;
    pushUndo();
    n.checklist = (n.checklist ?? []).filter((it) => it.id !== itemId);
    touchNode(n);
    notify();
  },
  addTagToNode(nodeId: string, tagName: string) {
    const n = store.project.nodes[nodeId];
    if (!n) return;
    const tag = ensureTag(store.project, tagName);
    pushUndo();
    n.tags = Array.from(new Set([...(n.tags ?? []), tag.id]));
    touchNode(n);
    notify();
  },
  removeTagFromNode(nodeId: string, tagId: string) {
    const n = store.project.nodes[nodeId];
    if (!n) return;
    pushUndo();
    n.tags = (n.tags ?? []).filter((t) => t !== tagId);
    touchNode(n);
    notify();
  },
  toggleNode(
    id: string,
    flag: "locked" | "editLocked" | "pinned" | "favourite" | "hidden",
  ) {
    const n = store.project.nodes[id];
    if (!n) return;
    pushUndo();
    n[flag] = !n[flag];
    touchNode(n);
    notify();
  },
  setPortalTo(nodeId: string, targetNodeId: string) {
    actions.updateNode(nodeId, {
      isPortal: true,
      portalTarget: targetNodeId,
    });
  },
  convertToWorld(nodeId: string) {
    const n = store.project.nodes[nodeId];
    if (!n) return;
    pushUndo();
    if (!n.childWorldId) {
      n.childWorldId = createChildWorld(
        store.project,
        store.project.currentWorldId,
        n.title,
        "🧩",
      );
    }
    n.isWorld = true;
    n.kind = "world";
    n.linkedWorldId = undefined;
    touchNode(n);
    notify();
  },
  linkNodeToWorld(nodeId: string, worldId?: string) {
    const node = store.project.nodes[nodeId];
    if (!node || node.editLocked || (worldId && !store.project.worlds[worldId])) return;
    pushUndo();
    // Changing a doorway never deletes its existing world or reparents another canvas.
    node.childWorldId = undefined;
    node.linkedWorldId = worldId || undefined;
    node.isWorld = !!worldId;
    if (!worldId && node.kind === "world") node.kind = "text";
    touchNode(node);
    notify();
  },
  enterWorld(worldId: string) {
    if (!store.project.worlds[worldId]) return;
    const curWorld = store.project.worlds[store.project.currentWorldId];
    if (curWorld) {
      curWorld.camera = { ...store.camera };
      curWorld.updated = Date.now();
    }
    store.project.currentWorldId = worldId;
    const w = store.project.worlds[worldId];
    store.camera = w.camera ?? { x: 0, y: 0, zoom: 1 };
    actions.clearSelection();
    actions.cancelConnect();
    notify(true);
  },
  leaveToParentWorld() {
    const cur = store.project.worlds[store.project.currentWorldId];
    if (!cur?.parentWorldId) return;
    actions.enterWorld(cur.parentWorldId);
  },
  renameWorld(worldId: string, name: string, emoji?: string) {
    const w = store.project.worlds[worldId];
    if (!w) return;
    pushUndo();
    w.name = name;
    if (emoji != null) w.emoji = emoji;
    w.updated = Date.now();
    notify();
  },
  createWorld(name: string, emoji?: string, parentId?: string): string {
    pushUndo();
    const id = createChildWorld(
      store.project,
      parentId ?? store.project.currentWorldId,
      name,
      emoji,
    );
    notify();
    return id;
  },
  setInspector(v: boolean) {
    setPartial({ ui: { ...store.ui, inspectorOpen: v } });
  },
  setAtlas(v: boolean) {
    setPartial({ ui: { ...store.ui, atlasOpen: v } });
  },
  setSearch(v: boolean, q?: string) {
    setPartial({
      ui: {
        ...store.ui,
        searchOpen: v,
        searchingFor: q ?? store.ui.searchingFor,
      },
    });
  },
  setSearchQuery(q: string, matches: string[], active?: string) {
    setPartial({
      ui: {
        ...store.ui,
        searchingFor: q,
        matches,
        activeMatch: active,
      },
    });
  },
  setCommandPalette(v: boolean) {
    setPartial({ ui: { ...store.ui, commandPaletteOpen: v } });
  },
  setHovered(nodeId?: string, edgeId?: string) {
    setPartial({
      ui: { ...store.ui, hoveredNodeId: nodeId, hoveredEdgeId: edgeId },
    });
  },
  addCameraBookmark(name: string) {
    const bm: MMCameraBookmark = {
      id: uid(),
      worldId: store.project.currentWorldId,
      name,
      x: store.camera.x,
      y: store.camera.y,
      zoom: store.camera.zoom,
    };
    pushUndo();
    store.project.bookmarks.push(bm);
    notify();
    return bm.id;
  },
  gotoBookmark(id: string) {
    const bm = store.project.bookmarks.find((b) => b.id === id);
    if (!bm) return;
    if (bm.worldId !== store.project.currentWorldId) {
      actions.enterWorld(bm.worldId);
    }
    actions.setCamera(bm.x, bm.y, bm.zoom);
  },
  startPresentation(nodeIds?: string[]) {
    const ids =
      nodeIds ??
      (store.ui.selectedNodeIds.length
        ? store.ui.selectedNodeIds
        : Object.values(store.project.nodes)
            .filter((n) => n.worldId === store.project.currentWorldId)
            .map((n) => n.id));
    setPartial({
      ui: {
        ...store.ui,
        presentation: { active: true, nodeIds: ids, index: 0 },
      },
    });
    if (ids[0]) actions.fitNode(ids[0]);
  },
  stepPresentation(dir: 1 | -1) {
    const p = store.ui.presentation;
    if (!p.active) return;
    const nextIndex = clamp(p.index + dir, 0, p.nodeIds.length - 1);
    setPartial({
      ui: {
        ...store.ui,
        presentation: { ...p, index: nextIndex },
      },
    });
    const id = p.nodeIds[nextIndex];
    if (id) actions.fitNode(id);
  },
  stopPresentation() {
    setPartial({
      ui: {
        ...store.ui,
        presentation: { ...store.ui.presentation, active: false },
      },
    });
  },
  updateSettings(patch: Partial<MMProject["settings"]>) {
    const { autoSave, ...settings } = patch;
    if (Object.keys(settings).length) {
      pushUndo();
      store.project.settings = { ...store.project.settings, ...settings };
      notify();
    }
    if (autoSave !== undefined) {
      autoSavePreference = autoSave;
      store.project.settings.autoSave = autoSave;
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem(AUTOSAVE_KEY, String(autoSave));
        } catch {
          store.saveError = "Could not save your Autosave preference in this browser.";
        }
      }
      scheduleAutoSave();
      emit();
    }
  },
  undo() {
    undoSessionToken = null;
    const prev = undoStack.pop();
    if (!prev) return;
    redoStack.push(JSON.stringify(store.project));
    setProject(JSON.parse(prev) as MMProject, true);
    notify();
  },
  redo() {
    undoSessionToken = null;
    const next = redoStack.pop();
    if (!next) return;
    undoStack.push(JSON.stringify(store.project));
    setProject(JSON.parse(next) as MMProject, true);
    notify();
  },
  saveNow() {
    return persist();
  },
  exportJSON(): string {
    return JSON.stringify(store.project, null, 2);
  },
  importJSON(text: string) {
    const parsed = parseProject(text);
    pushUndo();
    parsed.settings.autoSave = store.project.settings.autoSave;
    preserveStoredMap = false;
    setProject(parsed);
    notify();
    saveAutomatically();
  },
  takeSnapshot(name?: string) {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem(SNAPSHOT_KEY) ?? "[]";
      const snaps = JSON.parse(raw) as Array<{
        id: string;
        name: string;
        ts: number;
        data: string;
      }>;
      snaps.push({
        id: uid(),
        name: name ?? `Snapshot ${new Date().toLocaleString()}`,
        ts: Date.now(),
        data: JSON.stringify(store.project),
      });
      if (snaps.length > 50) snaps.splice(0, snaps.length - 50);
      localStorage.setItem(SNAPSHOT_KEY, JSON.stringify(snaps));
    } catch {
      store.saveError = "Could not save a snapshot. Download a JSON backup instead.";
      emit();
    }
  },
  listSnapshots() {
    if (typeof window === "undefined") return [];
    try {
      const raw = localStorage.getItem(SNAPSHOT_KEY) ?? "[]";
      return JSON.parse(raw) as Array<{
        id: string;
        name: string;
        ts: number;
        data: string;
      }>;
    } catch {
      return [];
    }
  },
  restoreSnapshot(id: string) {
    const snaps = actions.listSnapshots();
    const s = snaps.find((x) => x.id === id);
    if (!s) return;
    const project = parseProject(s.data);
    pushUndo();
    setProject(project);
    notify();
  },
  resetProject() {
    pushUndo();
    setProject(seededProject());
    notify();
  },
  setProjectName(name: string) {
    pushUndo();
    store.project.name = name;
    notify();
  },
  jumpToNode(id: string) {
    const n = store.project.nodes[id];
    if (!n) return;
    if (n.worldId !== store.project.currentWorldId) {
      actions.enterWorld(n.worldId);
    }
    actions.selectNode(id);
    actions.fitNode(id);
  },
  layoutAuto(worldId?: string) {
    const wid = worldId ?? store.project.currentWorldId;
    const nodes = Object.values(store.project.nodes).filter(
      (n) => n.worldId === wid && !n.parentId,
    );
    if (!nodes.length) return;
    pushUndo();
    const byId = (id: string) => store.project.nodes[id];
    const roots = nodes.filter((n) => {
      for (const e of Object.values(store.project.edges)) {
        if (e.to === n.id) return false;
      }
      return true;
    });
    const startNodes = roots.length ? roots : nodes.slice(0, 1);
    const visited = new Set<string>();
    const spacingX = 320;
    const spacingY = 220;
    let cursorY = 0;
    const layout = (id: string, depth: number, yStart: number): { yUsed: number } => {
      if (visited.has(id)) return { yUsed: 0 };
      visited.add(id);
      const node = byId(id);
      if (!node) return { yUsed: 0 };
      node.x = depth * spacingX;
      node.y = yStart;
      const children: string[] = [];
      for (const e of Object.values(store.project.edges)) {
        if (e.from === id) children.push(e.to);
      }
      let y = yStart;
      if (children.length) {
        for (const cid of children) {
          const res = layout(cid, depth + 1, y);
          y += Math.max(spacingY, res.yUsed);
        }
        const first = byId(children[0]);
        const last = byId(children[children.length - 1]);
        if (first && last) {
          node.y = (first.y + last.y + last.h) / 2 - node.h / 2;
        }
      }
      return { yUsed: children.length ? y - yStart : spacingY };
    };
    for (const r of startNodes) {
      const res = layout(r.id, 0, cursorY);
      cursorY += Math.max(spacingY, res.yUsed);
    }
    notify();
    actions.resetCamera();
  },
};

export const viewportSizeRef = { current: { w: 1200, h: 800 } };
export function setViewportSize(w: number, h: number) {
  viewportSizeRef.current = { w, h };
}

if (typeof window !== "undefined") {
  window.addEventListener("beforeunload", saveAutomatically);
  window.addEventListener("pagehide", saveAutomatically);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") saveAutomatically();
  });
  window.addEventListener("storage", event => {
    if (event.storageArea !== localStorage) return;
    if (event.key === STORAGE_KEY || event.key === null) {
      syncStoredProject(localStorage.getItem(STORAGE_KEY));
    }
    if (event.key === AUTOSAVE_KEY && (event.newValue === "true" || event.newValue === "false")) {
      autoSavePreference = event.newValue === "true";
      applyAutoSavePreference(store.project);
      scheduleAutoSave();
      emit();
    }
  });
}
