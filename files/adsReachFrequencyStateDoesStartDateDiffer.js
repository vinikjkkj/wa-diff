__d(
  "adsReachFrequencyStateDoesStartDateDiffer",
  ["nullthrows"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (!e.startDate || !e.lastStartDate) return !1;
      var t = r("nullthrows")(e.startDate),
        n = r("nullthrows")(e.lastStartDate),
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
