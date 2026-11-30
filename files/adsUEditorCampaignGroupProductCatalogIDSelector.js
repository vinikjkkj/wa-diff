__d(
  "adsUEditorCampaignGroupProductCatalogIDSelector",
  ["AdsUEditorSelectors"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = o("AdsUEditorSelectors").campaignGroup.bulkByAccessorToJS(
        function (e) {
          var t;
          return (t = e.promoted_object) == null
            ? void 0
            : t.product_catalog_id;
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
