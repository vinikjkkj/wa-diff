__d(
  "AdsUEditorCampaignSetPromotedProductSetIDReducerPlugin",
  [
    "AdsAPICampaignPaths",
    "AdsAPIObjectives",
    "AdsCampaignRecordAccessors",
    "AdsDataAtom",
    "AdsDeliveryCanUseVOForWebsiteConversionWithGraphQLSelector",
    "AdsDeliveryValueOptimizationDefaultEligibilitySelectors",
    "AdsManagerCatalogStore_RELAY",
    "AdsMutators",
    "AdsSAFRSelectors",
    "AdsSAInDAUtils",
    "AdsUEditorCampaignGroupAdObjectsUtils",
    "AdsUEditorCampaignMessageMarketingSetOrClearSettingsFromUpstreamChangeAction",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectors",
    "AdsUEditorCampaignSetPromotedProductSetIDDataActionFlux",
    "AdsUEditorCampaignWAMOStatusFromUpstreamChangeAction",
    "ProductSetDataProvider",
    "adsCampaignSetProductSetPromotedObjectReducerFn",
    "adsCampaignUpdateInProductAudienceSpecs",
    "adsUEditorAccountSelector",
    "normalizeCatalogVertical",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {
            account: r("adsUEditorAccountSelector"),
            campaignGroupsMap: o(
              "AdsUEditorCampaignSelectors",
            ).adObjectsList.mapTransform(
              o("AdsUEditorCampaignGroupAdObjectsUtils").getCampaignGroup,
            ),
            eligibilityInformation: o("AdsUEditorCampaignSelectors")
              .eligibilityInformationSelector,
            safrConfig: o("AdsSAFRSelectors").adsSAFRSelector,
            canUseVOForWebsiteConversion: o(
              "AdsDeliveryCanUseVOForWebsiteConversionWithGraphQLSelector",
            ).canUseVOForWebsiteConversionWithGraphQLSelector,
            canUseVOForCatalogSales: o(
              "AdsDeliveryValueOptimizationDefaultEligibilitySelectors",
            ).canUseVOForCatalogSalesSelector,
          },
          function (t, n, a) {
            var l = n.campaignIDs,
              s = n.catalogSalesData,
              u = n.productSetID;
            (e || (e = r("AdsDataAtom"))).waitFor([
              r("ProductSetDataProvider").toFluxStore().getDispatchToken(),
            ]);
            var c = o("AdsMutators").mutateEach(t, l, function (e, t) {
              var i,
                l,
                c,
                d,
                m,
                p = (i = e.promoted_object) == null ? void 0 : i.product_set_id,
                _ = r("nullthrows")(a.campaignGroupsMap.get(t)),
                f =
                  ((l = e.promoted_object) == null
                    ? void 0
                    : l.full_funnel_objective) != null &&
                  ((c = e.promoted_object) == null
                    ? void 0
                    : c.full_funnel_objective) !==
                    r("AdsAPIObjectives").OUTCOME_SALES;
              if (f) return e;
              var g =
                  n.shouldSkipPCAUnifiedCampaigns === !0 &&
                  _.is_pca_unified === !0 &&
                  ((d = _.collaborative_ads_partner_info) == null
                    ? void 0
                    : d.merchant_partner_business_id) == null,
                h =
                  _.is_odax_campaign_group === !0 && n.shouldRefreshSpec === !0
                    ? r("adsCampaignSetProductSetPromotedObjectReducerFn")(
                        e,
                        n,
                        a,
                      )
                    : e;
              g ||
                (h =
                  u != null
                    ? r(
                        "AdsCampaignRecordAccessors",
                      ).promoted_object.product_set_id.set(u, h)
                    : r(
                        "AdsCampaignRecordAccessors",
                      ).promoted_object.product_set_id.delete(h));
              var y = (m = n.catalogVertical) != null ? m : null;
              if (y == null) {
                var C, b;
                y =
                  (C =
                    s == null || (b = s.productSet) == null
                      ? void 0
                      : b.vertical) != null
                    ? C
                    : null;
              }
              if (y == null && u != null) {
                var v = r("ProductSetDataProvider")().get(u);
                if (v.hasValue()) {
                  var S;
                  y = (S = v.getValueEnforcing().vertical) != null ? S : null;
                }
              }
              if (y == null) {
                var R,
                  L =
                    (R = _.promoted_object) == null
                      ? void 0
                      : R.product_catalog_id;
                if (L != null) {
                  var E = r("AdsManagerCatalogStore_RELAY").get(L);
                  if (E.hasValue()) {
                    var k, I;
                    y =
                      (k =
                        (I = E.getValueEnforcing()) == null
                          ? void 0
                          : I.vertical) != null
                        ? k
                        : null;
                  }
                }
              }
              var T = r("normalizeCatalogVertical")(y);
              if (
                ((h =
                  u != null && T != null
                    ? r("AdsCampaignRecordAccessors").catalog_vertical.set(T, h)
                    : r("AdsCampaignRecordAccessors").catalog_vertical.delete(
                        h,
                      )),
                u == null && o("AdsSAInDAUtils").isGKEnableForSAInDA())
              ) {
                var D;
                ((h = (D = r(
                  "AdsCampaignRecordAccessors",
                )).promoted_object.variation.delete(h)),
                  (h = D.promoted_object.pixel_id.delete(h)),
                  D.promoted_object.application_id.delete(h),
                  (h = D.promoted_object.omnichannel_object.delete(h)));
              }
              h =
                u == null && s == null
                  ? r(
                      "AdsCampaignRecordAccessors",
                    ).promoted_object.custom_event_type.delete(h)
                  : h;
              var x = function (t) {
                return t == null || u == null
                  ? null
                  : t.map(function (e) {
                      return e.get("product_set_id") === p
                        ? e.set("product_set_id", u)
                        : e;
                    });
              };
              return (
                g ||
                  ((h = r("adsCampaignUpdateInProductAudienceSpecs")(h, x)),
                  (h = h.updateIn(
                    r("AdsAPICampaignPaths").TARGETING
                      .EXCLUDED_PRODUCT_AUDIENCE_SPECS,
                    x,
                  ))),
                (h = r(
                  "AdsCampaignRecordAccessors",
                ).product_delivery_preference.delete(h)),
                h
              );
            });
            return (
              e.addPostDispatchCallback(function () {
                r(
                  "AdsUEditorCampaignMessageMarketingSetOrClearSettingsFromUpstreamChangeAction",
                ).dispatch(
                  { hostID: n.hostID, campaignIDs: l },
                  {
                    line: "217",
                    module:
                      "AdsUEditorCampaignSetPromotedProductSetIDReducerPlugin.js",
                    moduleID: i.id,
                  },
                );
              }),
              e.addPostDispatchCallback(function () {
                r(
                  "AdsUEditorCampaignWAMOStatusFromUpstreamChangeAction",
                ).dispatch(
                  { campaignIDs: l, hostID: n.hostID },
                  {
                    line: "225",
                    module:
                      "AdsUEditorCampaignSetPromotedProductSetIDReducerPlugin.js",
                    moduleID: i.id,
                  },
                );
              }),
              c
            );
          },
          o("AdsUEditorCampaignSetPromotedProductSetIDDataActionFlux")
            .actionType,
        ),
      },
      u = s;
    l.default = u;
  },
  98,
);
