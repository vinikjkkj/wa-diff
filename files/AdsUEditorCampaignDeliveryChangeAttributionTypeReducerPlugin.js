__d(
  "AdsUEditorCampaignDeliveryChangeAttributionTypeReducerPlugin",
  [
    "AdsAPICostBiddingModes",
    "AdsBudgetScalingMutationUtils",
    "AdsCampaignRecordAccessors",
    "AdsMutators",
    "AdsUEditorCampaignDeliveryChangeAttributionTypeActionFlux",
    "AdsUEditorCampaignReducerUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {},
          function (e, t) {
            return o("AdsMutators").mutateEach(e, t.campaignIDs, function (e) {
              var n = t.attributionType === 1,
                a = r(
                  "AdsCampaignRecordAccessors",
                ).is_incremental_attribution_enabled.set(n),
                i =
                  n &&
                  r("AdsCampaignRecordAccessors").cost_bidding_mode.get(e) ===
                    r("AdsAPICostBiddingModes").VOLUME_FOCUSED,
                l = a(e);
              return (
                i &&
                  (l = r("AdsCampaignRecordAccessors").cost_bidding_mode.set(
                    r("AdsAPICostBiddingModes").NONE,
                    l,
                  )),
                n &&
                  (l = o(
                    "AdsBudgetScalingMutationUtils",
                  ).clearCampaignBudgetScaling(l)),
                l
              );
            });
          },
          o("AdsUEditorCampaignDeliveryChangeAttributionTypeActionFlux")
            .actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
