const { app, BrowserWindow, globalShortcut, shell } = require("electron");
const path = require("node:path");
const { ipcMain } = require("electron");
let win;
function createWindow() {
  win = new BrowserWindow({width:1440,height:920,minWidth:900,minHeight:640,
    title:"jojoCHENDGER — CS2 Winter Preview",backgroundColor:"#08111c",autoHideMenuBar:true,
    webPreferences:{contextIsolation:true,nodeIntegration:false,sandbox:true,preload:path.join(__dirname,"preload.js")}});
  win.loadFile(path.join(__dirname,"index.html"));
  win.webContents.setWindowOpenHandler(({url}) => {
    if(url.startsWith("https://")) shell.openExternal(url);
    return {action:"deny"};
  });
  win.on("closed",()=>{win=null;});
}
app.whenReady().then(()=>{
  createWindow();
  globalShortcut.register("Insert",()=>{
    if(!win)return;
    if(win.isMinimized())win.restore();
    win.show();
    win.webContents.send("toggle-menu");
  });
  app.on("activate",()=>{if(BrowserWindow.getAllWindows().length===0)createWindow();});
});
app.on("will-quit",()=>globalShortcut.unregisterAll());
app.on("window-all-closed",()=>{if(process.platform!=="darwin")app.quit();});
