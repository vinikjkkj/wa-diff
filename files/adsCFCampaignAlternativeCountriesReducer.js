__d(
  "adsCFCampaignAlternativeCountriesReducer",
  [
    "AdsCFCampaignStateUtils",
    "AdsCFCampaignUtils",
    "AdsDataAtom",
    "AdsMutators",
    "AdsSelectorUtils",
    "AdsTargetingAlternativeCountriesLoadedActionFlux",
    "adsCFGetAccountAPIState_HACK",
    "adsCFGetActiveCampaignIDState_HACK",
    "adsCFGetCampaignPlugin",
    "adsCFMaybeCampaignGroupRecordSelector",
    "adsTargetingGetDefaultTargetingSpec",
    "adsTargetingGetIsEmbargoedCountry",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u(t, n) {
      if (
        n.type !==
        o("AdsTargetingAlternativeCountriesLoadedActionFlux").actionType
      )
        return t;
      (s || (s = r("AdsDataAtom"))).waitFor(
        (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens([
          r("adsCFMaybeCampaignGroupRecordSelector"),
        ]),
      );
      var a = r("adsCFMaybeCampaignGroupRecordSelector")(),
        i = n.alternativeCountries;
      return o("AdsMutators").mutateEach(
        t,
        o("AdsCFCampaignStateUtils").getActiveCampaignIDs(
          r("adsCFGetActiveCampaignIDState_HACK")(),
        ),
        function (e) {
          if (a == null || !o("AdsCFCampaignUtils").isNew(e)) return e;
          var t = r("adsCFGetAccountAPIState_HACK")(),
            n = r("adsCFGetCampaignPlugin")(a, e),
            l = t.business_country_code;
          r("adsTargetingGetIsEmbargoedCountry")(l) && (l = null);
          var s = o(
            "adsTargetingGetDefaultTargetingSpec",
          ).adsTargetingGetDefaultTargetingSpec(t, l, a.objective, {}, i);
          return n.__mergeTargetingWithNewDefault(e, s, t);
        },
      );
    }
    l.default = u;
  },
  98,
);
