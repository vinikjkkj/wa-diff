__d(
  "AdsUEditorCampaignDefaultMCMEConversionOnDataLoadedReducerPlugin",
  [
    "AdsMutators",
    "AdsUEditorCampaignGroupAdObjectsUtils",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectOmnichannelPromotedObjectTypeForWebsiteAndAppDataActionFlux",
    "AdsUEditorCampaignSelectors",
    "AdsUEditorWebsiteAndAppMutators",
    "SignalsWebAppMCMEConversionsDataLoadedActionFlux",
    "UsabilityFlow63Utils",
    "adsSignalsDefaultWebAppMCMEConversionSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {
            campaignGroupMap: o(
              "AdsUEditorCampaignSelectors",
            ).adObjectsList.mapTransform(
              o("AdsUEditorCampaignGroupAdObjectsUtils").getCampaignGroup,
            ),
            defaultMCMEConversion: r(
              "adsSignalsDefaultWebAppMCMEConversionSelector",
            ),
          },
          function (e, t, n) {
            var r = n.campaignGroupMap,
              a = n.defaultMCMEConversion;
            return !o(
              "UsabilityFlow63Utils",
            ).is3COConversionEventDefaultingEnabled() || a == null
              ? e
              : o("AdsMutators").mutateEach(e, e.keys(), function (e, t) {
                  var n = r.get(t);
                  return n == null ||
                    !o(
                      "AdsUEditorWebsiteAndAppMutators",
                    ).canDefaultMCMEConversionForCampaign(e, n)
                    ? e
                    : o(
                        "AdsUEditorWebsiteAndAppMutators",
                      ).applyDefaultMCMEConversionForCampaign(e, n, a);
                });
          },
          [
            o(
              "AdsUEditorCampaignSelectOmnichannelPromotedObjectTypeForWebsiteAndAppDataActionFlux",
            ).actionType,
            o("SignalsWebAppMCMEConversionsDataLoadedActionFlux").actionType,
          ],
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
