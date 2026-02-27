const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('burger', {
  onBurgerUpdate: (callback) => {
    ipcRenderer.on('burger-update', (_event, layers) => callback(layers));
  },
  setDockIcon: (dataURL) => {
    ipcRenderer.send('set-dock-icon', dataURL);
  }
});
