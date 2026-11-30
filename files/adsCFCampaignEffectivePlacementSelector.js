__d(
  "adsCFCampaignEffectivePlacementSelector",
  [
    "AdsAccountStore",
    "AdsPlacementStoreUtils",
    "adsCFCampaignGroupLoadObjectSelector",
    "adsCFRawCampaignStateSelector",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsMarketingMessagesHighTrustSelector",
    "cr:11285",
    "immutable",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [
        r("AdsAccountStore").getSelectedAccount,
        r("adsCFRawCampaignStateSelector"),
        r("adsCFCampaignGroupLoadObjectSelector"),
        r("adsMarketingMessagesHighTrustSelector"),
      ].concat(
        n("cr:11285") != null ? [n("cr:11285").placementExclusionSelector] : [],
      ),
      s = r("adsCreateStoreSelector")(
        function (t) {
          return e.flatMap(function (e) {
            return e.getStores(t);
          });
        },
        function (t) {
          var e = r("AdsAccountStore").getSelectedAccount(t),
            o = r("adsCFRawCampaignStateSelector")(t),
            a = r("adsCFCampaignGroupLoadObjectSelector")(t),
            i =
              n("cr:11285") != null
                ? n("cr:11285").placementExclusionSelector(t)
                : void 0;
          return {
            accountLoadObject: e,
            accountPlacementExclusions: i,
            campaignState: o,
            isBusinessHighTrustForMM: r(
              "adsMarketingMessagesHighTrustSelector",
            )(t).getValue(),
            selectedCampaignGroupLoadObject: a,
          };
        },
        {
          isGetStoresPure: e.every(function (e) {
            return e.isGetStoresPure;
          }),
          name: i.id + ".adsCFCampaignPlacementDependencyStoreSelector",
        },
      ),
      u = r("adsCreateSelector")(
        [s],
        function (t) {
          var e = t.accountLoadObject,
            n = t.accountPlacementExclusions,
            a = t.campaignState,
            i = t.isBusinessHighTrustForMM,
            l = t.selectedCampaignGroupLoadObject,
            s = n != null && n.length > 0 ? n : void 0;
          return a.map(function (t, n) {
            var u = function (t) {
              return [r("nullthrows")(a.get(t)), l];
            };
            return o(
              "AdsPlacementStoreUtils",
            ).placementDependencyDataToDependency(
              babelHelpers.extends(
                {},
                o("AdsPlacementStoreUtils").getPlacementDependencyData(e, n, u),
                { accountPlacementExclusions: s, isBusinessHighTrustForMM: i },
              ),
            );
          });
        },
        {
          equal: function (t, n) {
            return r("immutable").is(t, n);
          },
          name: i.id + ".adsCFCampaignPlacementDependencySelector",
        },
      ),
      c = r("adsCreateSelector")(
        [u],
        function (t) {
          return t.map(function (e) {
            return o(
              "AdsPlacementStoreUtils",
            ).getPlacementSpecLoadObjectFromDependency(e);
          });
        },
        { name: i.id },
      ),
      d = c;
    l.default = d;
  },
  98,
);
