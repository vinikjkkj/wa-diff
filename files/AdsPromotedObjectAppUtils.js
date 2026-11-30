__d(
  "AdsPromotedObjectAppUtils",
  ["AdsPromotedObjectTypes"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e
        ? e === r("AdsPromotedObjectTypes").MOBILE_APP ||
            e === r("AdsPromotedObjectTypes").CANVAS_APP
        : !1;
    }
    l.isAppType = e;
  },
  98,
);
