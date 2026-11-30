__d(
  "AdsUEditorCampaignSetValueVolumeSettingReducerPlugin",
  [
    "AdsCampaignRecordAccessors",
    "AdsMutators",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSetValueVolumeSettingActionFlux",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {},
          function (e, t) {
            return o("AdsMutators").mutateEach(e, t.campaignIDs, function (e) {
              return r("AdsCampaignRecordAccessors").value_volume_setting.set(
                r("immutable").fromJS(t.valueVolumeSetting),
                e,
              );
            });
          },
          r("AdsUEditorCampaignSetValueVolumeSettingActionFlux").actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
