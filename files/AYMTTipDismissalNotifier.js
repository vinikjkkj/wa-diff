__d(
  "AYMTTipDismissalNotifier",
  ["setTimeout"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set(),
      s = new Set();
    function u(t) {
      return (
        e.add(t),
        function () {
          e.delete(t);
        }
      );
    }
    function c(t) {
      if (!(t == null || t === ""))
        for (var n of Array.from(e))
          try {
            n(t);
          } catch (e) {}
    }
    function d(e) {
      e == null ||
        e === "" ||
        s.has(e) ||
        (s.add(e),
        r("setTimeout")(function () {
          (s.delete(e), c(e));
        }, 0));
    }
    ((l.subscribeToTipDismissals = u),
      (l.notifyTipDismissal = c),
      (l.notifyTipDismissalAfterDispatch = d));
  },
  98,
);
