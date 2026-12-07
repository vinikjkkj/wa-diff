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
        hardwareRejected: !1,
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
        r = e.preferredHardware,
        o = e.realtimeLatency,
        a = e.retries,
        i = o && !a.realtimeRetried;
      return n === "reclaim"
        ? a.reclaimsWithoutOutput < l
          ? "recreate_uncounted"
          : "fallback"
        : n === "unsupported"
          ? p(a, i, r)
          : n === "other"
            ? _(a, i && t)
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    n,
                );
              })();
    }
    function d(e) {
      return e === "retry_with_software_at_once";
    }
    function m(e) {
      return d(e) || e === "retry_with_hardware_without_realtime";
    }
    function p(e, t, n) {
      return n && !e.softwareRetried && !e.hardwareRejected
        ? "retry_with_software_at_once"
        : t
          ? e.hardwareRejected
            ? "retry_with_hardware_without_realtime"
            : "retry_without_realtime"
          : "fallback";
    }
    function _(e, t) {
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
      (i.decideEncoderFailureAction = c),
      (i.isHandledRejection = d),
      (i.isRetriedRejection = m));
  },
  66,
);
