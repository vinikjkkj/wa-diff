__d(
  "adsReachFrequencyStateDoesStopDateDiffer",
  ["nullthrows"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (!e.endDate || !e.lastEndDate) return !1;
      var t = r("nullthrows")(e.endDate),
        n = r("nullthrows")(e.lastEndDate),
        o = Math.abs(
          t.getEquivalentInTimezone(0).getUnixTimestamp() -
            n.getEquivalentInTimezone(0).getUnixTimestamp(),
        );
      return o > 60;
    }
    l.default = e;
  },
  98,
);
