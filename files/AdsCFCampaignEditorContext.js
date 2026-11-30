__d(
  "AdsCFCampaignEditorContext",
  [
    "AdsCFCampaignContext",
    "AdsUEditorContextFactory",
    "adsCFActiveCampaignIDSelector",
    "adsCreateSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [r("adsCFActiveCampaignIDSelector")],
        function (t) {
          return t.ids.toArray();
        },
        { name: i.id + ".selectedCampaignIDsSelector" },
      ),
      s = o("AdsUEditorContextFactory").getForIDsSelector(
        r("AdsCFCampaignContext"),
        e,
        i.id,
      ),
      u = s;
    l.default = u;
  },
  98,
);
