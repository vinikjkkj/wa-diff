__d(
  "WAWebVoipCaptureClock",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 1e3;
    function l(e) {
      return e.timeOrigin + e.now();
    }
    function s(e, t) {
      var n = e - t;
      return Number.isFinite(n) ? n : null;
    }
    function u(t, n) {
      return Math.round((t - n) * e);
    }
    ((i.getPerformanceEpochMs = l),
      (i.computeCaptureAgeMs = s),
      (i.toLocalCaptureTimestampUs = u));
  },
  66,
);
