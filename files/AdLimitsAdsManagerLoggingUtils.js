__d(
  "AdLimitsAdsManagerLoggingUtils",
  ["AdLimitsAdsManagerFalcoEvent", "AdLimitsSharedLoggingUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.accountID,
        n = e.checkResults,
        o = e.clickedButton,
        a = e.component,
        i = e.eventName,
        l = e.hostID,
        s = e.pageIDs;
      r("AdLimitsAdsManagerFalcoEvent").log(function () {
        return {
          ad_account_id: t,
          clicked_button: o,
          event_name: i,
          page_ids: s,
          check_results: n,
          component: a,
          host_id: l,
        };
      });
    }
    function s(e) {
      return e.map(function (e) {
        return e != null
          ? o("AdLimitsSharedLoggingUtils").mapLoggingLimitStatusType(e)
          : null;
      });
    }
    ((l.log = e), (l.getAdLimitLoggingStatuses = s));
  },
  98,
);
