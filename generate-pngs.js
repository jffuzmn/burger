const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 400,
    height: 300,
    show: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadFile(path.join(__dirname, 'generate-pngs.html'));

  ipcMain.on('pngs-ready', (_event, pngs) => {
    const desktop = path.join(os.homedir(), 'Desktop');
    pngs.forEach(({ name, dataURL }) => {
      const base64 = dataURL.replace(/^data:image\/png;base64,/, '');
      const buffer = Buffer.from(base64, 'base64');
      fs.writeFileSync(path.join(desktop, `${name}.png`), buffer);
      console.log(`Saved ${name}.png to Desktop`);
    });
    console.log(`\nDone! ${pngs.length} ingredient PNGs saved to Desktop.`);
    app.quit();
  });
});
