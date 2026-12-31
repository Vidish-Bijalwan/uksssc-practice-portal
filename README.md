# UKSSSC Practice Portal

Unofficial practice portal for UKSSSC Police Constable preparation — OMR-style
mock tests, previous-year papers, chapter notes, flash notes, daily current
affairs, progress tracking and an admin CRM. English + Hindi, light/dark themes.

**Live:** https://uksssc-practice-portal.vercel.app

> Independent practice portal — not an official portal and not affiliated with
> UKSSSC or any government body. Official notices: https://sssc.uk.gov.in

## Stack

- Static frontend (HTML/CSS/JS, no build step) served by Vercel
- Serverless API in `api/index.js` (auth, progress sync, current-affairs
  refresh, analytics, admin CRM)
- Neon Postgres for user accounts/progress (versioned merge sync — progress is
  never overwritten by an older device)

## Run / deploy

Deployed on Vercel (project `uksssc-practice-portal`). `vercel.json` holds
rewrites, cache headers and the daily current-affairs cron.

Environment variables (set in Vercel, never committed):

- `DATABASE_URL` — Neon Postgres connection string
- `ADMIN_EMAILS` — comma-separated admin emails for the Admin CRM
  (defaults to the owner's email in code)

## Layout

- `index.html` + `*.js` — app shell and feature layers (OMR test engine,
  storage/sync, study books, hero, auth pages, analytics)
- `data.json`, `notes-data.json`, `pyq-questions.json` — question bank,
  chapter notes, previous-paper questions
- `blog/`, `*.html` — SEO pages (blog, news, mock tests, previous papers,
  current affairs, study material)
- `images/`, `icons/` — book covers, logo, favicons, subject icons
- `deploy.py`, `kb_build.py`, `seo_build.py` — deploy/build helpers

Screenshots, backups and local QA artifacts are git-ignored.
