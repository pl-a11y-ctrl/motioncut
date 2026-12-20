const { app, BrowserWindow, Menu, ipcMain, shell, net } = require('electron');
const fsSync = require('fs');
const path = require('path');
const os = require('os');
const fsp = require('fs/promises');
const { exec } = require('child_process');

const expand = (p) => (p.startsWith('~') ? path.join(os.homedir(), p.slice(1)) : path.resolve(os.homedir(), p));
let win;

/* ---- Automatische Updates ----
 * Die Oberfläche (index.html) kommt bei jedem Start frisch von GitHub (Branch main)
 * und wird lokal zwischengespeichert. Ohne Internet startet die zuletzt geladene
 * oder die mitgelieferte Version. Alle 10 Minuten wird nach Änderungen gesucht.
 * Neue App-Versionen (DMG) werden über GitHub Releases gemeldet. */
const REPO = 'pl-a11y-ctrl/motioncut';
const REMOTE = `https://raw.githubusercontent.com/${REPO}/main/index.html`;
const BUNDLED = path.join(__dirname, 'index.html');
const cacheDir = () => app.getPath('userData');
const cacheFile = () => path.join(cacheDir(), 'ui-index.html');
const metaFile = () => path.join(cacheDir(), 'ui-meta.json');

function readMeta() { try { return JSON.parse(fsSync.readFileSync(metaFile(), 'utf8')); } catch { return null; } }
function cachedUi() {
  const m = readMeta();
  return m && m.appVersion === app.getVersion() && fsSync.existsSync(cacheFile()) ? m : null;
}
async function fetchUi(timeoutMs) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    const r = await net.fetch(`${REMOTE}?t=${Date.now()}`, { signal: ctl.signal, cache: 'no-store' });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const html = await r.text();
    if (!/^<!DOCTYPE html>/i.test(html) || !html.includes('<title>MotionCut</title>')) throw new Error('unerwarteter Inhalt');
    return html;
  } finally { clearTimeout(t); }
}
/** Lädt die neueste Oberfläche; gibt true zurück, wenn sie sich geändert hat. */
async function updateUi(timeoutMs) {
  const html = await fetchUi(timeoutMs);
  const old = cachedUi() && fsSync.readFileSync(cacheFile(), 'utf8');
  if (old === html) return false;
  await fsp.mkdir(cacheDir(), { recursive: true });
  await fsp.writeFile(cacheFile(), html, 'utf8');
  await fsp.writeFile(metaFile(), JSON.stringify({ appVersion: app.getVersion(), fetched: new Date().toISOString() }));
  return true;
}
function uiPath() { return cachedUi() ? cacheFile() : BUNDLED; }

function newerVersion(a, b) {
  const pa = a.split('.').map(Number), pb = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) { if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) > (pb[i] || 0); }
  return false;
}
async function checkRelease() {
  try {
    const r = await net.fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } });
    if (!r.ok) return;
    const j = await r.json();
    const v = String(j.tag_name || '').replace(/^v/, '');
    if (v && newerVersion(v, app.getVersion()) && win) win.webContents.send('mc-update', { kind: 'app', version: v, url: j.html_url });
  } catch {}
}
function startUpdateLoop() {
  setInterval(async () => {
    try { if (await updateUi(15000) && win) win.webContents.send('mc-update', { kind: 'ui' }); } catch {}
  }, 10 * 60 * 1000);
  setTimeout(checkRelease, 5000);
  setInterval(checkRelease, 6 * 60 * 60 * 1000);
}

function createWindow() {
  win = new BrowserWindow({
    width: 1500, height: 950, minWidth: 1000, minHeight: 640,
    titleBarStyle: 'hiddenInset', trafficLightPosition: { x: 16, y: 15 },
    backgroundColor: '#121316', title: 'MotionCut',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: false, webSecurity: false },
  });
  win.loadFile(uiPath());
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (/^https?:/.test(url)) { e.preventDefault(); shell.openExternal(url); }
  });
}

function buildMenu(tpl) {
  const conv = (items) => items.map((i) => {
    const o = { ...i };
    delete o.id;
    if (i.id) o.click = () => win && win.webContents.send('mc-menu', i.id);
    if (i.submenu) o.submenu = conv(i.submenu);
    return o;
  });
  const appMenu = { label: 'MotionCut', submenu: [{ role: 'about', label: 'Über MotionCut' }, { type: 'separator' }, { role: 'hide', label: 'MotionCut ausblenden' }, { role: 'hideOthers', label: 'Andere ausblenden' }, { type: 'separator' }, { role: 'quit', label: 'MotionCut beenden' }] };
  Menu.setApplicationMenu(Menu.buildFromTemplate([appMenu, ...conv(tpl || [])]));
}

ipcMain.handle('mc-menu-set', (_e, tpl) => buildMenu(tpl));
ipcMain.handle('mc-homedir', () => os.homedir());
ipcMain.handle('mc-tmpdir', () => os.tmpdir());
ipcMain.handle('mc-open', (_e, p) => shell.openPath(expand(p)));
ipcMain.handle('mc-show', (_e, p) => shell.showItemInFolder(expand(p)));
ipcMain.handle('mc-exec', (_e, cmd) => new Promise((res) => {
  exec(cmd, { maxBuffer: 16 * 1024 * 1024 }, (err, stdout, stderr) => res({ stdout, stderr, code: err ? (err.code ?? 1) : 0, signal: null, truncated: false }));
}));
ipcMain.handle('mc-fs', async (_e, op, p, a, b) => {
  const f = expand(p);
  try {
    switch (op) {
      case 'readFile': return a ? await fsp.readFile(f, a) : new Uint8Array(await fsp.readFile(f));
      case 'writeFile': return await fsp.writeFile(f, a, b);
      case 'appendFile': return await fsp.appendFile(f, a, b);
      case 'readdir': return (await fsp.readdir(f, { withFileTypes: true })).map((d) => ({ name: d.name, isFile: d.isFile(), isDirectory: d.isDirectory(), isSymbolicLink: d.isSymbolicLink() }));
      case 'exists': try { await fsp.access(f); return true; } catch { return false; }
      case 'mkdir': return await fsp.mkdir(f, a);
      case 'rm': return await fsp.rm(f, a);
      case 'rename': return await fsp.rename(f, expand(a));
      case 'copyFile': return await fsp.copyFile(path.isAbsolute(p) ? p : f, expand(a));
      default: throw new Error('EINVAL: ' + op);
    }
  } catch (e) {
    throw new Error((e.code ? e.code + ': ' : '') + e.message);
  }
});

app.setName('MotionCut');
ipcMain.handle('mc-app-version', () => app.getVersion());
ipcMain.handle('mc-file-url', (_e, p) => require('url').pathToFileURL(expand(p)).href);
ipcMain.handle('mc-reload', () => win && win.loadFile(uiPath()));
app.whenReady().then(async () => {
  buildMenu([]);
  try { await updateUi(3000); } catch {}
  createWindow();
  startUpdateLoop();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
