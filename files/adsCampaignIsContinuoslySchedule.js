__d(
  "adsCampaignIsContinuoslySchedule",
  ["adsCampaignIsLifetimeBudget"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return r("adsCampaignIsLifetimeBudget")(e) ? !1 : !e.end_time;
    }
    l.default = e;
  },
  98,
);
