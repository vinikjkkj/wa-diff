__d(
  "AdsUEditorCampaignClearAgeGenderAutomationReducerPlugin",
  [
    "AdsMutators",
    "AdsUEditorCampaignClearAgeGenderAutomationActionFlux",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSetTargetingAutomationCreativeAudiencePairingReducerUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {},
          function (e, t) {
            return o("AdsMutators").mutateEach(e, t.campaignIDs, function (e) {
              return o(
                "AdsUEditorCampaignSetTargetingAutomationCreativeAudiencePairingReducerUtils",
              ).clearAgeGenderSuggestions(
                o(
                  "AdsUEditorCampaignSetTargetingAutomationCreativeAudiencePairingReducerUtils",
                ).updateCampaignCreativeAudiencePairing(e, 0),
                t.preserveGenderExclusion,
              );
            });
          },
          r("AdsUEditorCampaignClearAgeGenderAutomationActionFlux").actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
