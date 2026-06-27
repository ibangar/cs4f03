export const CARD_H = 27;
export const CARD_W = 166;
export const MATCH_GAP = 3;
export const CONN_W = 24;
export const COL_W = CARD_W + CONN_W; // 190
export const BASE_UNIT = CARD_H * 2 + MATCH_GAP + 7; // 64
export const TOTAL_H = 64 * BASE_UNIT; // 4096
export const TOTAL_W = 7 * COL_W + CARD_W; // 1496
export const ROUND_COUNT = 7;

export const ROUND_NAMES = [
  'Round 1',
  'Round 2',
  'Round 3',
  'Round 4',
  'Quarterfinals',
  'Semifinals',
  'Final',
];

// Number of matches in each round, round 0 = Round 1 ... round 6 = Final
export const MATCHES_PER_ROUND = Array.from(
  { length: ROUND_COUNT },
  (_, r) => 64 / 2 ** r
);

export const CONNECTOR_COLOR = '#1c4a28';
export const WIMBLEDON_GREEN = '#006633';
export const WIMBLEDON_PURPLE = '#54006B';
export const GRASS_BG = '#071a0d';
