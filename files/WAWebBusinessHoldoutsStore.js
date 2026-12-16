__d(
  "WAWebBusinessHoldoutsStore",
  ["WATimeUtils"],
  function (t, n, r, o, a, i, l) {
    var e = new Map();
    function s(t, n) {
      var r,
        a = (r = e.get(t)) == null ? void 0 : r.arms,
        i = a == null ? void 0 : a.get(n);
      if (i == null) return null;
      var l = Date.now() - i.storedAtMs;
      return l < 0 || l >= o("WATimeUtils").DAY_MILLISECONDS
        ? (a == null || a.delete(n), null)
        : i.arm;
    }
    function u(t, n, r) {
      for (var o of n) {
        var a,
          i,
          l,
          s = o.arm,
          u = o.name,
          c = o.version,
          d = e.get(u),
          p = (a = d == null ? void 0 : d.requestSeq) != null ? a : 0;
        if (!((d == null ? void 0 : d.version) !== c && r < p)) {
          var _ = {
            arms: d != null && d.version === c ? d.arms : new Map(),
            requestSeq: Math.max(r, p),
            version: c,
          };
          if (
            (e.set(u, _),
            !(
              ((i = (l = _.arms.get(t)) == null ? void 0 : l.requestSeq) != null
                ? i
                : 0) > r
            ))
          ) {
            var f = m(s);
            f == null
              ? _.arms.delete(t)
              : _.arms.set(t, {
                  arm: f,
                  requestSeq: r,
                  storedAtMs: Date.now(),
                });
          }
        }
      }
    }
    function c() {
      e.clear();
    }
    function d() {
      c();
    }
    function m(e) {
      return (function (e) {
        if (e === "CONTROL" || e === "TEST" || e === "EXCLUDED") {
          var t = e;
          return t;
        }
        return null;
      })(e);
    }
    ((l.getStoredBusinessHoldoutArm = s),
      (l.storeBusinessHoldoutAssignments = u),
      (l.clearStoredBusinessHoldoutArms = c),
      (l.clearStoredBusinessHoldoutArmsForTesting = d));
  },
  98,
);
