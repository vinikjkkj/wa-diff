__d(
  "adsCFGetSavedAudience_HACK",
  ["AdsDataAtom", "AdsLoadStateUtils_LEGACY", "AdsSavedAudienceProvider"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("AdsSavedAudienceProvider").toFluxStore();
    function u(t) {
      return (
        (e || (e = r("AdsDataAtom"))).isDispatching() &&
          (e || (e = r("AdsDataAtom"))).waitFor([s.getDispatchToken()]),
        o("AdsLoadStateUtils_LEGACY").fromLoadObjectTreatEmptyAsLoading(
          s.getState().get(t),
        )
      );
    }
    l.default = u;
  },
  98,
);
