__d(
  "AdsValidOptimizationSubEventsSelector",
  [
    "AdsAccountStore",
    "AdsValidOptimizationSubEventsDataProvider",
    "adsCreateSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          r("AdsValidOptimizationSubEventsDataProvider").toFluxSelector(),
          r("AdsAccountStore").getSelectedAccountID,
        ],
        function (t, n) {
          return n == null ? null : t.get(n).getValue();
        },
        { name: i.id + ".validOptimizationSubEventsSelector" },
      ),
      s = e;
    l.default = s;
  },
  98,
);
