# sniply — URL shortener frontend

React + Vite + Tailwind CSS v4 frontend for your Express/MongoDB URL shortener.

## Setup

1. Copy this whole `client` folder into your project, next to `server`.
2. Install dependencies:
   ```bash
   cd client
   npm install
   ```
3. `.env` is already included, pointing at `http://localhost:5000/api/url`.
   Change `VITE_API_BASE_URL` there if your backend runs on a different host/port.
4. Run the backend (`server`) and then the frontend:
   ```bash
   npm run dev
   ```
5. Open the printed local URL (usually `http://localhost:5173`).

## What's wired up

- **Shorten a link** — the hero form calls `POST /api/url` and drops the result
  straight into the "browser mockup" capsule, matching what your
  `createShortUrlService` returns (`originalUrl`, `shortCode`, `shortUrl`).
- **Check a link's performance** — the dark analytics panel calls
  `GET /api/url/:shortCode` and shows real `clicks`, `createdAt`, `updatedAt`
  from your database (paste either the bare code, e.g. `r8XkLz`, or the full
  short link).
- Toast notifications for success/error/copy states, all backed by your API's
  actual `message` fields.

## One backend thing worth checking

`server/services/url.service.js` currently does:

```js
const generateUniqueShortCode = require("./url.service");
```

That requires the file itself, so `generateUniqueShortCode` ends up being the
whole `module.exports` object rather than a short-code-generating function —
calling it in `createShortUrlService` will throw. You'll likely want a
separate `utils/generateShortCode.js` (e.g. using `nanoid`, which is already
in your `package.json`) and import that instead. Once that's fixed, the
"Shorten" button above will work end to end.
