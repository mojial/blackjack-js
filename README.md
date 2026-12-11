# Blackjack

A browser-based Blackjack game built with JavaScript and Vite. Play against an automated dealer, draw cards, stand on your total and start a fresh round at any time.

## Features

- Start a new round with a freshly shuffled deck.
- Draw cards and track the player's running total.
- Stand to let the computer play its turn.
- Automatically finish the round when the player goes over 21 or reaches 21.
- Display player and computer cards using the card image assets included in the repository.

## Tech stack

- JavaScript (ES modules)
- Vite
- Underscore.js for deck shuffling
- HTML5 and CSS3
- Bootstrap 5 stylesheet (loaded from a CDN)

## Run locally

**Requirements:** Node.js and npm.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the Vite development server:

   ```bash
   npm run dev
   ```

3. Open the local URL printed by Vite in the terminal.

To build the production bundle:

```bash
npm run build
```

To serve the production build locally:

```bash
npm run preview
```

---

[GitHub profile](https://github.com/mojial)