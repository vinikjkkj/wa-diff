__d(
  "AdsCFPostEngagementCampaignPlugin",
  [
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPIObjectives",
    "AdsAccountStore",
    "AdsCFCampaignUtils",
    "AdsCFDefaultCampaignPlugin",
    "AdsCampaignGroupLVACardUtils",
    "AdsTargetingAccountControlInfoLoadedActionFlux",
    "AdsTargetingAccountControlInfoUtils",
    "AdsValidOptimizationSubEventsLoadedActionFlux",
    "AdsValidOptimizationSubEventsSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = babelHelpers.extends({}, r("AdsCFDefaultCampaignPlugin"), {
        type: "campaign",
        key: "post-engagement",
        pivots: { objective: r("AdsAPIObjectives").POST_ENGAGEMENT },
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
            regulatedCategories: s,
            validOptimizationSubEventsByObjective: i,
            campaignGroup: n,
            objective: n.objective,
          };
        },
        mergeDependenciesToCampaign: function (t, n) {
          var e = n.account,
            r = n.buyingType,
            a = n.campaignGroup,
            i = n.objective,
            l = n.regulatedCategories,
            s = o(
              "AdsCFCampaignUtils",
            ).maybeApplyAdvantageAudienceCampaignMutations(t, l, r);
          return (
            (s = o(
              "AdsTargetingAccountControlInfoUtils",
            ).maybeApplyDefaultBusinessConstraints(e, s, l)),
            o(
              "AdsCampaignGroupLVACardUtils",
            ).isEligibleForCampaignGroupLVACard() &&
              (s = o("AdsCFCampaignUtils").maybeApplyLVAOptimizedSettings(
                e,
                s,
                i,
                a,
              )),
            s
          );
        },
      }),
      s = e;
    l.default = s;
  },
  98,
);
