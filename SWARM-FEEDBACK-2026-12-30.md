# Swarm feedback — 30 Dec 2026 (5 lanes, 90 feedbacks gathered)

Lanes: 1 dashboard/theme/logo (18), 2 test/OMR (18), 3 CA/PYQ/guidelines (19),
4 study/flash/covered/bookmarks (18), 5 profile/login/mobile/Hindi/dark (17).

## Done this batch (verified local 40/40, then live)
1. Approved dot-matrix logo restored clean: transparent rounded crop, all favicon/icon sizes regenerated, 52px sidebar, logo-192 derivative (was 263KB at 46px).
2. Corrupt home.svg/results.svg (saved 404 text) replaced; all icon strokes normalized to currentColor.
3. Fake performance-chart second series (55% of own score labelled Weekly Avg) removed; week minibars 0-height at 0; upcoming mocks show year 2027; hero "Target exam ~94 days (tentative)"; guest greeting/sidebar no longer hardcode Vidish.
4. Search flex wins (420px), muted text contrast up, orange CTA darkened (#ea580c→#c2410c), 3px focus ring.
5. Dark stat/continue icon tiles themed; sidebar keyboard-focusable (Enter/Space), modal role=dialog + Escape, img alt audit.
6. Mobile: Login visible in topbar (was hidden by cascade), focus/theme switches hidden on mobile, stats 2-col, progress bars kept.
7. CRITICAL auth: register/reset read name/recovery-code AFTER re-render wiped them — captured before render; errors preserve typed values + focus error; labels for=; remember-me honoured server-side (1 vs 90 days).
8. Generic login error (no enumeration), timingSafeEqual password/recovery compare, recovery code 64-bit, change-password revokes other sessions, state size cap 500KB, img proxy blocks private hosts.
9. Logout clears local progress (no leak to next user/guest claim).
10. Proctoring: dedupe 3s (tab-switch no longer double-counts), gated to proctored tests only (practice/bookmarks unproctored + honest toast), clipboard block gated.
11. Expired resumed test auto-submits saved answers instead of silent deletion; leave-test guard modal; Clear Response button; review filter reset on submit.
12. Accuracy one definition: subject/chapter/history = correct/answered (skipped excluded).
13. Streak/day keys in Asia/Kolkata (was UTC).
14. Profile honesty: guest "Saved in this browser — login to sync", tentative date label, Hindi Low/Medium.
15. Data: flash subject casing fixed (Uttarakhand GK 193 cards now filterable, chips sum), 6 duplicate flash facts removed (1,223→1,217), GK/GS 40 questions folded to canonical subject (shelf sums = 1,115), stable question IDs added, study header notes count = 91.
16. Reader Mark Covered fixed (was array-index + missing subject/on — could never work); covered % validated against canonical chapters.
17. Flash keyboard no longer hijacks typing in search; flash goal relabelled all-time (was lifetime-as-today).
18. CA: undated RSS items no longer fabricated as today (skipped), IST dates, Hindi date labels, sources list complete (PIB EN+HI), no-image grey boxes removed, article image alt text, IMPORTANT Hindi.
19. PYQ: "Attempt Paper"→"View Breakdown", "Solve real papers" overclaim removed, Set A labelled on official key, honesty note reconciled (image-only PDF p.51 transcription).
20. Guidelines print expands all sections + hides nav (print CSS + expand on print click).
21. Manifest theme/background + maskable icon, absolute og:image, font preconnect, data.json preload, cache headers for icons/data.
22. Test options radio semantics + keyboard Enter/Space, aria-checked.

## Partial / roadmap (honest, not claimed done)
- Slim icon rail 64→232 hover (reference headline) vs current expanded sidebar — needs user sign-off which supersedes.
- CSS collapse of 3 stacked theme systems (312 !important) — final layer added, full collapse pending.
- Hindi: 120 questions without q_hi (80 UK GK + 40 GK/GS), notes/flash bodies English — translation pending, labelled in reader.
- Question taxonomy: 390 questions non-canonical chapter labels; covered-builder backfill — remap pending.
- Sync last-write-wins merge, rate-limiting (serverless), HttpOnly cookie sessions — pending.
- Result/history persistence + clickable history review — pending.
- CA global search, importance relevance scoring, refresh per-feed status — pending.
- PYQ 2025 OMR attempt, OMR pagination/timer — pending.
- Flash cloze fronts, SRS intervals, stable-ID state migration for bookmarks — pending (IDs added to data).
- A11y full pass (form element, focus trap), performance bank split — pending.
