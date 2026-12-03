__d(
  "AdsCFCampaignReducingUtils",
  [
    "AdsAPICampaignGroupRecordUtils",
    "AdsAccountStore",
    "AdsCFCampaignDataProvider",
    "AdsCFCampaignReadStatusProvider",
    "AdsCFCampaignStateUtils",
    "AdsCFCampaignStore_DO_NOT_USE",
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
    "AdsSmartDefaultConversionLocationUtils",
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
      var a;
      (r("observeRuntimeType")(n, "AdsCFCampaignReducingUtils.reduce.action"),
        (e || (e = r("AdsDataAtom"))).waitFor(
          d.map(function (e) {
            return e.getDispatchToken();
          }),
        ));
      var i = t,
        l = r("AdsAccountStore").getSelectedAccount();
      if (!l.hasValueWithoutError()) return t;
      var s = f(n) ? [r("adsCFDefaultCampaignPricingFieldsReducer")] : [],
        u = [],
        c = r("adsCFMaybeCampaignGroupRecordSelector")();
      c &&
        !o("AdsAPICampaignGroupRecordUtils").isReachFrequency(c) &&
        (u = r("AdsCampaignPlacementMutators")
          .toJS()
          .map(function (e) {
            return function (t, n) {
              return e.reduce(t, { action: n });
            };
          }));
      var m = [].concat(u, s, [
          r("adsCFCampaignStandardReducer"),
          r("adsCFCampaignCreationReducer"),
          r("adsCFCampaignAsyncDefaultSpecReducer"),
          r("adsCFCampaignAlternativeCountriesReducer"),
          r("adsCFCampaignCustomAudienceSpecReducer"),
        ]),
        p = n;
      if (Array.isArray(n.ids) && n.ids.length === 1) {
        var _ = o("AdsCFCampaignStateUtils").unpackAggregateCampaignID(
          n.ids[0],
        );
        _.length > 1 && (p = babelHelpers.extends({}, p, { ids: _ }));
      }
      var g = {},
        h = r("adsCFCampaignDefaultSpecReducer")(t, p, i, function (e, t, n) {
          if (e.id != null) {
            var r,
              o = (r = g.byID) != null ? r : new Map();
            (o.set(e.id, { band: t, campaign: e, conversionLocation: n }),
              (g.byID = o));
          }
        }),
        y = m.reduce(function (e, t) {
          return t(e, p, i);
        }, h);
      return (
        (a = g.byID) == null ||
          a.forEach(function (e, t) {
            var n,
              r = e.band,
              a = e.campaign,
              i = e.conversionLocation,
              l = (n = y.get(t)) == null ? void 0 : n.getValue();
            l != null &&
              l.destination_type === a.destination_type &&
              (l.conversion_locations === a.conversion_locations ||
                l.conversion_locations === i) &&
              o(
                "AdsSmartDefaultConversionLocationUtils",
              ).logL28RevenueDefaultingExposure(r);
          }),
        y
      );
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
