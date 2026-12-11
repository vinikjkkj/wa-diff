__d(
  "MAIBADeeplinkTokenHandoff",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Set(),
      l = new Set();
    function s(t) {
      for (var n of e) n(t);
    }
    function u(t) {
      return (
        e.add(t),
        function () {
          e.delete(t);
        }
      );
    }
    function c(e) {
      l.add(e);
    }
    function d(e) {
      return l.has(e);
    }
    ((i.notifyMAIBADeeplinkTokenHandedOff = s),
      (i.subscribeMAIBADeeplinkTokenHandedOff = u),
      (i.cancelMAIBADeeplinkToken = c),
      (i.isMAIBADeeplinkTokenCancelled = d));
  },
  66,
);
