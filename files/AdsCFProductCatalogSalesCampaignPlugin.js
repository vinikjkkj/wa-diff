__d(
  "AdsCFProductCatalogSalesCampaignPlugin",
  [
    "AdCampaignDestination",
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPIObjectives",
    "AdsBwIUtils",
    "AdsBwPCampaignMutationUtils",
    "AdsCFCampaignUtils",
    "AdsCFDynamicAdsCampaignPluginCommon",
    "AdsCampaignRecordAccessors",
    "AdsTargetingAccountControlInfoUtils",
    "CatalogVertical",
    "adsCFActiveCampaignGroupDefaultProductSetSelector",
    "adsUEditorDATargetingConsolidationSelectors",
    "applyMessageMarketingDefaultsCampaignMutator",
    "areAdObjectsMessageMarketingCompatible",
    "gkx",
    "hasMessageMarketingIncompatibleCatalog",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = babelHelpers.extends({}, r("AdsCFDynamicAdsCampaignPluginCommon"), {
        type: "campaign",
        key: "product-catalog-sales",
        pivots: { objective: r("AdsAPIObjectives").PRODUCT_CATALOG_SALES },
        criticalDependenciesLoadedSelector: r(
          "adsCFActiveCampaignGroupDefaultProductSetSelector",
        ),
        mergeDependenciesToCampaign: function (t, n) {
          var e,
            a = n.account,
            i = n.campaignGroup,
            l = n.eligibilityInfo,
            s = n.isMessageMarketingActivated,
            u = n.messageMarketingDynamicDefaults,
            c = t;
          (a &&
            o("AdsBwIUtils").isBwICampaignGroup(n.campaignGroup) &&
            (c = o("AdsBwPCampaignMutationUtils").enableBwPForSales(
              c,
              i,
              a,
              l,
            )),
            (c = r(
              "AdsCFDynamicAdsCampaignPluginCommon",
            ).mergeDependenciesToCampaign(t, n)));
          var d = o("AdsAPICampaignGroupRecordUtils").getBuyingType(i),
            m = Array.from(
              ((e = i == null ? void 0 : i.special_ad_categories) != null
                ? e
                : []
              ).values(),
            );
          ((c = o(
            "AdsCFCampaignUtils",
          ).maybeApplyAdvantageAudienceCampaignMutations(c, m, d)),
            (c = o(
              "AdsTargetingAccountControlInfoUtils",
            ).maybeApplyDefaultBusinessConstraints(a, c, m)));
          var p = r("AdsCampaignRecordAccessors").destination_type.get(c);
          if (
            (p == null &&
              (c = r("AdsCampaignRecordAccessors").destination_type.set(
                r("AdCampaignDestination").WEBSITE,
                c,
              )),
            r("gkx")("15069") && s)
          ) {
            var _,
              f = n.productCatalog.getValue(),
              g = o(
                "adsUEditorDATargetingConsolidationSelectors",
              ).dATargetingConsolidationCampaignTypeLogic(
                [c.id],
                (_ = f == null ? void 0 : f.vertical) != null
                  ? _
                  : r("CatalogVertical").NONE,
                [c.targeting.toJS()],
                !0,
              ),
              h = r("hasMessageMarketingIncompatibleCatalog")(!0, g),
              y = r("areAdObjectsMessageMarketingCompatible")(i, c, {
                hasIncompatibleProductCatalog: h,
              });
            y &&
              (c = r("applyMessageMarketingDefaultsCampaignMutator")(c, l, u));
          }
          return c;
        },
      }),
      s = e;
    l.default = s;
  },
  98,
);
