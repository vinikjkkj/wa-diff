__d(
  "AdsCFAppInstallsMobileAppCampaignPlugin",
  [
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPIObjectives",
    "AdsAccountStore",
    "AdsAppMutationUtils",
    "AdsCFCampaignUtils",
    "AdsCFDefaultCampaignPlugin",
    "AdsCampaignRecordAccessors",
    "AdsPromotedObjectTypes",
    "AdsTargetingAccountControlInfoLoadedActionFlux",
    "AdsTargetingAccountControlInfoUtils",
    "AdsTargetingPGDIndividualSettingUtils",
    "AdsValidOptimizationSubEventsLoadedActionFlux",
    "AdsValidOptimizationSubEventsSelector",
    "URIInitDataUtil",
    "isAdsConversionLocationCoveragefix",
    "maybeApplyConversionLocations",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = babelHelpers.extends({}, r("AdsCFDefaultCampaignPlugin"), {
        type: "campaign",
        key: "app-installs/app",
        pivots: {
          objective: r("AdsAPIObjectives").APP_INSTALLS,
          promotedObjectType: r("AdsPromotedObjectTypes").MOBILE_APP,
        },
        getAsyncDefaultSpecGenerationActions: function () {
          return new Set([
            o("AdsValidOptimizationSubEventsLoadedActionFlux").actionType,
            r("AdsTargetingAccountControlInfoLoadedActionFlux").actionType,
          ]);
        },
        calculateDependencies: function (t, n) {
          var e,
            a = r("AdsAccountStore").getSelectedAccount().getValue(),
            i = r("AdsValidOptimizationSubEventsSelector")(),
            l = o("AdsAPICampaignGroupRecordUtils").getBuyingType(n),
            s = Array.from(
              ((e = n == null ? void 0 : n.special_ad_categories) != null
                ? e
                : []
              ).values(),
            );
          return {
            account: a,
            buyingType: l,
            validOptimizationSubEventsByObjective: i,
            regulatedCategories: s,
            objective: n.objective,
          };
        },
        mergeDependenciesToCampaign: function (t, n) {
          var e = n.account,
            a = n.buyingType,
            i = n.objective,
            l = n.regulatedCategories,
            s = n.validOptimizationSubEventsByObjective,
            u = t,
            c = o("URIInitDataUtil").getApplicationID();
          if (c != null) {
            u = r(
              "AdsCampaignRecordAccessors",
            ).promoted_object.application_id.set(c, u);
            var d = o("URIInitDataUtil").getObjectStoreURL();
            d != null &&
              ((u = r(
                "AdsCampaignRecordAccessors",
              ).promoted_object.object_store_url.set(d, u)),
              (u = o("AdsAppMutationUtils").setTargetingAppOS(u, d)));
            var m = o("URIInitDataUtil").getCustomEventType();
            m != null &&
              m === "PURCHASE" &&
              (u = r(
                "AdsCampaignRecordAccessors",
              ).promoted_object.custom_event_type.set("PURCHASE", u));
          }
          return u.withMutations(function (t) {
            return (
              o(
                "AdsCFCampaignUtils",
              ).maybeApplyAdvantageAudienceCampaignMutations(t, l, a),
              o(
                "AdsTargetingAccountControlInfoUtils",
              ).maybeApplyDefaultBusinessConstraints(e, t, l),
              o(
                "AdsTargetingPGDIndividualSettingUtils",
              ).maybeApplyTargetingAutomationIndividualSetting(e, t, i, l),
              o(
                "isAdsConversionLocationCoveragefix",
              ).isAdsConversionLocationCoveragefix() &&
                o(
                  "maybeApplyConversionLocations",
                ).maybeApplyConversionLocations(
                  t,
                  r("AdsPromotedObjectTypes").MOBILE_APP,
                ),
              t
            );
          });
        },
      }),
      s = e;
    l.default = s;
  },
  98,
);
