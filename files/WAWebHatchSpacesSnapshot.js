__d(
  "WAWebHatchSpacesSnapshot",
  ["WAWebHatchSpacesLedger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      if (t.tsMs !== 0 && t.tsMs <= e.snapshotTsMs) return e;
      var n = s(e.pendingSnapshot, t);
      if (n == null) return e;
      var r = new Map(n.chunks);
      r.set(t.chunkNumber, t);
      var o = babelHelpers.extends({}, n, { chunks: r });
      return o.chunks.size < o.chunkCount
        ? babelHelpers.extends({}, e, { pendingSnapshot: o })
        : m(e, o);
    }
    function s(e, t) {
      return e == null
        ? u(t)
        : c(e, t)
          ? t.tsMs === 0 && e.chunks.has(t.chunkNumber)
            ? u(t)
            : e
          : d(e, t)
            ? null
            : u(t);
    }
    function u(e) {
      return { chunkCount: e.chunkCount, tsMs: e.tsMs, chunks: new Map() };
    }
    function c(e, t) {
      return e.chunkCount === t.chunkCount && e.tsMs === t.tsMs;
    }
    function d(e, t) {
      return e.tsMs !== 0 && t.tsMs !== 0 && t.tsMs <= e.tsMs;
    }
    function m(e, t) {
      var n = p(e.rowTsMs, t.tsMs),
        r = p(e.serverActionsTsMs, t.tsMs),
        a = p(e.removalTsMs, t.tsMs),
        i = p(e.iconTsMs, t.tsMs),
        l = new Set([].concat(Array.from(r.keys()), Array.from(a.keys()))),
        s = new Map(),
        u = new Map(),
        c = new Map();
      for (var d of t.chunks.values()) {
        for (var m of d.spaces)
          (s.set(m.itemKey, m), u.set(m.itemKey, m.hasServerActions));
        for (var f of d.icons) {
          var g = f[0],
            h = f[1];
          c.set(g, h);
        }
      }
      for (var y of n.keys()) {
        var C = o("WAWebHatchSpacesLedger").itemKeyOf(y);
        _(s, C, e.spaces);
        var b = s.get(C);
        b != null &&
          !l.has(C) &&
          s.set(C, babelHelpers.extends({}, b, { hasServerActions: u.get(C) }));
      }
      for (var v of i.keys()) _(c, v, e.icons);
      return {
        spaces: s,
        icons: o("WAWebHatchSpacesLedger").referencedBy(c, s, null),
        rowTsMs: n,
        serverActionsTsMs: r,
        removalTsMs: a,
        iconTsMs: o("WAWebHatchSpacesLedger").referencedBy(i, s, null),
        pendingSnapshot: null,
        snapshotTsMs: t.tsMs !== 0 ? t.tsMs : e.snapshotTsMs,
        snapshotsApplied: e.snapshotsApplied + 1,
      };
    }
    function p(e, t) {
      var n = new Map();
      if (t === 0) return n;
      for (var r of e) {
        var o = r[0],
          a = r[1];
        a > t && n.set(o, a);
      }
      return n;
    }
    function _(e, t, n) {
      var r = n.get(t);
      r == null ? e.delete(t) : e.set(t, r);
    }
    l.reduceHatchSpacesSnapshotChunk = e;
  },
  98,
);
