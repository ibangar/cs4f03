import { MATCHES_PER_ROUND, ROUND_NAMES, COL_W, CARD_W, TOTAL_W, TOTAL_H } from '../bracket/constants';
import { buildConnectors, p1Top, p2Top, colLeft } from '../bracket/layout';
import PlayerCard from './PlayerCard';

const CONNECTORS = buildConnectors(MATCHES_PER_ROUND);
const QUARTER_LABELS = ['Q1', 'Q2', 'Q3', 'Q4'];
const QUARTER_BAND_H = TOTAL_H / 4;

export default function Bracket({ rounds, onPick }) {
  return (
    <div className="bracket-scroll">
      <div className="round-header">
        <div className="round-header__spacer" />
        {ROUND_NAMES.map((name, r) => (
          <div
            key={name}
            className="round-header__cell"
            style={{ width: r === ROUND_NAMES.length - 1 ? CARD_W : COL_W }}
          >
            {name}
          </div>
        ))}
      </div>

      <div className="bracket-body">
        <div className="quarter-gutter" style={{ height: TOTAL_H }}>
          {QUARTER_LABELS.map((label, i) => (
            <div
              key={label}
              className="quarter-gutter__label"
              style={{ top: i * QUARTER_BAND_H, height: QUARTER_BAND_H }}
            >
              {label}
            </div>
          ))}
        </div>

        <div className="bracket-columns" style={{ width: TOTAL_W, height: TOTAL_H }}>
          <svg className="connectors" width={TOTAL_W} height={TOTAL_H}>
            {CONNECTORS.map((l) => (
              <line key={l.key} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} />
            ))}
          </svg>

          {rounds.map((round, r) =>
            round.map((match, m) => (
              <MatchCell key={`${r}-${m}`} round={r} matchIdx={m} match={match} onPick={onPick} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function MatchCell({ round, matchIdx, match, onPick }) {
  const { p1, p2, winner } = match;
  const clickable = round === 0 ? true : Boolean(p1 && p2);
  const left = colLeft(round);

  return (
    <>
      <div
        className="player-card-slot"
        data-round={round}
        data-match={matchIdx}
        data-side="p1"
        style={{ left, top: p1Top(round, matchIdx) }}
      >
        <PlayerCard
          player={p1}
          isWinner={Boolean(winner && p1 && winner.id === p1.id)}
          isLoser={Boolean(winner && p1 && winner.id !== p1.id)}
          clickable={clickable && Boolean(p1)}
          onClick={() => p1 && onPick(round, matchIdx, p1.id)}
        />
      </div>
      <div
        className="player-card-slot"
        data-round={round}
        data-match={matchIdx}
        data-side="p2"
        style={{ left, top: p2Top(round, matchIdx) }}
      >
        <PlayerCard
          player={p2}
          isWinner={Boolean(winner && p2 && winner.id === p2.id)}
          isLoser={Boolean(winner && p2 && winner.id !== p2.id)}
          clickable={clickable && Boolean(p2)}
          onClick={() => p2 && onPick(round, matchIdx, p2.id)}
        />
      </div>
    </>
  );
}
