const { app, BrowserWindow, dialog } = require('electron');

const appUrl = 'http://localhost:8000/include/connexion.php';

function createWindow() {
  const window = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1024,
    minHeight: 640,
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  window.once('ready-to-show', () => window.show());

  window.loadURL(appUrl).catch(async () => {
    await dialog.showMessageBox(window, {
      type: 'error',
      title: 'madiCash',
      message: 'Le serveur PHP de madiCash est indisponible.',
      detail: 'Démarrez votre serveur PHP sur http://localhost:8000, puis relancez madiCash.'
    });
    app.quit();
  });
}

app.whenReady().then(() => {
  app.setAppUserModelId('com.madicash.app');
  createWindow();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
