__d(
  "AdsRuleActiveRulesDataManager",
  ["AdsGraphAPI", "AdsRuleFields"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 1e3,
      s = function () {
        this.getActiveRulesForAdObjects = function (t, n) {
          return o("AdsGraphAPI")
            .get(i.id)
            .adaccount(t)
            .edge("active_adrules")
            .get({ fields: r("AdsRuleFields"), limit: e, selected_ids: n });
        };
      },
      u = new s();
    l.default = u;
  },
  98,
);
