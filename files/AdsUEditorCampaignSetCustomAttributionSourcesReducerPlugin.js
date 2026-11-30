__d(
  "AdsUEditorCampaignSetCustomAttributionSourcesReducerPlugin",
  [
    "AdsBudgetScalingMutationUtils",
    "AdsCampaignRecordAccessors",
    "AdsMutators",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSetCustomAttributionSourcesActionFlux",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {},
          function (e, t) {
            return o("AdsMutators").mutateEach(e, t.campaignIDs, function (e) {
              var n = r(
                "AdsCampaignRecordAccessors",
              ).promoted_object.custom_attribution_source_ids.set(
                r("immutable").List(t.customAttributionSourceIDs),
                e,
              );
              return t.customAttributionSourceIDs.length > 0
                ? o("AdsBudgetScalingMutationUtils").clearCampaignBudgetScaling(
                    n,
                  )
                : n;
            });
          },
          o("AdsUEditorCampaignSetCustomAttributionSourcesActionFlux")
            .actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
