__d(
  "WAWebVoipWebCodecsEncoderFallbackPolicy",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 500,
      l = 3;
    function s() {
      return {
        realtimeRetried: !1,
        softwareRetried: !1,
        reclaimsWithoutOutput: 0,
      };
    }
    function u(e) {
      return e === "NotSupportedError" || e === "TypeError"
        ? "unsupported"
        : e === "QuotaExceededError"
          ? "reclaim"
          : "other";
    }
    function c(e) {
      var t = e.failedBeforeOutput,
        n = e.failure,
        r = e.realtimeLatency,
        o = e.retries,
        a = r && !o.realtimeRetried;
      return n === "reclaim"
        ? o.reclaimsWithoutOutput < l
          ? "recreate_uncounted"
          : "fallback"
        : n === "unsupported"
          ? a
            ? "retry_without_realtime"
            : "fallback"
          : n === "other"
            ? d(o, a && t)
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    n,
                );
              })();
    }
    function d(e, t) {
      return e.softwareRetried
        ? "fallback"
        : t
          ? "retry_with_software_without_realtime"
          : "retry_with_software";
    }
    ((i.SOFTWARE_RETRY_DELAY_MS = e),
      (i.MAX_RECLAIMS_WITHOUT_OUTPUT = l),
      (i.createEncoderFallbackRetries = s),
      (i.classifyEncoderFailure = u),
      (i.decideEncoderFailureAction = c));
  },
  66,
);
