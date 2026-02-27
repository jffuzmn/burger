const { app, BrowserWindow, ipcMain, nativeImage, Menu } = require('electron');
const path = require('path');

let renderWindow;
let burgerLayers = ['bottom-bun'];
let renderReady = false;

const VALID_INGREDIENTS = [
  'bottom-bun', 'patty', 'cheese', 'tomato', 'lettuce',
  'onion', 'pickle', 'ketchup', 'mustard', 'top-bun'
];

const LABELS = {
  'bottom-bun': 'Bottom Bun',
  'patty': 'Patty',
  'cheese': 'Cheese',
  'tomato': 'Tomato',
  'lettuce': 'Lettuce',
  'onion': 'Onion',
  'pickle': 'Pickle',
  'ketchup': 'Ketchup',
  'mustard': 'Mustard',
  'top-bun': 'Top Bun'
};

function matchIngredient(filePath) {
  const name = path.basename(filePath, path.extname(filePath))
    .toLowerCase()
    .replace(/[_\s]+/g, '-');

  if (VALID_INGREDIENTS.includes(name)) return name;

  const normalized = name.replace(/-/g, '');
  return VALID_INGREDIENTS.find(i => normalized === i.replace(/-/g, '')) || null;
}

function sendUpdate() {
  if (renderReady && renderWindow && !renderWindow.isDestroyed()) {
    renderWindow.webContents.send('burger-update', [...burgerLayers]);
  }
  updateDockMenu();
}

function updateDockMenu() {
  const template = [];

  burgerLayers.forEach(name => {
    template.push({ label: LABELS[name], enabled: false });
  });

  template.push({ type: 'separator' });

  if (burgerLayers.length > 1) {
    template.push({
      label: 'Undo',
      click: () => {
        burgerLayers.pop();
        sendUpdate();
      }
    });
  }

  template.push({
    label: 'Reset',
    click: () => {
      burgerLayers = ['bottom-bun'];
      sendUpdate();
    }
  });

  const menu = Menu.buildFromTemplate(template);
  app.dock.setMenu(menu);
}

// Handle files dropped on dock icon (macOS)
app.on('open-file', (event, filePath) => {
  event.preventDefault();
  const ingredient = matchIngredient(filePath);
  if (ingredient) {
    burgerLayers.push(ingredient);
    sendUpdate();
  }
});

app.whenReady().then(() => {
  // Hidden window used only for canvas rendering
  renderWindow = new BrowserWindow({
    width: 100,
    height: 100,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  renderWindow.loadFile('index.html');

  renderWindow.webContents.on('did-finish-load', () => {
    renderReady = true;
    sendUpdate();
  });
});

ipcMain.on('set-dock-icon', (_event, dataURL) => {
  if (process.platform === 'darwin') {
    const icon = nativeImage.createFromDataURL(dataURL);
    app.dock.setIcon(icon);
  }
});

// Keep running with no visible windows
app.on('window-all-closed', (e) => {
  // Do not quit
});
