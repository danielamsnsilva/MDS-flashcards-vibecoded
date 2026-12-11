// End-of-session screen: score ring, counts, cards to review, restart buttons.
(function () {
  const h = React.createElement;
  const { useEffect, useState } = React;

  const CIRCUMFERENCE = 2 * Math.PI * 64;

  function headline(pct) {
    if (pct === 100) return 'Perfect! 🎉';
    if (pct >= 70) return 'Great work! 💪';
    if (pct >= 40) return 'Good progress! 📈';
    return 'Keep going! 🌱';
  }

  function Summary({ known, review, onStudyReview, onRestart }) {
    const total = known.length + review.length;
    const pct = Math.round((known.length / total) * 100);

    // Start the ring empty, then fill it on the next frame so it animates.
    const [shown, setShown] = useState(0);
    useEffect(() => {
      const id = requestAnimationFrame(() => setShown(pct));
      return () => cancelAnimationFrame(id);
    }, [pct]);

    const plural = review.length === 1 ? '' : 's';

    return h('section', { className: 'summary' },
      h('h2', null, headline(pct)),
      h('div', { className: 'ring' },
        h('svg', { width: 150, height: 150, viewBox: '0 0 150 150' },
          h('defs', null,
            h('linearGradient', { id: 'ringGradient' },
              h('stop', { offset: 0, stopColor: '#10b981' }),
              h('stop', { offset: 1, stopColor: '#8b5cf6' }),
            ),
          ),
          h('circle', { cx: 75, cy: 75, r: 64, fill: 'none', stroke: 'rgba(255,255,255,.1)', strokeWidth: 14 }),
          h('circle', {
            cx: 75, cy: 75, r: 64, fill: 'none', stroke: 'url(#ringGradient)', strokeWidth: 14,
            strokeLinecap: 'round',
            strokeDasharray: CIRCUMFERENCE,
            strokeDashoffset: CIRCUMFERENCE * (1 - shown / 100),
            style: { transition: 'stroke-dashoffset 1s ease' },
          }),
        ),
        h('div', { className: 'pct' }, h('div', null, pct + '%', h('small', null, 'mastered'))),
      ),

      h('div', { className: 'stats' },
        h('div', { className: 'stat k' }, h('b', null, known.length), h('span', null, 'Known')),
        h('div', { className: 'stat r' }, h('b', null, review.length), h('span', null, 'To review')),
      ),

      review.length > 0 && h('div', null,
        h('p', { className: 'review-label' }, 'Cards to review:'),
        h('ul', { className: 'review-list' }, review.map((card) => h('li', { key: card.q }, card.q))),
      ),

      h('div', { className: 'buttons' },
        review.length > 0 && h('button', { className: 'btn primary', onClick: onStudyReview },
          'Study the ' + review.length + ' review card' + plural),
        h('button', { className: 'btn ghost', onClick: onRestart }, '⟲ Restart full deck'),
      ),
    );
  }

  window.Flashcards.Summary = Summary;
})();
