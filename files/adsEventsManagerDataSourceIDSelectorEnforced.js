__d(
  "adsEventsManagerDataSourceIDSelectorEnforced",
  [
    "AdsEventsManagerURLProvider",
    "AdsMgmtPixelIDProvider",
    "adsCreateSelector",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("AdsEventsManagerURLProvider").toFluxSelector(),
      s = r("AdsMgmtPixelIDProvider").toFluxSelector(),
      u = r("adsCreateSelector")(
        [e, s],
        function (t, n) {
          var e,
            o,
            a = n.pixelID,
            i =
              (e = (o = t.params.dataSourceID) != null ? o : a) != null
                ? e
                : t.params.pixelID;
          return r("nullthrows")(
            i,
            "dataSourceID, pixelID or pixelID from params cannot be null",
          );
        },
        { name: i.id + ".adsEventsManagerDataSourceIDSelectorEnforced" },
      ),
      c = u;
    l.default = c;
  },
  98,
);
