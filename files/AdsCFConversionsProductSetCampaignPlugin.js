__d(
  "AdsCFConversionsProductSetCampaignPlugin",
  [
    "AdsAPIObjectives",
    "AdsCFDynamicAdsCampaignPluginCommon",
    "AdsPromotedObjectTypes",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = babelHelpers.extends({}, r("AdsCFDynamicAdsCampaignPluginCommon"), {
        type: "campaign",
        key: "conversions/product-set",
        pivots: {
          objective: r("AdsAPIObjectives").CONVERSIONS,
          promotedObjectType: r("AdsPromotedObjectTypes").PRODUCT_SET,
        },
      }),
      s = e;
    l.default = s;
  },
  98,
);
