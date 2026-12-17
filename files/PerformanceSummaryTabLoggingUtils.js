__d(
  "PerformanceSummaryTabLoggingUtils",
  ["AdsInterfacesLogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var o;
      r("AdsInterfacesLogger").log({
        eventName: "ads_performance_summary_selected_tab",
        eventCategory: "user_action",
        data:
          ((o = {}),
          (o.selected_pane = e),
          (o.object_level = t),
          (o.source = n),
          o),
      });
    }
    l.logPerformanceSummarySelectedTab = e;
  },
  98,
);
