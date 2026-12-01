const { app, BrowserWindow } = require('electron');
const { ElectronBlocker } = require('@ghostery/adblocker-electron');
const fetch = require('cross-fetch');
const path = require('path');

app.whenReady().then(async () => {
  const win = new BrowserWindow({
    width: 1200, height: 800,
    title: 'Joakims Browser',
    icon: path.join(__dirname, 'icon.png')
  });

  const blocker = await ElectronBlocker.fromPrebuiltAdsAndTracking(fetch);
  blocker.enableBlockingInSession(win.webContents.session);

  // Block pop-up windows
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));

  win.loadURL('https://duckduckgo.com');
});
