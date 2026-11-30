__d(
  "adsProductAudienceSpecsTargetingWithoutProductAudience",
  ["AdsAPITargetFields"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n = babelHelpers.extends({}, e);
      (delete n[r("AdsAPITargetFields").PRODUCT_AUDIENCE_SPECS],
        delete n[r("AdsAPITargetFields").EXCLUDED_PRODUCT_AUDIENCE_SPECS]);
      var o =
        (t = n.flexible_spec) == null
          ? void 0
          : t
              .map(function (e) {
                return (
                  delete e[r("AdsAPITargetFields").PRODUCT_AUDIENCE_SPECS],
                  delete e[r("AdsAPITargetFields").CUSTOM_AUDIENCES],
                  e
                );
              })
              .filter(function (e) {
                return Object.keys(e).length > 0;
              });
      return (
        o == null || o.length === 0
          ? delete n.flexible_spec
          : (n.flexible_spec = o),
        n
      );
    }
    l.default = e;
  },
  98,
);
