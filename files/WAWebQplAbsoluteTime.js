__d(
  "WAWebQplAbsoluteTime",
  ["WATimeUtils", "WAWebQplFlowWrapper"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return o("WAWebQplFlowWrapper").QPL.currentTimestamp();
    }
    function s(t) {
      var n = t.unixTimeMs;
      return e() - (o("WATimeUtils").unixTimeMs() - n);
    }
    ((l.getQplAbsoluteTimestamp = e), (l.getQplTimestampFromUnixMs = s));
  },
  98,
);
