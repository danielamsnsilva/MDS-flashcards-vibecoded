export default function Flashcard({ card, flipped, status, onFlip }) {
  const classes = ['card', 'enter'];
  if (flipped) classes.push('flipped');
  if (status) classes.push(`status-${status}`);

  return (
    <div className="scene">
      <div
        className={classes.join(' ')}
        tabIndex={0}
        role="button"
        aria-pressed={flipped}
        aria-label={flipped ? 'Answer side. Press to flip back' : 'Question side. Press to reveal the answer'}
        onClick={onFlip}
      >
        <div className="face front" aria-hidden={flipped}>
          <div className="tag">Question</div>
          <div className="content">{card.q}</div>
          <div className="hint">Tap to reveal the answer</div>
        </div>
        <div className="face back" aria-hidden={!flipped}>
          <div className="tag">Answer</div>
          <div className="content">{card.a}</div>
          <div className="hint">Tap to flip back</div>
        </div>
      </div>
    </div>
  );
}
