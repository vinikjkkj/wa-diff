__d(
  "AdsUEditorCampaignSetBidConstraintsSpecReducerPlugin",
  [
    "AdsMutators",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSetBidConstraintsSpecActionFlux",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {},
          function (e, t) {
            return o("AdsMutators").mutateEach(e, t.campaignIDs, function (e) {
              return e.set(
                "bid_constraints_spec",
                r("immutable").fromJS(t.bidConstraintsSpec),
              );
            });
          },
          o("AdsUEditorCampaignSetBidConstraintsSpecActionFlux").actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
