import { BASE_UNIT, CARD_H, COL_W, CARD_W, CONN_W, MATCH_GAP } from './constants';

export function matchTop(round, matchIdx) {
  const unitH = BASE_UNIT * 2 ** round;
  return matchIdx * unitH + (unitH - CARD_H * 2 - MATCH_GAP) / 2;
}

export function matchMid(round, matchIdx) {
  return matchTop(round, matchIdx) + CARD_H + MATCH_GAP / 2;
}

export function p1Top(round, matchIdx) {
  return matchTop(round, matchIdx);
}

export function p2Top(round, matchIdx) {
  return matchTop(round, matchIdx) + CARD_H + MATCH_GAP;
}

export function colLeft(round) {
  return round * COL_W;
}

// Connector lines are identical across draws (geometry only depends on
// round/match index, not on player data), so they're computed once.
export function buildConnectors(matchesPerRound) {
  const lines = [];
  for (let r = 0; r < matchesPerRound.length - 1; r++) {
    const matchCount = matchesPerRound[r];
    const xLeft = r * COL_W + CARD_W;
    const xMid = r * COL_W + CARD_W + CONN_W / 2;
    const xRight = (r + 1) * COL_W;
    for (let m = 0; m < matchCount; m++) {
      const y = matchMid(r, m);
      const yNext = matchMid(r + 1, Math.floor(m / 2));
      lines.push({ key: `${r}-${m}-h1`, x1: xLeft, y1: y, x2: xMid, y2: y });
      lines.push({ key: `${r}-${m}-v`, x1: xMid, y1: y, x2: xMid, y2: yNext });
      lines.push({ key: `${r}-${m}-h2`, x1: xMid, y1: yNext, x2: xRight, y2: yNext });
    }
  }
  return lines;
}
