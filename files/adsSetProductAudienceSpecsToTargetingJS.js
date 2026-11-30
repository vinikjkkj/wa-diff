__d(
  "adsSetProductAudienceSpecsToTargetingJS",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t) {
      if (e.product_audience_specs)
        return babelHelpers.extends({}, e, { product_audience_specs: t });
      var n = e.flexible_spec;
      return n && n.length > 0
        ? babelHelpers.extends({}, e, {
            flexible_spec: [
              babelHelpers.extends({}, n[0], { product_audience_specs: t }),
            ],
          })
        : e;
    }
    i.default = e;
  },
  66,
);
