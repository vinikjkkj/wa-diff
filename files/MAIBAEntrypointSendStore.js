__d(
  "MAIBAEntrypointSendStore",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Map(),
      l = new Map();
    function s(t, n, r) {
      r != null &&
        e.set(t, { entrypoint: n != null ? n : void 0, entrypointContext: r });
    }
    function u(t) {
      var n;
      return (n = t != null ? e.get(t) : null) != null ? n : {};
    }
    function c(e, t, n) {
      (t == null && (n == null || n.length === 0)) ||
        l.set(e, {
          displayMessage: t != null ? t : void 0,
          selectedAssets: n != null ? n : [],
        });
    }
    function d(e) {
      var t;
      return (t = e != null ? l.get(e) : null) != null ? t : {};
    }
    ((i.recordMAIBAEntrypointSend = s),
      (i.getMAIBAEntrypointSendForRetry = u),
      (i.recordMAIBASentMessageForRetry = c),
      (i.getMAIBASentMessageForRetry = d));
  },
  66,
);
