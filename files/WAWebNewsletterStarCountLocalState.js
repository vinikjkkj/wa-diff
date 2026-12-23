__d(
  "WAWebNewsletterStarCountLocalState",
  ["invariant", "WAWeb-dexie"],
  function (t, n, r, o, a, i, l, s) {
    var e = new Map();
    function u(t) {
      m(function () {
        var n = function () {
          var t = e.get(r);
          t != null &&
            (t.changes.forEach(function (e, n) {
              e === "failed" && t.changes.delete(n);
            }),
            (t.awaitsServerCount = !1),
            c(r, t),
            (t.awaitsServerCount = t.changes.size !== 0));
        };
        for (var r of t) n();
      });
    }
    function c(t, n) {
      for (var r of n.changes) {
        var o = r[0],
          a = r[1];
        if (a !== "settled") return;
        ((n.base = d(n.base, o.delta)), n.changes.delete(o));
      }
      !n.awaitsServerCount && n.base.hasOwnStar === n.isStarred && e.delete(t);
    }
    function d(e, t) {
      var n = e.count,
        r = e.hasOwnStar,
        o = r ? Math.max(0, n - 1) : n;
      return t === 1
        ? { count: o + 1, hasOwnStar: !0 }
        : { count: o, hasOwnStar: !1 };
    }
    function m(e) {
      var t,
        n =
          (t = r("WAWeb-dexie").currentTransaction) == null
            ? void 0
            : t.idbtrans;
      (n != null || s(0, 201996),
        n.addEventListener("complete", e, { capture: !0, once: !0 }));
    }
    ((l.trackedStarsCounts = e),
      (l.replaceLocalStarsCountChanges = u),
      (l.foldSettledChanges = c),
      (l.changeStarsCount = d),
      (l.onStarsCountCommit = m));
  },
  98,
);
