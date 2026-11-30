__d(
  "adsCFCampaignURLParamsCustomAudiencesSelector",
  ["AdsCFCampaignURLParamsProvider", "adsCreateSelector", "immutable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [r("AdsCFCampaignURLParamsProvider").toFluxSelector()],
        function (t) {
          return r("immutable").List(t.customAudiences);
        },
        { name: i.id },
      ),
      s = e;
    l.default = s;
  },
  98,
);
