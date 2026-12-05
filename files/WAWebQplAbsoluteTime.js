__d(
  "WAWebQplAbsoluteTime",
  ["WATimeUtils"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return self.performance.timeOrigin + self.performance.now();
    }
    function s(t) {
      var n = t.unixTimeMs;
      return e() - (o("WATimeUtils").unixTimeMs() - n);
    }
    ((l.getQplAbsoluteTimestamp = e), (l.getQplTimestampFromUnixMs = s));
  },
  98,
);
