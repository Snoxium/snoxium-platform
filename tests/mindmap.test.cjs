const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (mod, filename) => mod._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText, filename);
const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const storage = new Map();
const storageKey = 'snoxium.mindmap.v1';
const recoveryKey = `${storageKey}.recovery`;
const autosaveKey = 'snoxium.mindmap.autosave';
const storePath = require.resolve('../components/mindmap/store.ts');
let storageFails = false;
global.localStorage = { getItem: key => storage.get(key) ?? null, setItem(key, value) { if (storageFails) throw new Error('QuotaExceededError'); storage.set(key, value); } };
function openStore() {
 const windowEvents = {}, documentEvents = {};
 global.window = { addEventListener: (event, callback) => { windowEvents[event] = callback; } };
 global.document = { addEventListener: (event, callback) => { documentEvents[event] = callback; }, visibilityState: 'visible' };
 delete require.cache[storePath];
 return { ...require(storePath), windowEvents, documentEvents };
}
let actions, getState, setViewportSize, beginUndoGroup, endUndoGroup;
const initial = openStore();
const { parseProject } = require('../components/mindmap/validation.ts');
const { mapSVG } = require('../components/mindmap/exporters.ts');
const fresh = JSON.parse(initial.actions.exportJSON()); fresh.settings.autoSave = false;
const reset = (map = fresh) => {
 storageFails = false;
 storage.clear();
 storage.set(storageKey, JSON.stringify(map));
 const tab = openStore();
 ({ actions, getState, setViewportSize, beginUndoGroup, endUndoGroup } = tab);
 return tab;
};
after(() => { delete global.window; delete global.document; delete global.localStorage; });

