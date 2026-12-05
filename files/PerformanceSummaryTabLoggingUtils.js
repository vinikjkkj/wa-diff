__d(
  "PerformanceSummaryTabLoggingUtils",
  ["AdsInterfacesLogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n;
      r("AdsInterfacesLogger").log({
        eventName: "ads_performance_summary_selected_tab",
        eventCategory: "user_action",
        data: ((n = {}), (n.selected_pane = e), (n.object_level = t), n),
      });
    }
    l.logPerformanceSummarySelectedTab = e;
  },
  98,
);
