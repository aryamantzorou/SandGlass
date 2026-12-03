# Sandglass

A quiet, offline-first studio for writing novels, built as a single-page installable app (PWA).
Chapters, beat tracker, story bible, character sheets, continuity cards, cutting room,
comments, five themes, autosave, version snapshots and Word (.docx) export.

No server, no account, no tracking. Your text stays in your browser.

## Publish it with GitHub Pages

1. Create a new repository on GitHub (e.g. `sandglass`).
2. Upload everything in this folder (`index.html`, `sw.js`, `manifest.webmanifest`, `icons/`, `vendor/`).
3. Go to **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
4. After a minute your app is live at `https://<your-username>.github.io/<repo-name>/`.

> GitHub Pages on a free account requires a **public** repository. The repository only contains the app,
> never your manuscript. Your writing lives in your browser, not in the repo.

## Install it as a desktop app

Open your Pages URL in Chrome or Edge, then use the **Install** icon in the address bar
(or menu → *Install Sandglass*). It opens in its own window, works offline and gets its own
icon on your desktop or taskbar.

Installing only works over `https://` (or `localhost`), not by double-clicking `index.html`.

## Your data, and how to keep it safe

- Everything autosaves to the browser's local storage for the site/app you are using.
- Clearing "site data" for the site deletes your project. Treat the browser copy as a working copy.
- **Back up regularly:** top bar → **Versions** → *Download* saves a `.json` snapshot of the whole project.
  Keep those somewhere safe (a private folder, cloud drive, or a *private* repo). `*.json` and `*.docx`
  are in `.gitignore` so they are not committed by accident.
- To move a project to a new browser or computer: **Versions → Download** there, **Import** here.
- The app asks the browser for persistent storage, which makes accidental eviction less likely.

## Updating the app

After changing `index.html`, edit `CACHE_VERSION` in `sw.js` (e.g. `v1` → `v2`) and push.
Installed copies pick up the new version the next time they are opened online.

## Files

| File | Purpose |
|------|---------|
| `index.html` | The whole app |
| `manifest.webmanifest` | Name, colours and icons for installation |
| `sw.js` | Service worker: offline cache |
| `vendor/docx.umd.js` | [docx](https://github.com/dolanmiu/docx) 8.5.0 (MIT), bundled for offline Word export |
| `icons/` | App icons |
