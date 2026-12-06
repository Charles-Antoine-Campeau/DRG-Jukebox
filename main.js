const { app, BrowserWindow } = require('electron/main');

const squirrelStartup = require('electron-squirrel-startup');
if (squirrelStartup) {
  app.quit();
}

if (
  !squirrelStartup &&
  app.isPackaged &&
  ['win32', 'darwin'].includes(process.platform)
) {
  const { updateElectronApp } = require('update-electron-app');
  updateElectronApp();
}

app.setAppUserModelId("com.squirrel.drg-jukebox.drg-jukebox");

const createWindow = () => {
  const win = new BrowserWindow({
    show: false,
    width: 800,
    height: 600,
    icon: "lootbug (no background)"
  })

  win.maximize()
  win.show()

  win.loadFile('index.html')
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})