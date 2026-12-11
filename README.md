# Vibecoding Flashcards

A single-page flashcards study app built with React and Vite. It has no backend.

- 10 cards on vibecoding. Tap a card to flip it.
- Mark each card **Known** or **To review**.
- Shuffle the cards you haven't marked yet.
- Track progress with counts, a progress bar and one dot per card.
- At the end, a summary shows your score and the cards to review, with buttons to study those cards or restart.

Keyboard: Space flips the card, ← → move between cards, K marks known, R marks review.

## Run it

```bash
npm install
npm run dev      # start the dev server
npm run build    # build static files into dist/
```

The built `dist/` folder can be served from any static host.
