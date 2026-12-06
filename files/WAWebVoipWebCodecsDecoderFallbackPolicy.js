__d(
  "WAWebVoipWebCodecsDecoderFallbackPolicy",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 3,
      l = 3e4;
    function s(t, n) {
      var r = n.msSinceRetry,
        o = n.reclaims;
      return t === "QuotaExceededError"
        ? o < e
          ? "recreate_uncounted"
          : "fallback"
        : t === "NotSupportedError" || r < l
          ? "fallback"
          : "retry";
    }
    ((i.MAX_RECLAIMS_WITHOUT_OUTPUT = e),
      (i.RETRY_WINDOW_MS = l),
      (i.decideDecoderFailureAction = s));
  },
  66,
);
