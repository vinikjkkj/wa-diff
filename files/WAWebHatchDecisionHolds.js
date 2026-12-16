__d(
  "WAWebHatchDecisionHolds",
  ["Promise"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e,
      l = new Map();
    function s(e, t) {
      var n,
        r = (n = l.get(e)) != null ? n : new Set();
      (l.set(e, r), r.add(t));
      var o = function () {
        (r.delete(t), r.size === 0 && l.get(e) === r && l.delete(e));
      };
      t.then(o, o);
    }
    function u(e) {
      return l.has(e) ? c(e) : null;
    }
    function c(t) {
      var r = l.get(t);
      return r == null
        ? (e || (e = n("Promise"))).resolve()
        : (e || (e = n("Promise"))).allSettled(Array.from(r)).then(function () {
            return c(t);
          });
    }
    ((i.holdHatchDecision = s), (i.hatchDecisionHoldsSettled = u));
  },
  66,
);
