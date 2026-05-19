# Quick Starter Guide (Newbie Friendly)

This guide gets you from clone -> running app -> production build verification.

## 1) Prerequisites

- Git installed
- Node.js 22.x LTS or newer (recommended: latest Node LTS)
- npm (comes with Node)

Check versions:

```bash
git --version
node --version
npm --version
```

## 2) Clone and Enter the Project

```bash
git clone <your-repo-url>
cd ai-power-user-toolkit
```

## 3) Install Dependencies

```bash
npm install
```

Expected result:
- Install completes without `ERR!` failures
- `node_modules/` is created

## 4) Run Local Development Server

```bash
npm run dev
```

Expected result:
- Terminal prints a local URL (usually `http://localhost:5173/`)
- Opening that URL shows **AI Force Multiplier Playbook**

## 5) Verify Production Build

```bash
npm run build
```

Expected result:
- Build completes successfully
- `dist/` folder is generated

## 6) Preview the Production Build

```bash
npm run preview
```

Expected result:
- Terminal prints a preview URL
- The page loads and behaves the same as dev mode

## 7) First-Use Walkthrough

When the app opens:
- Use search bar to filter tips
- Expand a category (for example: Prompt Engineering Mastery)
- Expand a subsection
- Use Copy button on an example and verify copied state changes to `Copied!`

## 8) Daily Workflow

```bash
npm run dev
```

When shipping changes:

```bash
npm run build
npm run preview
```

## 9) If Something Fails

Use the FAQ for fast fixes:
- [FAQ](FAQ.md)
