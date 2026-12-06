__d(
  "WAWebVoipWebCodecsDecoderFallbackWorkerEvent",
  ["WAWebVoipQplTimestamp"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e.type === "requested"
        ? {
            type: "requested",
            error: e.error,
            failureAgeMs: o("WAWebVoipQplTimestamp").getQplAgeMs(e.failedAt),
          }
        : e;
    }
    function s(e, t) {
      return e.type === "requested"
        ? {
            type: "requested",
            error: e.error,
            failedAt: o("WAWebVoipQplTimestamp").getQplTimestampForAge(
              e.failureAgeMs + t,
            ),
          }
        : e;
    }
    ((l.toDecoderFallbackWorkerEvent = e),
      (l.fromDecoderFallbackWorkerEvent = s));
  },
  98,
);
