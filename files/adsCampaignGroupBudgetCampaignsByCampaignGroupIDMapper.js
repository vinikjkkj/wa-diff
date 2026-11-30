__d(
  "adsCampaignGroupBudgetCampaignsByCampaignGroupIDMapper",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t) {
      var n = {},
        r = new Map();
      return (
        t.forEach(function (e) {
          var t = e == null ? void 0 : e.campaign_id;
          t != null && (t in n ? n[t].push(e) : (n[t] = [e]));
        }),
        e.forEach(function (e) {
          e in n ? r.set(e, n[e]) : r.set(e, []);
        }),
        r
      );
    }
    i.default = e;
  },
  66,
);
