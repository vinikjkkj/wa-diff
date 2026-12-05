__d(
  "WAWebLabyrinthDebugOfflineThreadingIds",
  ["WAResultOrError", "WAWebLabyrinthOpaqueTypes"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 100,
      s = "9223372036854775807",
      u = /[\s,]+/,
      c = /^\d+$/,
      d = /^0+(?=\d)/;
    function m(t) {
      var n = t.split(u).filter(function (e) {
        return e.length > 0;
      });
      if (n.length === 0)
        return o("WAResultOrError").makeError({ kind: "empty" });
      var r = [];
      for (var a of n) {
        var i = p(a);
        if (i == null)
          return o("WAResultOrError").makeError({ kind: "invalid", value: a });
        r.push(i);
      }
      var l = Array.from(new Set(r));
      return l.length > e
        ? o("WAResultOrError").makeError({
            count: l.length,
            kind: "too-many",
            maxCount: e,
          })
        : o("WAResultOrError").makeResult({
            offlineThreadingIds: l.map(
              o("WAWebLabyrinthOpaqueTypes").makeOfflineThreadingId,
            ),
            repeatedCount: r.length - l.length,
          });
    }
    function p(e) {
      if (!c.test(e)) return null;
      var t = e.replace(d, "");
      return _(t) ? t : null;
    }
    function _(e) {
      return e.length !== s.length ? e.length < s.length : e <= s;
    }
    ((l.MAX_LABYRINTH_DEBUG_OFFLINE_THREADING_IDS = e),
      (l.parseLabyrinthDebugOfflineThreadingIds = m));
  },
  98,
);
