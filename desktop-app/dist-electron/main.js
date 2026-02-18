import { app as n, BrowserWindow as s } from "electron";
import o from "node:path";
import { fileURLToPath as a } from "node:url";
const d = a(import.meta.url), i = o.dirname(d);
process.env.DIST = o.join(i, "../dist");
process.env.VITE_PUBLIC = n.isPackaged ? process.env.DIST : o.join(i, "../public");
let e;
const t = process.env.VITE_DEV_SERVER_URL;
function r() {
  e = new s({
    width: 1200,
    height: 800,
    icon: o.join(process.env.VITE_PUBLIC || "", "favicon.png"),
    webPreferences: {
      preload: o.join(i, "preload.js"),
      nodeIntegration: !1,
      contextIsolation: !0
    }
  }), e.webContents.on("did-finish-load", () => {
    e == null || e.webContents.send("main-process-message", (/* @__PURE__ */ new Date()).toLocaleString());
  }), t ? e.loadURL(t) : e.loadFile(o.join(process.env.DIST || "", "index.html"));
}
n.on("window-all-closed", () => {
  process.platform !== "darwin" && n.quit();
});
n.on("activate", () => {
  s.getAllWindows().length === 0 && r();
});
n.setAppUserModelId("com.mrfrango.desktop");
n.whenReady().then(r);
