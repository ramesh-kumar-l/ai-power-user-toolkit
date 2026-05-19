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
Usually no. Warnings are different from install errors. If install completes and the app runs, you can continue.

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
Build is stricter. Fix reported syntax/import issues first, then rerun:

```bash
npm run build
```

If the error mentions Tailwind/PostCSS plugin mismatch, confirm dev dependencies include:
- `tailwindcss`
- `postcss`
- `autoprefixer`
- `@tailwindcss/postcss`

And `postcss.config.js` includes `@tailwindcss/postcss` plugin.

### 7) `npm run preview` and `npm run dev` feel different. Why?
- `dev`: hot-reload development server
- `preview`: serves built production files from `dist/`

Use `preview` to validate production behavior and final styling.

### 8) Why does the app look plain/white instead of the styled UI?
This usually means CSS/Tailwind processing failed.

Check:
- `npm install` completed successfully
- `npm run dev` has no CSS build errors
- `src/index.css` includes Tailwind directives
- PostCSS/Tailwind packages are installed

Then stop and restart dev server.

## Usage FAQ

### 9) Why does the theme not match my system on first launch?
On first launch, the app reads your system preference (`prefers-color-scheme`). If your OS theme changed recently, refresh once.

### 10) Theme resets or does not persist. How do I fix it?
Theme persistence uses `localStorage`.

Check:
- Browser privacy settings are not blocking storage
- You are on the same origin/port
- No extension is clearing site storage automatically

After selecting a theme, refresh page to confirm persistence.

### 11) How do I use `Expand all` / `Collapse all` effectively?
Open a section first, then use `Expand all` to scan all subsections quickly. Use `Collapse all` to reset and move to another section with less scrolling.

### 12) Search shows no results. Is that a bug?
Not necessarily. Search matches subsection titles, content, and code text. Try broader keywords (`prompt`, `test`, `performance`) or clear the search box.

### 13) Copy button works in one browser but not another.
Clipboard behavior can vary by browser permissions and security context.

Use:
- Modern browser
- Local Vite URL (`http://localhost:5173` or similar)
- Allowed clipboard permissions for the site

### 14) The `Copied!` state disappears quickly. Is that expected?
Yes. It resets automatically after a short timeout.

### 15) Can I add my own guide sections?
Yes. Edit `src/AI-Force-Multiplier-Guide.jsx` and add a new object to `guideSections` with `id`, `title`, `content`, and optional `code`.

### 16) I changed text but don’t see updates.
Make sure `npm run dev` is running and save the file. If still stale, hard refresh browser.

### 17) Can this app run without internet?
After dependencies are installed once, local development/build usually works offline. External fonts may not load in restricted networks.

### 18) How do I confirm everything is healthy before sharing?
Run:

```bash
npm run build
npm run preview
```

Then manually verify:
- Theme toggle works and persists
- Search works
- Expand/collapse and section-level bulk controls work
- Copy button state changes to `Copied!`
