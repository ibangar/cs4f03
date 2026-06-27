import { ROUND_COUNT } from './constants';

// State shape: winners[round][matchIdx] = playerId, round 0..6
export function emptyWinners() {
  return Array.from({ length: ROUND_COUNT }, () => ({}));
}

// Builds the full bracket (all rounds, all matches with p1/p2/winner player
// objects) from the draw's R1 slots and the winners state. Nothing else is
// stored — this is derived fresh every render.
export function computeBracket(r1Slots, winners) {
  const playerById = new Map(r1Slots.map((p) => [p.id, p]));
  const rounds = [];

  const round0 = [];
  for (let i = 0; i < r1Slots.length / 2; i++) {
    const p1 = r1Slots[i * 2];
    const p2 = r1Slots[i * 2 + 1];
    const winnerId = winners[0][i];
    round0.push({ p1, p2, winner: winnerId ? playerById.get(winnerId) : null });
  }
  rounds.push(round0);

  for (let r = 1; r < ROUND_COUNT; r++) {
    const prev = rounds[r - 1];
    const round = [];
    for (let i = 0; i < prev.length / 2; i++) {
      const p1 = prev[i * 2].winner;
      const p2 = prev[i * 2 + 1].winner;
      const winnerId = winners[r][i];
      round.push({ p1, p2, winner: winnerId ? playerById.get(winnerId) : null });
    }
    rounds.push(round);
  }

  return rounds;
}

// Sets the winner for a match and cascade-clears every downstream pick that
// depended on it, since advancing a different player invalidates them.
export function pickWinner(winners, round, matchIdx, playerId) {
  const next = winners.map((roundWins) => ({ ...roundWins }));
  next[round][matchIdx] = playerId;

  let m = matchIdx;
  for (let r = round + 1; r < ROUND_COUNT; r++) {
    m = Math.floor(m / 2);
    delete next[r][m];
  }

  return next;
}
