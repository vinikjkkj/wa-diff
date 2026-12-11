__d(
  "WAWebPowerAdminHubAddMembersPaste",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    function e(e, t, n) {
      var r = new Set(e),
        o = new Set(t);
      return {
        tick: t.filter(function (e) {
          return !r.has(e) && !n.has(e);
        }),
        untick: e.filter(function (e) {
          return !o.has(e);
        }),
      };
    }
    function u(e, t) {
      var n = e.keys,
        r = e.unmatched,
        o = n.filter(function (e) {
          return t.has(e);
        }).length,
        a = n.length - o;
      return o === 0
        ? c(a, r)
        : r === 0
          ? s._(/*BTDS*/ "", [
              s._plural(a, "number"),
              s._plural(o, "member count"),
            ])
          : s._(/*BTDS*/ "", [
              s._plural(a, "number"),
              s._plural(o, "member count"),
              s._plural(r, "unmatched count"),
            ]);
    }
    function c(e, t) {
      return t === 0
        ? s._(/*BTDS*/ "", [s._plural(e, "number")])
        : s._(/*BTDS*/ "", [
            s._plural(e, "number"),
            s._plural(t, "unmatched count"),
          ]);
    }
    ((l.getPasteTicks = e), (l.getAddMembersPasteNote = u));
  },
  226,
);
