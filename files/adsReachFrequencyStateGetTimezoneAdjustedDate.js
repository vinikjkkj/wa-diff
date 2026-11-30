__d(
  "adsReachFrequencyStateGetTimezoneAdjustedDate",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t) {
      if (!e) return null;
      var n = e.getEquivalentInTimezone(t);
      return n.toDate();
    }
    i.default = e;
  },
  66,
);
