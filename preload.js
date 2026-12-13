const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("jojoDesktop", {
  onToggleMenu: (callback) => ipcRenderer.on("toggle-menu", callback),
  openInspect: (url) => ipcRenderer.invoke("open-inspect", url)
});
