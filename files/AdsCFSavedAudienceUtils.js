__d(
  "AdsCFSavedAudienceUtils",
  ["invariant", "AdsPlacementUtils", "isFalsey"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      var t = e.saved_audience_id;
      if (r("isFalsey")(t)) return e;
      var n = e.targeting,
        o = e.placement;
      return (
        n || o || s(0, 5747),
        n
          ? ((o = babelHelpers.extends(
              {},
              r("AdsPlacementUtils").getPlacementFields(n),
            )),
            babelHelpers.extends({}, e, { placement: o }))
          : e
      );
    }
    l.processCampaignObject = e;
  },
  98,
);
