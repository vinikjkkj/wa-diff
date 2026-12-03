__d(
  "adsCallToActionItemTypeCTAGate",
  ["gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["BUY_ACTIVITY_TICKETS", "STREAM_NOW", "WATCH_NOW"];
    function s(t) {
      return e.includes(t);
    }
    function u(e) {
      return !e.some(function (e) {
        return s(e.name);
      }) || r("gkx")("2463")
        ? e
        : e.filter(function (e) {
            return !s(e.name);
          });
    }
    ((l.isItemTypeCTA = s), (l.filterUngatedItemTypeCTAs = u));
  },
  98,
);
