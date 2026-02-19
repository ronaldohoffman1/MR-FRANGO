import { app as n, BrowserWindow as r } from "electron";
import o from "node:path";
import { fileURLToPath as l } from "node:url";
n.commandLine.appendSwitch("autoplay-policy", "no-user-gesture-required-ui-activation");
const c = l(import.meta.url), t = o.dirname(c);
process.env.DIST = o.join(t, "../dist");
process.env.VITE_PUBLIC = n.isPackaged ? process.env.DIST : o.join(t, "../public");
let e;
const d = process.env.VITE_DEV_SERVER_URL;
function p() {
  if (e = new r({
    width: 1200,
    height: 800,
    icon: o.join(process.env.VITE_PUBLIC || "", "favicon.png"),
    webPreferences: {
      preload: o.join(t, "preload.mjs"),
      nodeIntegration: !1,
      contextIsolation: !0,
      webSecurity: !0
    }
  }), e.webContents.on("did-finish-load", () => {
    e == null || e.webContents.send("main-process-message", (/* @__PURE__ */ new Date()).toLocaleString());
  }), e.webContents.openDevTools(), e.webContents.on("did-fail-load", (i, a, s) => {
    console.error("Failed to load:", a, s), e == null || e.webContents.executeJavaScript(`
            document.body.innerHTML = '<div style="color:red; padding:20px;"><h1>Failed to load app</h1><p>Error: ${s} (${a})</p><p>Path: ${o.join(process.env.DIST || o.join(n.getAppPath(), "dist"), "index.html").replace(/\\/g, "\\\\")}</p></div>';
        `);
  }), d)
    e.loadURL(d);
  else {
    const i = o.join(process.env.DIST || o.join(n.getAppPath(), "dist"), "index.html");
    e.loadFile(i);
  }
}
n.on("window-all-closed", () => {
  process.platform !== "darwin" && n.quit();
});
n.on("activate", () => {
  r.getAllWindows().length === 0 && p();
});
n.setAppUserModelId("com.mrfrango.desktop");
n.whenReady().then(p);
