const { app, BrowserWindow, session } = require("electron");
const path = require("path");

/** Landscape tablet-style default; user can resize. */
const DEFAULT_WIDTH = 1280;
const DEFAULT_HEIGHT = 800;

function createMainWindow() {
  const win = new BrowserWindow({
    width: DEFAULT_WIDTH,
    height: DEFAULT_HEIGHT,
    minWidth: 900,
    minHeight: 600,
    title: "SEARCH XC",
    autoHideMenuBar: true,
    backgroundColor: "#000000",
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      // Local www assets (videos, JSON) load from the same app folder.
      webSecurity: true,
    },
  });

  const indexHtml = path.join(__dirname, "..", "www", "index.html");
  win.loadFile(indexHtml);

  win.webContents.on("did-fail-load", function (_event, code, desc, url) {
    console.error("Failed to load:", code, desc, url);
  });
}

app.whenReady().then(function () {
  // Let CSV / file downloads use the system Downloads folder (or Save dialog).
  session.defaultSession.on("will-download", function (_event, item) {
    // Keep Electron's default destination; do not cancel.
    item.setSaveDialogOptions({
      title: "Save SEARCH XC export",
    });
  });

  createMainWindow();

  app.on("activate", function () {
    if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
  });
});

app.on("window-all-closed", function () {
  if (process.platform !== "darwin") app.quit();
});
