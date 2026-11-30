__d(
  "AdsUEditorCampaignSetAutoScaleConfigReducerPlugin",
  [
    "AdsCampaignRecordAccessors",
    "AdsMutators",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSetAutoScaleConfigActionFlux",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {},
          function (e, t) {
            return o("AdsMutators").mutateEach(e, t.campaignIDs, function (e) {
              return r("AdsCampaignRecordAccessors").auto_scale_config.set(
                r("immutable").fromJS(t.autoScaleConfig),
                e,
              );
            });
          },
          o("AdsUEditorCampaignSetAutoScaleConfigActionFlux").actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
