__d(
  "AdsUEditorCampaignDeliverySetBidConstraintSourceReducerPlugin",
  [
    "AdsAPIBidConstraintSource",
    "AdsCampaignRecordAccessors",
    "AdsMutators",
    "AdsUEditorCampaignDeliverySetBidConstraintSourceActionFlux",
    "AdsUEditorCampaignReducerUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {},
          function (e, t) {
            return o("AdsMutators").mutateEach(e, t.campaignIDs, function (e) {
              var n = r("AdsCampaignRecordAccessors").bid_constraint_source.set(
                t.bidConstraintSource,
                e,
              );
              if (
                t.bidConstraintSource !==
                r("AdsAPIBidConstraintSource").INHERITED
              )
                return n;
              var o = r("AdsCampaignRecordAccessors").bid_amount.set(null, n);
              return r("AdsCampaignRecordAccessors").bid_constraints.set(
                null,
                o,
              );
            });
          },
          o("AdsUEditorCampaignDeliverySetBidConstraintSourceActionFlux")
            .actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
