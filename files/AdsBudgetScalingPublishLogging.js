__d(
  "AdsBudgetScalingPublishLogging",
  ["AdsBudgetScalingLogger", "AdsDraftFragmentStore", "justknobx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "budget_scaling_extra_budget",
      s = "budget_scaling_cost_target";
    function u(e) {
      var t = Number(e);
      return Number.isFinite(t) && t > 0 ? t : null;
    }
    function c(t) {
      if (!r("justknobx")._("2590") && t != null)
        for (var n of t.toArray()) {
          var a = r("AdsDraftFragmentStore").getCached(n);
          if (a != null) {
            var i = a.ad_object_type;
            if (!(i !== "campaign" && i !== "ad_set")) {
              var l = null,
                c = null;
              for (var d of a.values)
                d.field === e
                  ? (c = u(d.new_value))
                  : d.field === s && (l = u(d.new_value));
              (c == null && l == null) ||
                o("AdsBudgetScalingLogger").logBudgetScalingPublish(
                  {
                    adAccountId: a.account_id,
                    campaignGroupId: a.parent_ad_object_id,
                    objectId: a.ad_object_id,
                    objectLevel: i,
                  },
                  c,
                );
            }
          }
        }
    }
    l.logBudgetScalingPublishOnPublish = c;
  },
  98,
);
