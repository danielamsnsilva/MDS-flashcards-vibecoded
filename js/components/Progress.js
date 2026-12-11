// Card counter, known/review counts, progress bar and one dot per card.
(function () {
  const h = React.createElement;

  function Progress({ order, pos, results, finished, onJump }) {
    const total = order.length;
    const statuses = Object.values(results);
    const known = statuses.filter((s) => s === 'known').length;
    const review = statuses.filter((s) => s === 'review').length;

    return h('section', { className: 'progress', 'aria-label': 'Progress' },
      h('div', { className: 'progress-top' },
        h('span', null, finished ? 'Finished' : 'Card ' + (pos + 1) + ' of ' + total),
        h('span', { className: 'chips' },
          h('span', { className: 'chip k' }, h('i'), known + ' known'),
          h('span', { className: 'chip r' }, h('i'), review + ' review'),
        ),
      ),
      h('div', {
        className: 'bar',
        role: 'progressbar',
        'aria-valuemin': 0,
        'aria-valuemax': total,
        'aria-valuenow': known + review,
      },
        h('div', { className: 'k', style: { width: (known / total) * 100 + '%' } }),
        h('div', { className: 'r', style: { width: (review / total) * 100 + '%' } }),
      ),
      h('div', { className: 'dots' },
        order.map((id, i) => h('button', {
          key: id,
          className: ['dot', results[id], !finished && i === pos && 'current'].filter(Boolean).join(' '),
          'aria-label': 'Go to card ' + (i + 1),
          disabled: finished,
          onClick: () => onJump(i),
        })),
      ),
    );
  }

  window.Flashcards.Progress = Progress;
})();
