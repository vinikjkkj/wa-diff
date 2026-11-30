__d(
  "adsCFMaybeCampaignGroupRecordSelector",
  [
    "AdsCFActiveCampaignGroupIDProvider",
    "AdsCFCampaignGroupRecordProvider",
    "adsCreateSelector",
    "adsStoreToSelector",
    "campaignGroupRecordThunkSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("AdsCFCampaignGroupRecordProvider").toFluxStore(),
      s = r("AdsCFActiveCampaignGroupIDProvider").toFluxSelector(),
      u = r("adsCreateSelector")(
        [s, r("campaignGroupRecordThunkSelector"), r("adsStoreToSelector")(e)],
        function (t, n, r) {
          var e = t.first(),
            o = r.get(e);
          return e != null && o != null && o.hasValue() === !0 ? n() : null;
        },
        { name: i.id },
      ),
      c = u;
    l.default = c;
  },
  98,
);
