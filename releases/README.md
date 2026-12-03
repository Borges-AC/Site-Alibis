Building a Windows installer (.exe)

This folder is where the built Windows installer will be placed when you run the Electron build.

Quick steps to produce a Windows installer on a Windows machine:

1. Install dev dependencies:

```bash
npm install
```

2. Build the web app and package a Windows installer (NSIS):

```bash
npm run electron:build
```

The produced installer will be in the `releases/` folder as configured in `package.json`.

If you just want to host an .exe file for users to download, place the file here and link to `/releases/Alibis-Setup.exe` from the site.
