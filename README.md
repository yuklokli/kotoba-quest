# ことばクエスト · Kotoba Quest

A friendly, self-contained game for learning basic Japanese vocabulary. Built as a single
HTML file — no install, no build step, works offline.

## Features
- **6 topics** (Daily Interaction, Food, Animals, Numbers, Colors, Nature), 15 words each
- Every word shows its **五十音 reading** (かな + rōmaji), an **emoji picture**, and the English meaning
- **Native pronunciation** via the browser's speech synthesis (tap 🔊)
- **5 ways to study:** Flashcards · Read & Match · Picture Quiz · Listening · Word List
- **Gamified:** XP, levels, streaks, lives, stars, and per-topic high scores
- **Shared notebook** to jot down questions (saved in your browser)
- **Hide rōmaji** toggle to test your kana reading
- **Word List** with an "Added" column that tracks your vocabulary growth over time
- **Installable app (PWA):** add it to your phone/desktop home screen and play offline

## Play it
- **Online:** enable GitHub Pages for this repo, then open the published link.
- **Locally:** open `index.html` in any modern browser.

> Note: the "Install app" button and offline mode only appear when the game is served over
> https (e.g. GitHub Pages), not when opened directly from a local file.

## Adding words
Vocabulary lives in the `TOPICS` array inside `index.html`. Each word is:
`{ jp, kana, romaji, en, emoji, added }`. New words carry an `added:"YYYY-MM-DD"` date so the
Word List's "Added" column reflects when they joined.

Your progress (XP, streaks, notes) is stored in your browser's `localStorage`, so it stays on
the device you play on.
