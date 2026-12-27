__d(
  "AdLimitsSharedLoggingUtils",
  ["AdLimitsAdLimitStatusEnum"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      switch (e) {
        case r("AdLimitsAdLimitStatusEnum").BELOW:
          return "below";
        case r("AdLimitsAdLimitStatusEnum").APPROACHING:
          return "approaching";
        case r("AdLimitsAdLimitStatusEnum").AT_LIMIT:
          return "at_limit";
        case r("AdLimitsAdLimitStatusEnum").ABOVE:
          return "above";
      }
    }
    l.mapLoggingLimitStatusType = e;
  },
  98,
);
