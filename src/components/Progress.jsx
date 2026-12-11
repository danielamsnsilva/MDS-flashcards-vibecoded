export default function Progress({ order, pos, results, finished, onJump }) {
  const total = order.length;
  const statuses = Object.values(results);
  const known = statuses.filter((s) => s === 'known').length;
  const review = statuses.filter((s) => s === 'review').length;

  return (
    <section className="progress" aria-label="Progress">
      <div className="progress-top">
        <span>{finished ? 'Finished' : `Card ${pos + 1} of ${total}`}</span>
        <span className="chips">
          <span className="chip k"><i />{known} known</span>
          <span className="chip r"><i />{review} review</span>
        </span>
      </div>
      <div
        className="bar"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={known + review}
      >
        <div className="k" style={{ width: `${(known / total) * 100}%` }} />
        <div className="r" style={{ width: `${(review / total) * 100}%` }} />
      </div>
      <div className="dots">
        {order.map((id, i) => (
          <button
            key={id}
            className={['dot', results[id], !finished && i === pos && 'current'].filter(Boolean).join(' ')}
            aria-label={`Go to card ${i + 1}`}
            disabled={finished}
            onClick={() => onJump(i)}
          />
        ))}
      </div>
    </section>
  );
}
