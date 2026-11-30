__d(
  "AdsCFCampaignReducingUtils",
  [
    "AdsAPICampaignGroupRecordUtils",
    "AdsAccountStore",
    "AdsCFCampaignDataProvider",
    "AdsCFCampaignReadStatusProvider",
    "AdsCFCampaignStateUtils",
    "AdsCFCampaignStore_DO_NOT_USE",
    "AdsCFDirectDealDataStore",
    "AdsCampaignPlacementMutators",
    "AdsCreationKpiObjectiveChangeDataActionFlux",
    "AdsCreationSelectNewCampaignActionFlux",
    "AdsDataAtom",
    "AdsExternalCampaignGroupSelectDataActionFlux",
    "AdsPECreationObjectiveChangeDataActionFlux",
    "AdsPageTransitionActionFlux",
    "AdsPixelConversionStore",
    "AdsPixelViewUpdateConversionChoiceActionFlux",
    "AdsSelectorUtils",
    "adsCFCampaignAlternativeCountriesReducer",
    "adsCFCampaignAsyncDefaultSpecReducer",
    "adsCFCampaignCreationReducer",
    "adsCFCampaignCustomAudienceSpecReducer",
    "adsCFCampaignDefaultSpecReducer",
    "adsCFCampaignStandardReducer",
    "adsCFDefaultCampaignPricingFieldsReducer",
    "adsCFMaybeCampaignGroupRecordSelector",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = r("AdsCFCampaignDataProvider").toFluxStore(),
      c = r("AdsCFCampaignReadStatusProvider").toFluxStore(),
      d = [].concat(r("adsCFMaybeCampaignGroupRecordSelector").getStores(), [
        r("AdsAccountStore"),
        u,
        c,
        r("AdsCFDirectDealDataStore"),
        r("AdsPixelConversionStore"),
      ]),
      m = [
        o("AdsPageTransitionActionFlux").actionType,
        o("AdsExternalCampaignGroupSelectDataActionFlux").actionType,
        o("AdsCreationKpiObjectiveChangeDataActionFlux").actionType,
        o("AdsPECreationObjectiveChangeDataActionFlux").actionType,
        o("AdsCreationSelectNewCampaignActionFlux").actionType,
        o("AdsPixelViewUpdateConversionChoiceActionFlux").actionType,
      ];
    function p(t, a) {
      var i = n("AdsCFCampaignStore_DO_NOT_USE"),
        l = i.getDispatchToken(),
        u = (s || (s = o("AdsSelectorUtils")))
          .getStoreDispatchTokens(a, t)
          .filter(function (e) {
            return e !== l;
          });
      (e || (e = r("AdsDataAtom"))).waitFor(u);
    }
    function _(t, n) {
      (r("observeRuntimeType")(n, "AdsCFCampaignReducingUtils.reduce.action"),
        (e || (e = r("AdsDataAtom"))).waitFor(
          d.map(function (e) {
            return e.getDispatchToken();
          }),
        ));
      var a = t,
        i = r("AdsAccountStore").getSelectedAccount();
      if (!i.hasValueWithoutError()) return t;
      var l = f(n) ? [r("adsCFDefaultCampaignPricingFieldsReducer")] : [],
        s = [],
        u = r("adsCFMaybeCampaignGroupRecordSelector")();
      u &&
        !o("AdsAPICampaignGroupRecordUtils").isReachFrequency(u) &&
        (s = r("AdsCampaignPlacementMutators")
          .toJS()
          .map(function (e) {
            return function (t, n) {
              return e.reduce(t, { action: n });
            };
          }));
      var c = [r("adsCFCampaignDefaultSpecReducer")].concat(s, l, [
          r("adsCFCampaignStandardReducer"),
          r("adsCFCampaignCreationReducer"),
          r("adsCFCampaignAsyncDefaultSpecReducer"),
          r("adsCFCampaignAlternativeCountriesReducer"),
          r("adsCFCampaignCustomAudienceSpecReducer"),
        ]),
        m = n;
      if (Array.isArray(n.ids) && n.ids.length === 1) {
        var p = o("AdsCFCampaignStateUtils").unpackAggregateCampaignID(
          n.ids[0],
        );
        p.length > 1 && (m = babelHelpers.extends({}, m, { ids: p }));
      }
      return c.reduce(function (e, t) {
        return t(e, m, a);
      }, t);
    }
    function f(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsCFCampaignReducingUtils.shouldReduceForPricing.action",
        ),
        !c.getState().isReadOnly || m.includes(e.type)
      );
    }
    ((l.waitForAndFilterCFL2Selector = p), (l.reduce = _));
  },
  98,
);
