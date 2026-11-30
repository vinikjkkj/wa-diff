__d(
  "adsReachFrequencyStateDoesDestinationDiffer",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      return e.targetingSpec
        ? String(e.destinationID) !== String(e.lastDestinationID) ||
            String(e.instagramDestinationID) !==
              String(e.lastInstagramDestinationID)
        : !0;
    }
    i.default = e;
  },
  66,
);
