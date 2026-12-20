const { contextBridge, ipcRenderer } = require('electron');

const unwrap = (p) => p.catch((e) => { throw new Error(String(e.message || e).replace(/^Error invoking remote method '[^']+': (Error: )?/, '')); });

contextBridge.exposeInMainWorld('mcNative', {
  fs: (op, p, a, b) => unwrap(ipcRenderer.invoke('mc-fs', op, p, a, b)),
  homedir: () => ipcRenderer.invoke('mc-homedir'),
  tmpdir: () => ipcRenderer.invoke('mc-tmpdir'),
  exec: (cmd) => ipcRenderer.invoke('mc-exec', cmd),
  openPath: (p) => ipcRenderer.invoke('mc-open', p),
  showItem: (p) => ipcRenderer.invoke('mc-show', p),
  setMenu: (tpl) => ipcRenderer.invoke('mc-menu-set', tpl),
  onMenu: (cb) => ipcRenderer.on('mc-menu', (_e, id) => cb(id)),
  onUpdate: (cb) => ipcRenderer.on('mc-update', (_e, info) => cb(info)),
  appVersion: () => ipcRenderer.invoke('mc-app-version'),
  reload: () => ipcRenderer.invoke('mc-reload'),
});
