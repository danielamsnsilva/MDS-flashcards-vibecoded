// A card with the question on the front and the answer on the back.
(function () {
  const h = React.createElement;

  function Flashcard({ card, flipped, status, onFlip }) {
    const classes = ['card', 'enter'];
    if (flipped) classes.push('flipped');
    if (status) classes.push('status-' + status);

    return h('div', { className: 'scene' },
      h('div', {
        className: classes.join(' '),
        tabIndex: 0,
        role: 'button',
        'aria-pressed': flipped,
        'aria-label': flipped ? 'Answer side. Press to flip back' : 'Question side. Press to reveal the answer',
        onClick: onFlip,
      },
        h('div', { className: 'face front', 'aria-hidden': flipped },
          h('div', { className: 'tag' }, 'Question'),
          h('div', { className: 'content' }, card.q),
          h('div', { className: 'hint' }, 'Tap to reveal the answer'),
        ),
        h('div', { className: 'face back', 'aria-hidden': !flipped },
          h('div', { className: 'tag' }, 'Answer'),
          h('div', { className: 'content' }, card.a),
          h('div', { className: 'hint' }, 'Tap to flip back'),
        ),
      ),
    );
  }

  window.Flashcards.Flashcard = Flashcard;
})();
