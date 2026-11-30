__d(
  "AdsCFVideoViewsCampaignPlugin",
  [
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPIObjectives",
    "AdsAccountStore",
    "AdsCFCampaignUtils",
    "AdsCFDefaultCampaignPlugin",
    "AdsCampaignRecordAccessors",
    "AdsTargetingAccountControlInfoLoadedActionFlux",
    "AdsTargetingAccountControlInfoUtils",
    "AdsTargetingRelaxationFactory",
    "AdsValidOptimizationSubEventsLoadedActionFlux",
    "AdsValidOptimizationSubEventsSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = babelHelpers.extends({}, r("AdsCFDefaultCampaignPlugin"), {
        type: "campaign",
        key: "video-views",
        pivots: { objective: r("AdsAPIObjectives").VIDEO_VIEWS },
        getAsyncDefaultSpecGenerationActions: function () {
          return new Set([
            o("AdsValidOptimizationSubEventsLoadedActionFlux").actionType,
            r("AdsTargetingAccountControlInfoLoadedActionFlux").actionType,
          ]);
        },
        calculateDependencies: function (t, n) {
          var e,
            a = r("AdsValidOptimizationSubEventsSelector")(),
            i = o("AdsAPICampaignGroupRecordUtils").getBuyingType(n),
            l = Array.from(
              ((e = n == null ? void 0 : n.special_ad_categories) != null
                ? e
                : []
              ).values(),
            );
          return {
            account: r("AdsAccountStore").getSelectedAccount().getValue(),
            buyingType: i,
            validOptimizationSubEventsByObjective: a,
            regulatedCategories: l,
            campaignGroup: n,
          };
        },
        mergeDependenciesToCampaign: function (t, n) {
          var e = n.account,
            a = n.buyingType,
            i = n.campaignGroup,
            l = n.regulatedCategories,
            s =
              e != null
                ? o("AdsTargetingRelaxationFactory")
                    .AdsTargetingRelaxationFactory({
                      objective: r("AdsAPIObjectives").VIDEO_VIEWS,
                    })
                    .getTargetingOptimizationFieldValue()
                : null,
            u = t;
          return (
            s != null &&
              (u = r(
                "AdsCampaignRecordAccessors",
              ).targeting.targeting_optimization.set(s, u)),
            (u = o(
              "AdsCFCampaignUtils",
            ).maybeApplyAdvantageAudienceCampaignMutations(u, l, a)),
            (u = o(
              "AdsTargetingAccountControlInfoUtils",
            ).maybeApplyDefaultBusinessConstraints(e, u, l)),
            (u = o("AdsCFCampaignUtils").maybeApplyLVAOptimizedSettings(
              e,
              u,
              r("AdsAPIObjectives").VIDEO_VIEWS,
              i,
            )),
            u
          );
        },
      }),
      s = e;
    l.default = s;
  },
  98,
);
