import './PlayerCard.css';

export default function PlayerCard({ player, isWinner, isLoser, clickable, onClick }) {
  if (!player) {
    return <div className="player-card player-card--empty">TBD</div>;
  }

  const classNames = ['player-card'];
  if (isWinner) {
    classNames.push('player-card--winner');
  } else if (player.w) {
    classNames.push('player-card--wildcard');
  } else if (player.seed > 0) {
    classNames.push('player-card--seeded');
  } else {
    classNames.push('player-card--unseeded');
  }
  if (isLoser) classNames.push('player-card--loser');
  if (clickable) classNames.push('player-card--clickable');

  const tag = player.q ? ' (Q)' : player.w ? ' (WC)' : '';

  return (
    <div
      className={classNames.join(' ')}
      onClick={clickable ? onClick : undefined}
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
      onKeyDown={
        clickable
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      <span className="player-card__flag">{player.flag}</span>
      <span className="player-card__info">
        <span className={`player-card__name${player.seed > 0 ? ' player-card__name--bold' : ''}`}>
          {player.seed > 0 && <span className="player-card__seed">[{player.seed}]</span>}
          {player.name}
          {isWinner && <span className="player-card__check"> ✓</span>}
        </span>
        <span className="player-card__country">
          {player.country}
          {tag}
        </span>
      </span>
    </div>
  );
}
