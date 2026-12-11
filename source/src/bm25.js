const STOP = new Set('a an and are as at be by did do does for from has have he his how in is it of on or that the to was what where which who with'.split(' '));
const tokens = (t) => (t.toLowerCase().match(/[a-z0-9]+/g) || [])
  .map((w) => (w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w)).filter((w) => !STOP.has(w));

export function search(docs, query, top = 2, k1 = 1.5, b = 0.75) {
  const tf = docs.map((d) => tokens(d).reduce((m, w) => m.set(w, (m.get(w) || 0) + 1), new Map()));
  const len = tf.map((m) => [...m.values()].reduce((a, c) => a + c, 0));
  const avg = len.reduce((a, c) => a + c, 0) / docs.length;
  const terms = [...new Set(tokens(query))];
  return docs.map((text, i) => ({
    text,
    score: terms.reduce((sum, t) => {
      const f = tf[i].get(t);
      if (!f) return sum;
      const df = tf.filter((m) => m.has(t)).length;
      const idf = Math.log(1 + (docs.length - df + 0.5) / (df + 0.5));
      return sum + (idf * f * (k1 + 1)) / (f + k1 * (1 - b + (b * len[i]) / avg));
    }, 0),
  })).filter((r) => r.score > 0).sort((a, c) => c.score - a.score).slice(0, top);
}
