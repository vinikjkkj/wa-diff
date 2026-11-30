__d(
  "AdsCFCampaignPluginResolver",
  [
    "AdsAPIObjectives",
    "AdsCFCampaignPluginType",
    "AdsCFCampaignPlugins",
    "adsMemoizeWithArgs",
    "adsPluginResolverFactory",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsPluginResolverFactory")(function () {
        return n("AdsCFCampaignPlugins").getArray();
      }, o("AdsCFCampaignPluginType").order),
      s = {
        resolve: r("adsMemoizeWithArgs")(
          function (t) {
            return t.isODAXSalesCatalog === !0
              ? e.resolve(
                  babelHelpers.extends({}, t, {
                    objective: r("AdsAPIObjectives").PRODUCT_CATALOG_SALES,
                  }),
                )
              : e.resolve(t);
          },
          u,
          i.id + ".resolve",
        ),
      };
    function u(e) {
      var t, n;
      return (
        ((t = e.objective) != null ? t : "") +
        "|" +
        ((n = e.promotedObjectType) != null ? n : "") +
        "|" +
        (e.isODAXSalesCatalog === !0 ? "t" : "f")
      );
    }
    var c = s;
    l.default = c;
  },
  98,
);
