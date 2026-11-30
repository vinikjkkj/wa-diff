__d(
  "adsReachFrequencyStateGetTargetFrequencyResetPeriodInHours",
  ["DateConsts"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e.targetFrequencyResetPeriod != null
        ? e.targetFrequencyResetPeriod * o("DateConsts").HOUR_PER_DAY
        : null;
    }
    l.default = e;
  },
  98,
);
