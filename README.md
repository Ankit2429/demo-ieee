# HackVolt

Website for HackVolt, BEC IEEE's 24-hour hackathon. Next.js 16, Tailwind v4, motion, three.js.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## Where to change things

- **All text, links, schedule, gallery photos and videos:** `lib/event.ts`
- **Registration inbox:** `EVENT.registrationEmail` in `lib/event.ts`. Entries are emailed by `app/api/register/route.ts` through Gmail. Set `GMAIL_USER` and `GMAIL_APP_PASSWORD` (see `.env.example`) in `.env.local` locally and in your host's environment variables when deployed. Without them the form shows "Registrations aren't switched on yet".
- **Your own photos/videos:** put them in `public/media/` and reference them as `/media/your-file.jpg`.

## Pages

- `/` home: hero, about, schedule, gallery, BEC IEEE links
- `/gallery` full-screen photo and video gallery
- `/register` team registration form (no login)
