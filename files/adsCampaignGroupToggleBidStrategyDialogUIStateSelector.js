__d(
  "adsCampaignGroupToggleBidStrategyDialogUIStateSelector",
  [
    "AdsCampaignGroupToggleBidStrategyDialogUIDataProvider",
    "adsCreateSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          r(
            "AdsCampaignGroupToggleBidStrategyDialogUIDataProvider",
          ).toFluxSelector(),
        ],
        function (t) {
          return t.toObject();
        },
        {
          name:
            i.id + ".adsCampaignGroupToggleBidStrategyDialogUIStateSelector",
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
