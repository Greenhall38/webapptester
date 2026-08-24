# Pulse Fitness Club — Gym Webapp Mockup

A full-stack gym website mockup with a live Node/Express backend behind every
interactive button — not just static UI. Layout and color direction are drawn
from Training Day HC (Scoresby) and Goodlife Health Clubs (Wantirna,
Ringwood): dark, high-energy hero and membership sections with an orange
accent, clean light sections for programs/timetable/trainers.

## Run it

```bash
npm install
npm start
```

Then open http://localhost:3000.

## What's "live"

- **Timetable** — `/api/classes` filters by day/category server-side; each
  row's spot count is real backend state.
- **Class booking** — the "Book" button opens a modal that `POST`s to
  `/api/bookings`, decrements the class's real spot count, and shows a
  confirmation toast. Fully booked classes disable the button.
- **Membership signup** — "Join Now" on a plan `POST`s to `/api/memberships`,
  which increments the live "Active Members" stat shown in the header stats
  bar.
- **Contact form** — `POST`s to `/api/contact` and stores the message
  server-side.
- **Stats bar** — pulled live from `/api/stats` and refreshes after a
  booking/join.

All data lives in memory (`data.js`) and resets when the server restarts —
there's no database, by design, since this is a mockup.

## Structure

```
server.js        Express app + API routes
data.js          In-memory seed data (classes, trainers, plans)
public/          Static frontend (HTML/CSS/vanilla JS, no build step)
```
