__d(
  "WAWebVoipQplTimestamp",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e() {
      return self.performance.timeOrigin + self.performance.now();
    }
    function l(t) {
      return e() - t;
    }
    function s(t) {
      return e() - Math.max(0, t);
    }
    ((i.getQplTimestamp = e),
      (i.getQplAgeMs = l),
      (i.getQplTimestampForAge = s));
  },
  66,
);
