import menRaw from './menDraw';
import womenRaw from './womenDraw';

function buildDraw(raw, prefix) {
  return raw.map((p, i) => ({
    id: `${prefix}${i}`,
    seed: p.seed || 0,
    name: p.name,
    country: p.country,
    flag: p.flag,
    q: !!p.q,
    w: !!p.w,
  }));
}

export const DRAWS = {
  men: { label: "Men's", slots: buildDraw(menRaw, 'M') },
  women: { label: "Women's", slots: buildDraw(womenRaw, 'W') },
};
