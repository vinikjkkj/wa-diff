__d(
  "AdsUEditorCampaignPlacementSoftOptOutReducerPlugin",
  [
    "AdsDataAtom",
    "AdsMutators",
    "AdsPlacementReducerUtils",
    "AdsUEditorCampaignMMOnlyUnknownAgeSoftOptOutChangeAction",
    "AdsUEditorCampaignPlacementSoftOptOutActionFlux",
    "AdsUEditorCampaignReducerUtils",
    "WAMOStatusAdsManagerUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {},
          function (t, n) {
            var a = n.placementAPISpec;
            return (
              o(
                "WAMOStatusAdsManagerUtils",
              ).isAdAccountEligibleForWAMMUnknownAge() &&
                (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(
                  function () {
                    r(
                      "AdsUEditorCampaignMMOnlyUnknownAgeSoftOptOutChangeAction",
                    ).dispatch(
                      { campaignIDs: n.campaignIDs, hostID: n.hostID },
                      {
                        line: "35",
                        module:
                          "AdsUEditorCampaignPlacementSoftOptOutReducerPlugin.js",
                        moduleID: i.id,
                      },
                    );
                  },
                ),
              o("AdsMutators").mutateEach(t, n.campaignIDs, function (e) {
                return o("AdsPlacementReducerUtils").updatePlacementSoftOptOut(
                  e,
                  a,
                );
              })
            );
          },
          r("AdsUEditorCampaignPlacementSoftOptOutActionFlux").actionType,
        ),
      },
      u = s;
    l.default = u;
  },
  98,
);