test('invalid imports leave project and saved map unchanged', () => {
 reset(); const current = getState().project; const saved = storage.get('snoxium.mindmap.v1');
 for (const value of ['{"version":1}', '{', 'null', '{"version":2}']) assert.throws(() => actions.importJSON(value));
 assert.equal(getState().project, current); assert.equal(storage.get('snoxium.mindmap.v1'), saved);
});
test('world cycles and dangling connections are rejected before replacement', () => {
 reset(); const map = JSON.parse(actions.exportJSON()); map.worlds[map.rootWorldId].parentWorldId = map.rootWorldId;
 assert.throws(() => parseProject(JSON.stringify(map)));
 delete map.worlds[map.rootWorldId].parentWorldId;
 Object.values(map.edges)[0].to = 'missing'; assert.throws(() => parseProject(JSON.stringify(map)));
});
test('zoom preserves the world coordinate under a cursor after panning', () => {
 reset(); actions.setCamera(140, -90, 1.5); const x = (600 - 140) / 1.5, y = (300 + 90) / 1.5;
 actions.zoomAt(600, 300, 2.4); const c = getState().camera;
 assert.ok(Math.abs((600 - c.x) / c.zoom - x) < 1e-9); assert.ok(Math.abs((300 - c.y) / c.zoom - y) < 1e-9);
});
test('drag selection preserves the closed inspector and does not change canvas layout',()=>{
 reset();actions.setInspector(false);actions.selectNode(Object.keys(getState().project.nodes)[0],false,false);
 assert.equal(getState().ui.inspectorOpen,false);assert.equal(getState().ui.selectedNodeIds.length,1);
 actions.setInspector(true);assert.equal(getState().ui.inspectorOpen,true);
});
test('new world nodes get their own canvas and return to their parent', () => {
 reset(); const root = getState().project.currentWorldId;
 const id = actions.createNodeAt(400, 300, { kind: 'world', title: 'My world' });
 const child = getState().project.nodes[id].childWorldId; assert.ok(child);
 actions.enterWorld(child); assert.equal(getState().project.currentWorldId, child);
 actions.createNodeAt(0, 0, { title: 'Inside' }); actions.leaveToParentWorld(); assert.equal(getState().project.currentWorldId, root);
 assert.ok(Object.values(getState().project.nodes).some(n => n.worldId === child && n.title === 'Inside'));
 assert.doesNotThrow(() => parseProject(actions.exportJSON()));
});
test('one undo reverses a complete typing session, redo restores it', () => {
 reset(); const node = Object.values(getState().project.nodes)[0], original = node.title;
 const group = beginUndoGroup(); for (const title of ['A','AB','ABC']) actions.updateNode(node.id,{title}); endUndoGroup(group);
 actions.undo(); assert.equal(getState().project.nodes[node.id].title, original);
 actions.redo(); assert.equal(getState().project.nodes[node.id].title, 'ABC');
});
test('connections prevent duplicates, self-links and cross-world links', () => {
 reset(); const nodes = Object.values(getState().project.nodes); const initial = Object.keys(getState().project.edges).length;
 actions.createEdgeFromTo(nodes[0].id, nodes[1].id); actions.createEdgeFromTo(nodes[0].id, nodes[0].id);
 assert.equal(Object.keys(getState().project.edges).length, initial);
 const child = nodes.find(n => n.childWorldId).childWorldId;
 actions.enterWorld(child); const other = actions.createNodeAt(0,0); actions.createEdgeFromTo(nodes[0].id,other);
 assert.equal(Object.keys(getState().project.edges).length, initial);
});
test('deleting a node removes its edges and undo restores them', () => {
 reset(); const id = Object.values(getState().project.nodes)[0].id, count = Object.keys(getState().project.edges).length;
 actions.deleteNodes([id]); assert.ok(Object.values(getState().project.edges).every(e => e.from !== id && e.to !== id));
 actions.undo(); assert.equal(Object.keys(getState().project.edges).length, count); assert.ok(getState().project.nodes[id]);
});
test('storage failures report an actionable error and preserve previous save', () => {
 reset(); const saved = storage.get('snoxium.mindmap.v1'); storageFails = true;
 actions.setProjectName('Changed'); assert.equal(actions.saveNow(), false);
 assert.match(getState().saveError, /backup/i); assert.equal(getState().dirty, true); assert.equal(storage.get('snoxium.mindmap.v1'), saved);
 storageFails = false; assert.equal(actions.saveNow(), true); assert.equal(getState().saveError,null);
});
test('SVG export escapes user text and is independent of viewport camera', () => {
 reset(); const id=Object.keys(getState().project.nodes)[0]; actions.updateNode(id,{title:'<script>"&'});
 const before = mapSVG(getState().project); actions.setCamera(-5000,3000,0.2); const after = mapSVG(getState().project);
 assert.equal(before.svg,after.svg); assert.ok(before.width > 0 && before.height > 0); assert.ok(!before.svg.includes('<script>')); assert.ok(before.svg.includes('&lt;script&gt;'));
});

test('a stale tab cannot overwrite another tab’s saved work', () => {
 const first = reset();
 const second = openStore();
 const id = first.actions.createNodeAt(100, 100, { title: 'First tab work' });
 assert.equal(first.actions.saveNow(), true);

 second.actions.setProjectName('Second tab work');
 assert.equal(second.actions.saveNow(), false);
 assert.match(second.getState().saveError, /another tab/i);
 assert.equal(second.getState().dirty, true);
 assert.equal(second.getState().project.name, 'Second tab work');
 assert.ok(JSON.parse(storage.get(storageKey)).nodes[id]);
 assert.equal(JSON.parse(storage.get(storageKey)).name, fresh.name);
});

test('a clean tab follows saved edits and a camera-only edit does not block another save', () => {
 const first = reset();
 const second = openStore();
 second.actions.nudgeCamera(50, 20);
 const id = first.actions.createNodeAt(100, 100, { title: 'First tab work' });
 assert.equal(first.actions.saveNow(), true);
 second.windowEvents.storage({ key: storageKey, storageArea: global.localStorage });
 assert.ok(second.getState().project.nodes[id]);
 assert.equal(second.getState().dirty, false);

 first.actions.nudgeCamera(90, 40);
 assert.equal(first.actions.saveNow(), true);
 second.actions.setProjectName('Second tab work');
 assert.equal(second.actions.saveNow(), true);
 assert.ok(JSON.parse(storage.get(storageKey)).nodes[id]);
 assert.equal(JSON.parse(storage.get(storageKey)).name, 'Second tab work');
});

