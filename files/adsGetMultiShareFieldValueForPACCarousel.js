__d(
  "adsGetMultiShareFieldValueForPACCarousel",
  ["FBLogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n,
        o =
          (n = e.creative) == null ||
          (n = n.asset_feed_spec) == null ||
          (n = n.carousels) == null
            ? void 0
            : n.first();
      return o != null
        ? !!o.get(t)
        : (r("FBLogger")("am_feature_pac").mustfix(
            "carousels should contain more than one element",
          ),
          !1);
    }
    l.default = e;
  },
  98,
);
