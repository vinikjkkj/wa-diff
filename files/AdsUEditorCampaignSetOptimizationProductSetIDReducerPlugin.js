__d(
  "AdsUEditorCampaignSetOptimizationProductSetIDReducerPlugin",
  [
    "AdsCampaignRecordAccessors",
    "AdsMutators",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSetOptimizationProductSetIDDataActionFlux",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {},
          function (e, t) {
            var n;
            return o("AdsMutators").mutateEach(
              e,
              (n = t.campaignIDs) != null ? n : [],
              function (e) {
                return t.productSetID == null
                  ? r(
                      "AdsCampaignRecordAccessors",
                    ).promoted_object.product_set_id.delete(
                      r(
                        "AdsCampaignRecordAccessors",
                      ).promoted_object.optimization_product_set_id.delete(e),
                    )
                  : r(
                      "AdsCampaignRecordAccessors",
                    ).promoted_object.optimization_product_set_id.set(
                      t.productSetID,
                      e,
                    );
              },
            );
          },
          o("AdsUEditorCampaignSetOptimizationProductSetIDDataActionFlux")
            .actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
