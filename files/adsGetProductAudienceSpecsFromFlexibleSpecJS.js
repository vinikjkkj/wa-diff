__d(
  "adsGetProductAudienceSpecsFromFlexibleSpecJS",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t;
      return e == null ||
        (t = e
          .map(function (e) {
            return e.product_audience_specs;
          })
          .filter(Boolean)) == null
        ? void 0
        : t[0];
    }
    i.default = e;
  },
  66,
);
