__d(
  "WAWebHatchConnectionsAiSession",
  ["WAWebPonyfillsCryptoRandomUUID", "WAWebThreadJourneyLogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e;
      return (e = o(
        "WAWebThreadJourneyLogger",
      ).ThreadJourneyLogger.getAiSessionId()) != null
        ? e
        : r("WAWebPonyfillsCryptoRandomUUID")();
    }
    l.readHatchConnectionsTapAiSessionId = e;
  },
  98,
);
