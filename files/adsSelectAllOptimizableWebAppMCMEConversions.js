__d(
  "adsSelectAllOptimizableWebAppMCMEConversions",
  [
    "AdsLoadObjectUtils",
    "LoadObject",
    "SignalsOptimizableWebAppMCMEConversion",
    "adsCreateSelector",
    "adsSignalsAdAccountWebAppMCMEConversionsStatsSelector",
    "adsSignalsOptimizableAdAccountWebAppMCMEConversionsSelector",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          r("adsSignalsOptimizableAdAccountWebAppMCMEConversionsSelector"),
          r("adsSignalsAdAccountWebAppMCMEConversionsStatsSelector"),
        ],
        function (t, n) {
          var e = o("AdsLoadObjectUtils").all([t, n]);
          if (e.isLoadingOrEmpty() || e.hasError())
            return r("LoadObject").withValue(r("immutable").Map(), {
              creatorModuleID: i.id,
            });
          var a = t.getValueEnforcing(),
            l = n.getValueEnforcing(),
            s = r("immutable").Map(
              a.map(function (e) {
                return [
                  e.id,
                  o(
                    "SignalsOptimizableWebAppMCMEConversion",
                  ).fromSignalsWebAppMCMEConversionData(e, l),
                ];
              }),
            );
          return r("LoadObject").withValue(s, { creatorModuleID: i.id });
        },
        { name: i.id + ".adsSelectAllOptimizableWebAppMCMEConversions" },
      ),
      s = e;
    l.default = s;
  },
  98,
);
