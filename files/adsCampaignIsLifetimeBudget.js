__d(
  "adsCampaignIsLifetimeBudget",
  ["adsCampaignGetBudgetMode"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        r("adsCampaignGetBudgetMode")(e.daily_budget, e.lifetime_budget) ===
        "lifetime"
      );
    }
    l.default = e;
  },
  98,
);
