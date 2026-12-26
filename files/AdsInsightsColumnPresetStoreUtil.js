__d(
  "AdsInsightsColumnPresetStoreUtil",
  [
    "invariant",
    "AdsAccountStore",
    "AdsInsightsAttributionWindows",
    "AdsInsightsColumn",
    "AdsInsightsColumnPresetUtil",
    "AdsInsightsFieldDescriptor",
    "AdsMgmtColumn",
    "AdsMgmtColumnCategoriesCanSeeUtils",
    "AdsMgmtColumnPresetStoreWrapper",
    "AdsReportBuilderCompareAttributionWindowUtils",
    "adsReportBuilderFilterExistingCustomMetricColumns",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t, n) {
      var a,
        i = e.preset,
        l,
        u;
      if (r("isTruthy")(i) && o("AdsInsightsColumnPresetUtil").isBuiltinID(i)) {
        var c = r("AdsMgmtColumnPresetStoreWrapper").getBuiltin(i);
        ((u = c.specializeColumnIDs()),
          (l = o("AdsInsightsAttributionWindows").getDefaultWindows()));
      } else if (r("isTruthy")(i)) {
        var d = r("AdsMgmtColumnPresetStoreWrapper").getOrNull(i, t);
        d != null
          ? ((l = d.attributionWindows), (u = d.columnIDs))
          : ((u = []), (l = []));
      } else
        ((l = e.attributionWindows),
          (u = e.ids),
          u || s(0, 4528),
          l || s(0, 4529));
      u = r("adsReportBuilderFilterExistingCustomMetricColumns")(
        u,
        function (e) {
          return o("AdsInsightsFieldDescriptor").get(e).customMetricID;
        },
      );
      var m =
        (a = r("AdsAccountStore").getSelectedAccount().getValue()) != null
          ? a
          : null;
      return (
        o("AdsMgmtColumnCategoriesCanSeeUtils").canSeeMonitorFlagColumn(m) ||
          (u = u.filter(function (e) {
            return e !== r("AdsMgmtColumn").MONITOR_FLAG;
          })),
        o(
          "AdsMgmtColumnCategoriesCanSeeUtils",
        ).canSeePerfIntelTriggersColumn() ||
          (u = u.filter(function (e) {
            return e !== r("AdsInsightsColumn").PERF_INTEL_TRIGGER;
          })),
        {
          ids: u,
          attributionWindows: o(
            "AdsReportBuilderCompareAttributionWindowUtils",
          ).getAttributionWindowsIfCAWIsOn(n, l),
        }
      );
    }
    e.stores = [].concat(r("AdsMgmtColumnPresetStoreWrapper").getStores(), [
      r("AdsAccountStore"),
    ]);
    var u = { resolve: e },
      c = u;
    l.default = c;
  },
  98,
);
