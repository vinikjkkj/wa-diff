__d(
  "AdsCFCampaignDataReducerUtils",
  [
    "AdsCFCampaignContext",
    "AdsCFCampaignReducingUtils",
    "AdsDataAtom",
    "AdsPageTransitionActionFlux",
    "AdsSelectorUtils",
    "AdsUEditorContextFactory",
    "AdsUEditorHostIDs",
    "adsCFIsCreationActiveSelector",
    "mapObject",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = {
        callReduce: function (n, a, l, c) {
          (u || (u = r("AdsDataAtom"))).waitFor(
            (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens([
              r("adsCFIsCreationActiveSelector"),
            ]),
          );
          var t = a;
          if (
            !r("adsCFIsCreationActiveSelector")() &&
            l.type !== o("AdsPageTransitionActionFlux").actionType &&
            !l.isCampaignStructureAction
          )
            return t;
          if (l.hostID === r("AdsUEditorHostIDs").CREATION) {
            var d = o("AdsUEditorContextFactory").getForIDs(
              r("AdsCFCampaignContext"),
              l.campaignIDs || [],
              i.id,
            );
            (o("AdsCFCampaignReducingUtils").waitForAndFilterCFL2Selector(
              d,
              Object.values(c),
            ),
              (t = n(
                t,
                l,
                (s || (s = r("mapObject")))(c, function (e) {
                  return e(d);
                }),
              )));
          }
          return o("AdsCFCampaignReducingUtils").reduce(t, l);
        },
      },
      d = c;
    l.default = d;
  },
  98,
);
