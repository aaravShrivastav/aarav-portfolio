# Aarav Shrivastav — Portfolio

Interactive OS-style portfolio (draggable windows, dock, terminal, Ctrl+K search, animated pixel-art city) with a classic "Plain View" website. Phones open Plain View automatically.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run lint
```

## Edit content

| What | Where |
|------|-------|
| Name, bio, links, education, experience, projects, skills, ratings | `src/data/profile.ts` |
| Contact cards | `src/data/contactLinks.tsx` |
| Resume PDF | replace `public/resume.pdf` |
| Calendly booking widget | set `profile.calendly` to your Calendly URL (shows instead of the message form) |
| Terminal commands | `COMMANDS` in `src/apps/Terminal.tsx` |
| Desktop apps (dock order, colours, window sizes) | `src/os/apps.ts` |
| Wallpaper colours | `SKY` / `WINDOW_COLORS` in `src/os/Wallpaper.tsx` |

## Deploy (Vercel)

1. Push this folder to a GitHub repo.
2. On [vercel.com](https://vercel.com) → **Add New Project** → import the repo. Vercel detects Vite automatically (build `npm run build`, output `dist`).
3. Deploy. Optionally rename the project to get `aarav-shrivastav.vercel.app`.
