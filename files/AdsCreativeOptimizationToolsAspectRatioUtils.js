__d(
  "AdsCreativeOptimizationToolsAspectRatioUtils",
  ["immutable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var r;
      return (r = e.get(t, n)) != null ? r : null;
    }
    function s(e, t) {
      var n = e.map(function (e) {
        return r("immutable").List(e);
      });
      return n.map(function (e) {
        return e.filter(function (e) {
          return t.includes(e);
        });
      });
    }
    ((l.getValueForAspectRatioTypeWithBaseMedia = e),
      (l.getPacSupportedAssetGroups = s));
  },
  98,
);
