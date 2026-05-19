# FAQ: Setup and Usage

## Setup FAQ

### 1) `npm install` fails. What should I do first?
Run:

```bash
node --version
npm --version
```

Then:

```bash
npm cache verify
npm install
```

If still failing, delete `node_modules` and `package-lock.json`, then reinstall:

```bash
rm -rf node_modules package-lock.json
npm install
```

Windows PowerShell alternative:

```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install
```

### 2) Which Node version is supported?
Use Node `22.x` or newer. If your version is older, update Node and retry.

### 3) I get peer dependency warnings. Is that fatal?
Usually no. Warnings are different from install errors. If the install finishes and app runs, you can continue.

### 4) `npm run dev` says port is already in use.
Start Vite on another port:

```bash
npm run dev -- --port 5174
```

Then open the new URL printed in terminal.

### 5) I see a blank page after starting dev server.
Check:
- Terminal for compile errors
- Browser DevTools console for runtime errors
- You opened the exact local URL printed by Vite

Then restart:

```bash
npm run dev
```

### 6) `npm run build` fails but dev works.
Build is stricter. Fix any reported syntax/import issues first. Then rerun:

```bash
npm run build
```

### 7) `npm run preview` and `npm run dev` feel different. Why?
- `dev`: hot-reload development server
- `preview`: serves already built production files from `dist/`

Use `preview` to validate production behavior.

## Usage FAQ

### 8) Search shows no results. Is that a bug?
Not necessarily. The search filters titles/content/code text. Try broader keywords like `prompt`, `test`, `performance`, or clear the search box.

### 9) Copy button does nothing.
Clipboard APIs may be blocked by browser permissions or insecure context. Use a modern browser and local URL from Vite (`http://localhost:5173` or similar).

### 10) The `Copied!` state disappears quickly. Is that expected?
Yes. It resets automatically after a short timeout.

### 11) Can I add my own guide sections?
Yes. Edit `src/AI-Force-Multiplier-Guide.jsx` and add a new object to `guideSections` with `id`, `title`, `content`, and optional `code`.

### 12) I changed text but don’t see updates.
Make sure `npm run dev` is running and save the file. If still stale, hard refresh browser.

### 13) Why are some examples long?
This app is intentionally a practical playbook, not short tips only. Use section expand/collapse and search to navigate quickly.

### 14) Can this app run without internet?
After dependencies are installed once, local development/build usually works offline. Some fonts or external assets may not load if your network blocks them.

### 15) How do I confirm everything is healthy before sharing?
Run:

```bash
npm run build
npm run preview
```

Then manually verify:
- Search works
- Expand/collapse works
- Copy button state changes to `Copied!`
