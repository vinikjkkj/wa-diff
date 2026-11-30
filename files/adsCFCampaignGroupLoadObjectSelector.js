__d(
  "adsCFCampaignGroupLoadObjectSelector",
  [
    "AdsCFActiveCampaignGroupIDProvider",
    "AdsCFCampaignGroupRecordProvider",
    "adsCreateSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("AdsCFActiveCampaignGroupIDProvider").toFluxSelector(),
      s = r("AdsCFCampaignGroupRecordProvider").toFluxSelector(),
      u = r("adsCreateSelector")(
        [s, e],
        function (t, n) {
          return t.get(n.first());
        },
        { name: i.id },
      ),
      c = u;
    l.default = c;
  },
  98,
);
