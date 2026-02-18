import { app as n, BrowserWindow as i } from "electron";
import o from "node:path";
import { fileURLToPath as a } from "node:url";
const d = a(import.meta.url), t = o.dirname(d);
process.env.DIST = o.join(t, "../dist");
process.env.VITE_PUBLIC = n.isPackaged ? process.env.DIST : o.join(t, "../public");
let e;
const s = process.env.VITE_DEV_SERVER_URL;
function r() {
  e = new i({
    width: 1200,
    height: 800,
    icon: o.join(process.env.VITE_PUBLIC || "", "favicon.png"),
    webPreferences: {
      preload: o.join(t, "preload.js"),
      nodeIntegration: !1,
      contextIsolation: !0
    }
  }), e.webContents.on("did-finish-load", () => {
    e == null || e.webContents.send("main-process-message", (/* @__PURE__ */ new Date()).toLocaleString());
  }), e.webContents.openDevTools(), s ? e.loadURL(s) : e.loadFile(o.join(process.env.DIST || "", "index.html"));
}
n.on("window-all-closed", () => {
  process.platform !== "darwin" && n.quit();
});
n.on("activate", () => {
  i.getAllWindows().length === 0 && r();
});
n.setAppUserModelId("com.mrfrango.desktop");
n.whenReady().then(r);
