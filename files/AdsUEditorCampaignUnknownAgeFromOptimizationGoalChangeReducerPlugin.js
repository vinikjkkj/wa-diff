__d(
  "AdsUEditorCampaignUnknownAgeFromOptimizationGoalChangeReducerPlugin",
  [
    "AdsMutators",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectors",
    "AdsUEditorCampaignWAMMUnknownAgeOptimizationGoalChangeActionFlux",
    "WAMOStatusAdsManagerUtils",
    "setUserAgeUnknownMutator",
    "shouldDefaultMMOnlyUnknownAgeToOn",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return o("AdsMutators").mutateEach(e, t.campaignIDs, function (e) {
        return e.targeting.user_age_unknown == null ||
          !o(
            "WAMOStatusAdsManagerUtils",
          ).isOnlyMarketingMessagesSelectedFromCampaign(e)
          ? e
          : r("setUserAgeUnknownMutator")(e, null);
      });
    }
    function s(e, t, n) {
      return o("AdsMutators").mutateEach(e, t.campaignIDs, function (e) {
        return r("shouldDefaultMMOnlyUnknownAgeToOn")(e, n.get(e.id))
          ? r("setUserAgeUnknownMutator")(e, !0)
          : e;
      });
    }
    var u = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {
            eligibilityInformationMap: o("AdsUEditorCampaignSelectors")
              .eligibilityInformationMap,
          },
          function (t, n, r) {
            var a = r.eligibilityInformationMap;
            return o(
              "WAMOStatusAdsManagerUtils",
            ).isWAMMUnknownAgeEligibleOptimizationGoal(n.optimizationGoal)
              ? s(t, n, a)
              : e(t, n);
          },
          [
            o(
              "AdsUEditorCampaignWAMMUnknownAgeOptimizationGoalChangeActionFlux",
            ).actionType,
          ],
        ),
      },
      c = u;
    l.default = c;
  },
  98,
);
