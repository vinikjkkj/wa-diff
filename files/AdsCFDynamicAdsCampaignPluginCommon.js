__d(
  "AdsCFDynamicAdsCampaignPluginCommon",
  [
    "AdCampaignDestination",
    "AdsAPICampaignRecordUtils",
    "AdsAPIObjectives",
    "AdsAPITargetFields",
    "AdsAccountStore",
    "AdsAutomaticPlacementMutationBehavior",
    "AdsCFDefaultCampaignPlugin",
    "AdsCFLoggingUtils",
    "AdsCampaignRecordAccessors",
    "AdsCreationCampaignGroupSetPromotedObjectDataActionFlux",
    "AdsCreationCampaignPromotedObjectProductSetIdUpdatedAction",
    "AdsDataAtom",
    "AdsExternalEventSourceUtils",
    "AdsMutators",
    "AdsODAXUtils",
    "AdsPlacementAPISpecWriterUtils",
    "AdsPlacementEligibilityInfoUtils",
    "AdsPromotedObjectTypes",
    "AdsSelectorUtils",
    "AdsTargetingAccountControlInfoLoadedActionFlux",
    "AdsTargetingAccountControlInfoUtils",
    "CatalogBasedLocationConstants",
    "CatalogVertical",
    "ExternalEventSourceListStore",
    "ProductCatalogOldestProductSetLoadedActionFlux",
    "ProductCatalogOptimizationGoalUtils",
    "ProductsCatalogBatchLoadedActionFlux",
    "ShopAdsProductCatalogToCommerceMerchantSettingsProvider",
    "adsAdvertiserProfileMessageMarketingActivationStatusBootloadedSelector",
    "adsCFActiveCampaignGroupDefaultProductSetSelector",
    "adsCFActiveCampaignGroupProductCatalogIDSelector",
    "adsCFActiveCampaignGroupProductCatalogSelector",
    "adsCFCampaignGroupRecordSelector",
    "adsCFSelectedObjectiveSelector",
    "adsCampaignMessageMarketingLiquidityDynamicDefaultsBootloadedSelector",
    "adsDeleteProductAudienceSpecsFromCampaignRecord",
    "adsUEditorBlockListAccountListSelector",
    "gkx",
    "isPCALoggingAndUIFix",
    "isTruthy",
    "setImmediate",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = babelHelpers.extends({}, r("AdsCFDefaultCampaignPlugin"), {
        getAsyncDefaultSpecGenerationActions: function () {
          return new Set([
            o("AdsCreationCampaignGroupSetPromotedObjectDataActionFlux")
              .actionType,
            o("ProductCatalogOldestProductSetLoadedActionFlux").actionType,
            o("ProductsCatalogBatchLoadedActionFlux").actionType,
            r("AdsTargetingAccountControlInfoLoadedActionFlux").actionType,
          ]);
        },
        calculateDependencies: function (n, a) {
          var t;
          (s || (s = r("AdsDataAtom"))).waitFor(
            [].concat(
              (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens([
                r("adsCFActiveCampaignGroupDefaultProductSetSelector"),
                r("adsCFActiveCampaignGroupProductCatalogSelector"),
                r("adsCFCampaignGroupRecordSelector"),
                r("AdsAccountStore").getSelectedAccount,
                r("adsUEditorBlockListAccountListSelector"),
                r("adsCFSelectedObjectiveSelector"),
                r(
                  "ShopAdsProductCatalogToCommerceMerchantSettingsProvider",
                ).toFluxSelector(),
              ]),
            ),
          );
          var i = r("AdsAccountStore").getSelectedAccount().getValue(),
            l = o(
              "AdsPlacementEligibilityInfoUtils",
            ).buildEligibilityInformationFromAdObjectsList(
              i == null ? void 0 : i.capabilities,
              r("adsUEditorBlockListAccountListSelector")(),
              [
                {
                  campaign: n,
                  campaignID: n.id,
                  campaignGroup: a,
                  campaignGroupID: a.id,
                },
              ],
              void 0,
              { isBusinessHighTrustForMM: null },
            ),
            u = r("adsCFActiveCampaignGroupDefaultProductSetSelector")(),
            c = r("adsCFActiveCampaignGroupProductCatalogSelector")(),
            d = r("adsCFSelectedObjectiveSelector")(),
            m = null;
          if (o("isPCALoggingAndUIFix").isPCALoggingAndUIFix()) {
            var p = r("adsCFActiveCampaignGroupProductCatalogIDSelector")();
            p != null &&
              ((s || (s = r("AdsDataAtom"))).waitFor([
                r("ExternalEventSourceListStore").getDispatchToken(),
              ]),
              (m = r("ExternalEventSourceListStore").get(p)));
          }
          var _ =
              (t = r(
                "adsAdvertiserProfileMessageMarketingActivationStatusBootloadedSelector",
              )().getValue()) != null
                ? t
                : !1,
            f = _
              ? r(
                  "adsCampaignMessageMarketingLiquidityDynamicDefaultsBootloadedSelector",
                )()
              : null;
          return {
            account: i,
            defaultProductSet: u,
            productCatalog: c,
            eligibilityInfo: l,
            objective: d,
            campaignGroup: a,
            productCatalogEventSources: m,
            isMessageMarketingActivated: _,
            messageMarketingDynamicDefaults: f,
          };
        },
        mergeDependenciesToCampaign: function (t, n) {
          var e = n.account,
            a = n.campaignGroup,
            l = n.defaultProductSet,
            s = n.eligibilityInfo,
            u = n.objective,
            c = n.productCatalog,
            d = n.productCatalogEventSources,
            m = l.getValue();
          return t.withMutations(function (n) {
            var p, _;
            if (
              l.hasValueWithoutError() &&
              m &&
              ((p = t.promoted_object) == null ? void 0 : p.product_set_id) ==
                null
            ) {
              var f, g;
              if (
                ((f = n.targeting) == null
                  ? void 0
                  : f.catalog_based_targeting) != null
              ) {
                var h;
                o("AdsMutators").chain(
                  (h = r("AdsCampaignRecordAccessors")).targeting
                    .catalog_based_targeting.delete,
                  h.targeting.geo_locations.delete,
                  h.targeting.geo_locations.countries.set(
                    o(
                      "CatalogBasedLocationConstants",
                    ).getInDestinationGeoLocationCountries(),
                  ),
                  h.targeting.geo_locations.location_types.set(
                    o(
                      "CatalogBasedLocationConstants",
                    ).getInDestinationGeoLocationTypes(),
                  ),
                )(n);
              }
              var y = m.id;
              if (
                (((g = n.promoted_object) == null
                  ? void 0
                  : g.product_set_id) !== y &&
                  (o("AdsCFLoggingUtils").log(
                    "campaign_promoted_product_set_defaulted",
                    { id: m.id, vertical: m.vertical },
                  ),
                  r(
                    "AdsCampaignRecordAccessors",
                  ).promoted_object.product_set_id.set(y, n)),
                r("setImmediate")(function () {
                  return r(
                    "AdsCreationCampaignPromotedObjectProductSetIdUpdatedAction",
                  ).dispatch(
                    { defaultProductSet: m, productSetID: y },
                    {
                      line: "240",
                      module: "AdsCFDynamicAdsCampaignPluginCommon.js",
                      moduleID: i.id,
                    },
                  );
                }),
                r("adsDeleteProductAudienceSpecsFromCampaignRecord")(n),
                r(
                  "AdsCampaignRecordAccessors",
                ).targeting.excluded_product_audience_specs.delete(n),
                m.vertical === r("CatalogVertical").DESTINATIONS &&
                  r("gkx")("21766"))
              ) {
                var h;
                o("AdsMutators").chain(
                  (h = r(
                    "AdsCampaignRecordAccessors",
                  )).targeting.catalog_based_targeting.geo_targeting_type.set(
                    o("CatalogBasedLocationConstants").getDefaultLocationType(),
                  ),
                  h.targeting.geo_locations.delete,
                  h.targeting.geo_locations.country_groups.set(
                    o(
                      "CatalogBasedLocationConstants",
                    ).getInDestinationGeoLocationCountryGroups(),
                  ),
                  h.targeting.geo_locations.location_types.set(
                    o(
                      "CatalogBasedLocationConstants",
                    ).getInDestinationGeoLocationTypes(),
                  ),
                )(n);
              }
            }
            if (c.hasValueWithoutError()) {
              var C = c.getValueEnforcing(),
                b = C.suggested_conversion_event;
              if (
                (r("isTruthy")(b) &&
                  r(
                    "AdsCampaignRecordAccessors",
                  ).promoted_object.custom_event_type.set(b, n),
                o(
                  "ProductCatalogOptimizationGoalUtils",
                ).isCatalogEligibleForReplies(C))
              )
                return (
                  r("AdsCampaignRecordAccessors").destination_type.set(
                    r("AdCampaignDestination").MESSENGER,
                    n,
                  ),
                  o(
                    "AdsPlacementAPISpecWriterUtils",
                  ).removeAllPlacementsExceptOneInCampaign(
                    n,
                    s,
                    "facebook/feed",
                    r("AdsAPITargetFields").FACEBOOK_POSITIONS,
                    "facebook",
                    r("AdsAutomaticPlacementMutationBehavior")
                      .CONVERT_TO_MANUAL,
                  )
                );
            }
            var v = o("AdsAPICampaignRecordUtils").getPromotedObjectType(u, t),
              S = o("AdsODAXUtils").isODAXSalesCatalogCampaignGroup(a)
                ? r("AdsAPIObjectives").PRODUCT_CATALOG_SALES
                : o("AdsODAXUtils").maybeTranslateObjective(
                    u,
                    v,
                    t.optimization_goal,
                  );
            if (
              o("isPCALoggingAndUIFix").isPCALoggingAndUIFix() &&
              S === r("AdsAPIObjectives").PRODUCT_CATALOG_SALES &&
              d != null &&
              d.hasValueWithoutError()
            ) {
              var R,
                L =
                  (R = d.getValueEnforcing()) == null
                    ? void 0
                    : R.toArray().some(
                        o("AdsExternalEventSourceUtils").isAppEventSource,
                      ),
                E = L
                  ? r("AdsPromotedObjectTypes").WEB_AND_APP
                  : r("AdsPromotedObjectTypes").WEBSITE;
              r("AdsCampaignRecordAccessors").conversion_locations.set(E, n);
            }
            var k = Array.from(
              ((_ = a == null ? void 0 : a.special_ad_categories) != null
                ? _
                : []
              ).values(),
            );
            return (
              o(
                "AdsTargetingAccountControlInfoUtils",
              ).maybeApplyDefaultBusinessConstraints(e, n, k),
              n
            );
          });
        },
        __mergeObjectiveSpecificStaticDefaults: function (t, n) {
          var e = t.asMutable();
          return (
            r(
              "AdsCampaignRecordAccessors",
            ).promoted_object.custom_event_type.set("PURCHASE", e),
            r(
              "AdsCampaignRecordAccessors",
            ).promoted_object.product_set_id.delete(e),
            r("AdsCampaignRecordAccessors").destination_type.delete(e),
            e.asImmutable()
          );
        },
      }),
      c = u;
    l.default = c;
  },
  98,
);
