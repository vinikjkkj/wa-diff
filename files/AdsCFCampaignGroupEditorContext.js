__d(
  "AdsCFCampaignGroupEditorContext",
  [
    "AdsCFActiveCampaignGroupIDProvider",
    "AdsCFCampaignGroupContext",
    "AdsUEditorContextFactory",
    "adsCreateSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [r("AdsCFActiveCampaignGroupIDProvider").toFluxSelector()],
        function (t) {
          return t.toArray();
        },
        { name: i.id + ".selectedCampaignGroupIDsSelector" },
      ),
      s = o("AdsUEditorContextFactory").getForIDsSelector(
        r("AdsCFCampaignGroupContext"),
        e,
        i.id,
      ),
      u = s;
    l.default = u;
  },
  98,
);
