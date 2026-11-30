__d(
  "adsCFCampaignCreationModeReducer",
  [
    "AdsAutomatedAdsUtils",
    "AdsCFCampaignCreationMode",
    "AdsCFCampaignCreationModeStoreState",
    "AdsCFCampaignUtils",
    "AdsCFSelectNewCampaignSource",
    "AdsCreationSelectNewCampaignActionFlux",
    "AdsDataAtom",
    "AdsExternalCreationImportPredictionDataActionFlux",
    "AdsPageTransitionActionFlux",
    "AdsSelectorUtils",
    "adsCFCampaignGroupRecordSelector",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u(e) {
      var t = r("adsCFCampaignGroupRecordSelector")();
      return o("AdsAutomatedAdsUtils").isAutomatedAdsCampaignGroup(
        t.boosted_component_product,
      )
        ? e.set("creationMode", r("AdsCFCampaignCreationMode").USING_EXISTING)
        : null;
    }
    function c(t, n) {
      (r("observeRuntimeType")(
        t,
        "adsCFCampaignCreationModeReducer.originalState",
      ),
        (s || (s = r("AdsDataAtom"))).waitFor(
          [].concat(
            (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens([
              r("adsCFCampaignGroupRecordSelector"),
            ]),
          ),
        ));
      var a = t.set("extraData", null);
      switch (n.type) {
        case o("AdsCreationSelectNewCampaignActionFlux").actionType: {
          var i = u(a);
          return (
            i ||
            (n.source === r("AdsCFSelectNewCampaignSource").TYPEAHEAD
              ? a
              : a.set("creationMode", r("AdsCFCampaignCreationMode").SINGLE))
          );
        }
        case o("AdsExternalCreationImportPredictionDataActionFlux")
          .actionType: {
          var l = u(a);
          return (
            l || a.set("creationMode", r("AdsCFCampaignCreationMode").IMPORT)
          );
        }
        case o("AdsPageTransitionActionFlux").actionType: {
          var c = u(a);
          return c || r("AdsCFCampaignCreationModeStoreState")();
        }
      }
      return o("AdsCFCampaignUtils").isExistingCampaignSelectionAction(n.type)
        ? a.set("creationMode", r("AdsCFCampaignCreationMode").USING_EXISTING)
        : o("AdsCFCampaignUtils").shouldRegenerateCampaign(n.type)
          ? a.set("creationMode", r("AdsCFCampaignCreationMode").SINGLE)
          : t;
    }
    l.default = c;
  },
  98,
);
