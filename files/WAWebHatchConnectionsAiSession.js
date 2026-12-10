__d(
  "WAWebHatchConnectionsAiSession",
  [
    "WAWebPonyfillsCryptoRandomUUID",
    "WAWebThreadJourneyLogger",
    "WAWebUnifiedSession",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Map(),
      s = null;
    function u() {
      var e;
      return (e = o(
        "WAWebThreadJourneyLogger",
      ).ThreadJourneyLogger.getAiSessionId()) != null
        ? e
        : r("WAWebPonyfillsCryptoRandomUUID")();
    }
    function c() {
      var e;
      return (e = o(
        "WAWebThreadJourneyLogger",
      ).ThreadJourneyLogger.getAiSessionId()) != null
        ? e
        : r("WAWebPonyfillsCryptoRandomUUID")();
    }
    function d(t, n) {
      var a,
        i = o("WAWebThreadJourneyLogger").ThreadJourneyLogger.getAiSessionId();
      if (i != null) return i;
      if (n == null) return r("WAWebPonyfillsCryptoRandomUUID")();
      var l = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      l !== s && (e.clear(), (s = l));
      var u = t + "|" + n,
        c = (a = e.get(u)) != null ? a : r("WAWebPonyfillsCryptoRandomUUID")();
      return (e.set(u, c), c);
    }
    ((l.readHatchConnectionsTapAiSessionId = u),
      (l.readHatchConnectionsVisitAiSessionId = c),
      (l.readHatchConnectionsCardAiSessionId = d));
  },
  98,
);
