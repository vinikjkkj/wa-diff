__d(
  "adsReachFrequencyStateGetResetPeriodInHours",
  ["DateConsts"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        (e.intervalFrequencyCapResetPeriod || 0) * o("DateConsts").HOUR_PER_DAY
      );
    }
    l.default = e;
  },
  98,
);
