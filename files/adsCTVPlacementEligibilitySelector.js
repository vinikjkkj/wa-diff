__d(
  "adsCTVPlacementEligibilitySelector",
  [
    "AdsAccountStore",
    "LoadObject",
    "adsCTVPlacementEligibilityDataStoreThunkSelector",
    "adsCreateSelector",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          r("AdsAccountStore").getSelectedAccountID,
          r("adsCTVPlacementEligibilityDataStoreThunkSelector"),
        ],
        function (t, n) {
          return t == null || !r("gkx")("23904")
            ? r("LoadObject").withValue(null, { creatorModuleID: i.id })
            : n(t);
        },
        { name: i.id + ".adsCTVPlacementEligibilitySelector" },
      ),
      s = e;
    l.default = s;
  },
  98,
);
