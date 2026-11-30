__d(
  "adsGetProductAudienceSpecsFromTargetingSpecJS",
  ["adsGetProductAudienceSpecsFromFlexibleSpecJS"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        r("adsGetProductAudienceSpecsFromFlexibleSpecJS")(e.flexible_spec) ||
        e.product_audience_specs
      );
    }
    l.default = e;
  },
  98,
);
