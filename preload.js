const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  openFFile: () => ipcRenderer.invoke('dialog:openFile')
});