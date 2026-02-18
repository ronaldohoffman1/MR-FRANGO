import { app, BrowserWindow } from "electron";
import path from "node:path";
import { fileURLToPath } from "node:url";
app.commandLine.appendSwitch("autoplay-policy", "no-user-gesture-required-ui-activation");
const __filename$1 = fileURLToPath(import.meta.url);
const __dirname$1 = path.dirname(__filename$1);
process.env.DIST = path.join(__dirname$1, "../dist");
process.env.VITE_PUBLIC = app.isPackaged ? process.env.DIST : path.join(__dirname$1, "../public");
let win;
const VITE_DEV_SERVER_URL = process.env["VITE_DEV_SERVER_URL"];
function createWindow() {
  win = new BrowserWindow({
    width: 1200,
    height: 800,
    icon: path.join(process.env.VITE_PUBLIC || "", "favicon.png"),
    webPreferences: {
      preload: path.join(__dirname$1, "preload.mjs"),
      nodeIntegration: true,
      // Enable if needed, but risky. Keeping false usually better if preload works.
      contextIsolation: true,
      webSecurity: false
      // Disable webSecurity temporarily to allow local resource loading if strict blocking is the issue
    }
  });
  win.webContents.on("did-finish-load", () => {
    win == null ? void 0 : win.webContents.send("main-process-message", (/* @__PURE__ */ new Date()).toLocaleString());
  });
  win.webContents.openDevTools();
  win.webContents.on("did-fail-load", (_event, errorCode, errorDescription) => {
    console.error("Failed to load:", errorCode, errorDescription);
    win == null ? void 0 : win.webContents.executeJavaScript(`
            document.body.innerHTML = '<div style="color:red; padding:20px;"><h1>Failed to load app</h1><p>Error: ${errorDescription} (${errorCode})</p><p>Path: ${path.join(process.env.DIST || path.join(app.getAppPath(), "dist"), "index.html").replace(/\\/g, "\\\\")}</p></div>';
        `);
  });
  if (VITE_DEV_SERVER_URL) {
    win.loadURL(VITE_DEV_SERVER_URL);
  } else {
    const indexPath = path.join(process.env.DIST || path.join(app.getAppPath(), "dist"), "index.html");
    win.loadFile(indexPath);
  }
}
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
app.setAppUserModelId("com.mrfrango.desktop");
app.whenReady().then(createWindow);
