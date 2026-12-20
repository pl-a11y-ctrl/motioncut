const { app, BrowserWindow, Menu, ipcMain, shell } = require('electron');
const path = require('path');
const os = require('os');
const fsp = require('fs/promises');
const { exec } = require('child_process');

const expand = (p) => (p.startsWith('~') ? path.join(os.homedir(), p.slice(1)) : path.resolve(os.homedir(), p));
let win;

function createWindow() {
  win = new BrowserWindow({
    width: 1500, height: 950, minWidth: 1000, minHeight: 640,
    titleBarStyle: 'hiddenInset', trafficLightPosition: { x: 16, y: 15 },
    backgroundColor: '#121316', title: 'MotionCut',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: false },
  });
  win.loadFile(path.join(__dirname, 'index.html'));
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
      default: throw new Error('EINVAL: ' + op);
    }
  } catch (e) {
    throw new Error((e.code ? e.code + ': ' : '') + e.message);
  }
});

app.setName('MotionCut');
app.whenReady().then(() => {
  buildMenu([]);
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
