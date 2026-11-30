__d(
  "adsSignalsAdAccountWebAppMCMEConversionsStatsSelector",
  [
    "AdsAccountStore",
    "LoadObject",
    "SignalsAdAccountWebAppMCMEConversionsStatsDataProvider",
    "adsCreateSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r(
        "SignalsAdAccountWebAppMCMEConversionsStatsDataProvider",
      ).toFluxSelector(),
      s = r("adsCreateSelector")(
        [e, r("AdsAccountStore").getSelectedAccountID],
        function (t, n) {
          var e = n;
          return e == null
            ? r("LoadObject").withValue({}, { creatorModuleID: i.id })
            : t.get(e);
        },
        {
          name: i.id + ".adsSignalsAdAccountWebAppMCMEConversionsStatsSelector",
        },
      ),
      u = s;
    l.default = u;
  },
  98,
);
