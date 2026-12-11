import { useCallback, useEffect, useState } from 'react';
import { CARDS } from './cards.js';
import Flashcard from './components/Flashcard.jsx';
import Progress from './components/Progress.jsx';
import Summary from './components/Summary.jsx';

const ALL_IDS = CARDS.map((_, i) => i);

function shuffled(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function newSession(ids) {
  // `visit` changes on every move so the card remounts: it shows the question side
  // straight away (no flip animation revealing the next answer) and replays its entrance.
  return { order: ids, pos: 0, results: {}, flipped: false, finished: false, visit: 0 };
}

export default function App() {
  const [s, setS] = useState(() => newSession(ALL_IDS));
  const [shake, setShake] = useState(false);

  const total = s.order.length;
  const currentId = s.order[s.pos];

  const goTo = useCallback((pos) => {
    setS((prev) => (pos < 0 || pos >= prev.order.length || prev.finished
      ? prev
      : { ...prev, pos, flipped: false, visit: prev.visit + 1 }));
  }, []);

  const flip = useCallback(() => setS((prev) => ({ ...prev, flipped: !prev.flipped })), []);

  const mark = useCallback((status) => {
    setS((prev) => {
      if (prev.finished) return prev;
      const results = { ...prev.results, [prev.order[prev.pos]]: status };
      const n = prev.order.length;
      if (Object.keys(results).length === n) return { ...prev, results, finished: true };
      // Next unmarked card, wrapping around, so skipped cards aren't lost.
      let pos = prev.pos;
      for (let step = 1; step <= n; step++) {
        const p = (prev.pos + step) % n;
        if (!results[prev.order[p]]) { pos = p; break; }
      }
      return { ...prev, results, pos, flipped: false, visit: prev.visit + 1 };
    });
  }, []);

  const shuffleRemaining = () => {
    setS((prev) => {
      const marked = prev.order.filter((id) => prev.results[id] !== undefined);
      const unmarked = prev.order.filter((id) => prev.results[id] === undefined);
      return {
        ...prev,
        order: [...marked, ...shuffled(unmarked)],
        pos: marked.length,
        flipped: false,
        visit: prev.visit + 1,
      };
    });
    setShake(true);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (s.finished || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === ' ' || k === 'enter') {
        if (e.target.closest?.('button')) return; // let focused buttons handle their own keys
        e.preventDefault();
        flip();
      }
      else if (k === 'arrowleft') goTo(s.pos - 1);
      else if (k === 'arrowright') goTo(s.pos + 1);
      else if (k === 'k') mark('known');
      else if (k === 'r') mark('review');
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [s.finished, s.pos, flip, goTo, mark]);

  const knownCards = s.order.filter((id) => s.results[id] === 'known').map((id) => CARDS[id]);
  const reviewIds = s.order.filter((id) => s.results[id] === 'review');

  return (
    <main className="app">
      <header>
        <h1>⚡ <span>Vibecoding</span> Flashcards</h1>
        <button
          className={`icon-btn${shake ? ' shake' : ''}`}
          title="Shuffle remaining cards"
          disabled={s.finished}
          onClick={shuffleRemaining}
          onAnimationEnd={() => setShake(false)}
        >
          🔀 Shuffle
        </button>
      </header>

      <Progress order={s.order} pos={s.pos} results={s.results} finished={s.finished} onJump={goTo} />

      {s.finished ? (
        <Summary
          known={knownCards}
          review={reviewIds.map((id) => CARDS[id])}
          onStudyReview={() => setS(newSession(reviewIds))}
          onRestart={() => setS(newSession(ALL_IDS))}
        />
      ) : (
        <section className="study">
          <Flashcard
            key={s.visit}
            card={CARDS[currentId]}
            flipped={s.flipped}
            status={s.results[currentId]}
            onFlip={flip}
          />
          <div className="actions">
            <button className="btn review" onClick={() => mark('review')}>↻ To review</button>
            <button className="btn known" onClick={() => mark('known')}>✓ Known</button>
          </div>
          <div className="nav">
            <button className="icon-btn" disabled={s.pos === 0} onClick={() => goTo(s.pos - 1)}>← Back</button>
            <span className="kbd">Space flip · ← → move · K known · R review</span>
            <button className="icon-btn" disabled={s.pos === total - 1} onClick={() => goTo(s.pos + 1)}>Skip →</button>
          </div>
        </section>
      )}
    </main>
  );
}
