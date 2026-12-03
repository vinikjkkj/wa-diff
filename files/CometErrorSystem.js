__d(
  "CometErrorSystem",
  ["CometErrorLogging", "QuickMarkersComet", "cr:4038", "cr:9615"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      (o("CometErrorLogging").init(e),
        n("cr:4038") && n("cr:4038").init(),
        n("cr:9615") && n("cr:9615")(),
        o("QuickMarkersComet").init());
    }
    l.init = e;
  },
  98,
);
