__d(
  "AdsPEFluxStatsSetStatRangeReducerPlugin",
  [
    "AdsAccountSettingsIdProvider",
    "AdsAccountStore",
    "AdsDataAtom",
    "AdsSelectorUtils",
    "AdsUserSettingsDataManager",
    "Laminar",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = {
        reduce: o("Laminar").withFluxSelectors(
          {
            userSettingsID: r("AdsAccountSettingsIdProvider").toFluxSelector(),
          },
          function (t, n, a) {
            var i = a.userSettingsID;
            return (
              i != null &&
                ((s || (s = r("AdsDataAtom"))).waitFor(
                  (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens([
                    r("AdsAccountStore").getTimezoneID,
                  ]),
                ),
                r("AdsUserSettingsDataManager").setSelectedStatRange(
                  i,
                  n.rangeType,
                  n.statRange,
                  n.comparisonTimeRange,
                  n.comparePreset,
                  r("AdsAccountStore").getTimezoneID(),
                )),
              t
            );
          },
        ),
      },
      c = u;
    l.default = c;
  },
  98,
);
