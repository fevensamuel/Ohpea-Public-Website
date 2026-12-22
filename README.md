# OPHEA Public Website

Public website of the **Oromia Hospitality Professionals and Entrepreneurs Association**. Built with React, TypeScript, Vite and Tailwind CSS, in five languages (English, Afaan Oromoo, Amharic, Arabic, French).

## Getting started

```bash
npm install
cp .env.example .env   # set VITE_API_URL to the backend
npm run dev            # http://localhost:5173
```

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build into `dist/` |
| `npm run lint` | Type check |
| `npm run i18n:check` | Translation key parity |

## Structure

```
public/        brand assets and photographs
src/api/       backend requests
src/components/ shared and page components
src/pages/     routes
src/i18n/      languages
docs/          backend, translation and photo notes
```

The host must serve `index.html` for unknown paths (single-page app routing).
