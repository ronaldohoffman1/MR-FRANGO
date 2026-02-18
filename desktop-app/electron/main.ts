import { app, BrowserWindow } from 'electron'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// Allow autoplay without user interaction (important for sound notifications)
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required-ui-activation');

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// The built directory structure
//
// ├─┬─ dist
// │ └── index.html
// ├── dist-electron
// │ ├── main.js
// │ └── preload.mjs
//
// The built directory structure
//
// ├─┬─ dist
// │ └── index.html
// ├── dist-electron
// │ ├── main.js
// │ └── preload.mjs
//
process.env.DIST = path.join(__dirname, '../dist')
process.env.VITE_PUBLIC = app.isPackaged ? process.env.DIST : path.join(__dirname, '../public')

let win: BrowserWindow | null

const VITE_DEV_SERVER_URL = process.env['VITE_DEV_SERVER_URL']

function createWindow() {
    win = new BrowserWindow({
        width: 1200,
        height: 800,
        icon: path.join(process.env.VITE_PUBLIC || '', 'favicon.png'),
        webPreferences: {
            preload: path.join(__dirname, 'preload.mjs'),
            nodeIntegration: true, // Enable if needed, but risky. Keeping false usually better if preload works.
            contextIsolation: true,
            webSecurity: false // Disable webSecurity temporarily to allow local resource loading if strict blocking is the issue
        },
    })

    // Test active push message to Renderer-process.
    win.webContents.on('did-finish-load', () => {
        win?.webContents.send('main-process-message', (new Date).toLocaleString())
    })

    // Open DevTools to debug white screen
    win.webContents.openDevTools()

    // Handle load failures
    win.webContents.on('did-fail-load', (_event, errorCode, errorDescription) => {
        console.error('Failed to load:', errorCode, errorDescription);
        win?.webContents.executeJavaScript(`
            document.body.innerHTML = '<div style="color:red; padding:20px;"><h1>Failed to load app</h1><p>Error: ${errorDescription} (${errorCode})</p><p>Path: ${path.join(process.env.DIST || path.join(app.getAppPath(), 'dist'), 'index.html').replace(/\\/g, '\\\\')}</p></div>';
        `);
    });

    if (VITE_DEV_SERVER_URL) {
        win.loadURL(VITE_DEV_SERVER_URL)
    } else {
        const indexPath = path.join(process.env.DIST || path.join(app.getAppPath(), 'dist'), 'index.html')
        win.loadFile(indexPath)
    }
}

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit()
    }
})

app.on('activate', () => {
    // On OS X it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow()
    }
})

// Set App ID for Windows notifications
app.setAppUserModelId('com.mrfrango.desktop')

app.whenReady().then(createWindow)