test('Autosave off cancels its timer, survives reload, and makes imports wait for Save now', async () => {
 const tab = reset({ ...fresh, settings: { ...fresh.settings, autoSave: true, autoSaveIntervalMs: 500 } });
 const original = storage.get(storageKey);
 actions.setProjectName('Pending edit');
 actions.updateSettings({ autoSave: false });
 global.document.visibilityState = 'hidden';
 tab.documentEvents.visibilitychange();
 tab.windowEvents.pagehide();
 tab.windowEvents.beforeunload();
 await new Promise(resolve => setTimeout(resolve, 550));
 assert.equal(storage.get(storageKey), original);
 assert.equal(storage.get(autosaveKey), 'false');

 const reloaded = openStore();
 assert.equal(reloaded.getState().project.settings.autoSave, false);
 reloaded.actions.importJSON(JSON.stringify({ ...fresh, name: 'Imported map', settings: { ...fresh.settings, autoSave: true } }));
 assert.equal(reloaded.getState().project.settings.autoSave, false);
 assert.equal(reloaded.getState().dirty, true);
 assert.equal(storage.get(storageKey), original);
 assert.equal(reloaded.actions.saveNow(), true);
 assert.equal(JSON.parse(storage.get(storageKey)).name, 'Imported map');
});

test('Fit saves and reopens wide maps and legacy fitted zooms', () => {
 reset();
 setViewportSize(900, 640);
 const id = actions.createNodeAt(20000, 0, { title: 'Distant node' });
 actions.resetCamera();
 assert.ok(getState().camera.zoom > 0 && getState().camera.zoom < 0.05);
 assert.equal(actions.saveNow(), true);
 assert.ok(parseProject(actions.exportJSON()).nodes[id]);
 const reloaded = openStore();
 assert.ok(reloaded.getState().project.nodes[id]);
 const oldZoom = reloaded.getState().camera.zoom;
 reloaded.actions.setZoom(oldZoom * 1.1);
 assert.equal(reloaded.getState().camera.zoom, oldZoom * 1.1);

 setViewportSize(0, 0);
 const camera = getState().camera;
 actions.resetCamera();
 assert.deepEqual(getState().camera, camera);
 const invalid = JSON.parse(actions.exportJSON());
 invalid.worlds[invalid.currentWorldId].camera.zoom = 0;
 assert.throws(() => parseProject(JSON.stringify(invalid)));
});

test('a previous recovery file remains available after a valid map has been saved', () => {
 reset();
 const backup = JSON.stringify({ ...fresh, name: 'Original recovery' });
 storage.set(recoveryKey, backup);
 const reloaded = openStore();
 assert.equal(reloaded.getState().project.name, fresh.name);
 assert.equal(reloaded.getState().recoveryRaw, backup);
});

test('Undo and Redo keep selections in the visible world and Delete ignores other worlds', () => {
 reset();
 const root = getState().project.rootWorldId;
 const rootNode = Object.values(getState().project.nodes)[0].id;
 const rootEdge = Object.values(getState().project.edges)[0].id;
 const child = Object.values(getState().project.nodes).find(node => node.childWorldId).childWorldId;
 actions.enterWorld(child);
 actions.createNodeAt(0, 0);
 actions.enterWorld(root);
 actions.selectNode(rootNode);
 actions.undo();
 assert.equal(getState().project.currentWorldId, child);
 assert.deepEqual(getState().ui.selectedNodeIds, []);
 assert.equal(getState().ui.inspectorOpen, false);
 actions.deleteNodes([rootNode]);
 actions.deleteEdges([rootEdge]);
 assert.ok(getState().project.nodes[rootNode]);
 assert.ok(getState().project.edges[rootEdge]);

 actions.selectNode(rootNode);
 actions.redo();
 assert.deepEqual(getState().ui.selectedNodeIds, []);
 assert.equal(getState().ui.inspectorOpen, false);
});
