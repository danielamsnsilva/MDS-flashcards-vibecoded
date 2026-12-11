import { useEffect, useState } from 'react';

const CIRCUMFERENCE = 2 * Math.PI * 64;

function headline(pct) {
  if (pct === 100) return 'Perfect! 🎉';
  if (pct >= 70) return 'Great work! 💪';
  if (pct >= 40) return 'Good progress! 📈';
  return 'Keep going! 🌱';
}

export default function Summary({ known, review, onStudyReview, onRestart }) {
  const total = known.length + review.length;
  const pct = Math.round((known.length / total) * 100);

  // Start the ring empty, then fill it on the next frame so it animates.
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(pct));
    return () => cancelAnimationFrame(id);
  }, [pct]);

  return (
    <section className="summary">
      <h2>{headline(pct)}</h2>
      <div className="ring">
        <svg width="150" height="150" viewBox="0 0 150 150">
          <defs>
            <linearGradient id="ringGradient">
              <stop offset="0" stopColor="#10b981" />
              <stop offset="1" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
          <circle cx="75" cy="75" r="64" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="14" />
          <circle
            cx="75" cy="75" r="64" fill="none" stroke="url(#ringGradient)" strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE * (1 - shown / 100)}
            style={{ transition: 'stroke-dashoffset 1s ease' }}
          />
        </svg>
        <div className="pct"><div>{pct}%<small>mastered</small></div></div>
      </div>

      <div className="stats">
        <div className="stat k"><b>{known.length}</b><span>Known</span></div>
        <div className="stat r"><b>{review.length}</b><span>To review</span></div>
      </div>

      {review.length > 0 && (
        <div>
          <p className="review-label">Cards to review:</p>
          <ul className="review-list">
            {review.map((card) => <li key={card.q}>{card.q}</li>)}
          </ul>
        </div>
      )}

      <div className="buttons">
        {review.length > 0 && (
          <button className="btn primary" onClick={onStudyReview}>
            Study the {review.length} review card{review.length === 1 ? '' : 's'}
          </button>
        )}
        <button className="btn ghost" onClick={onRestart}>⟲ Restart full deck</button>
      </div>
    </section>
  );
}
