# Vibecoding Flashcards

A single-page flashcards study app made with plain JavaScript, React, HTML and CSS. It has no backend, no build step and no bundler.

- 10 cards on vibecoding. Tap a card to flip it.
- Mark each card **Known** or **To review**.
- Shuffle the cards you haven't marked yet.
- Track progress with counts, a progress bar and one dot per card.
- At the end, a summary shows your score and the cards to review, with buttons to study those cards or restart.

Keyboard: Space flips the card, ← → move between cards, K marks known, R marks review.

## Run it

Open `index.html` in a browser. Nothing to install. It also works when served from any static host, such as GitHub Pages.

## Files

- `index.html`: the page; loads React, then the app scripts in order
- `css/styles.css`: all styling
- `js/cards.js`: the questions and answers
- `js/components/`: `Flashcard.js`, `Progress.js`, `Summary.js`
- `js/app.js`: app state and logic; mounts the app
- `vendor/`: React 18.3.1 and ReactDOM 18.3.1 browser builds (MIT licence), kept in the repo so the app works offline

The code uses `React.createElement` (aliased as `h`) instead of JSX, because JSX needs a compiler.
