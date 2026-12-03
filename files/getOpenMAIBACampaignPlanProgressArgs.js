__d(
  "getOpenMAIBACampaignPlanProgressArgs",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "campaign_plan_progress";
    function l(t, n) {
      n === void 0 && (n = !1);
      for (var r = t != null ? t : [], o = r.length - 1; o >= 0; o--) {
        var a = r[o];
        if (a.tool_name === e) {
          var i = a.tool_call_args;
          return (a.is_completed === !0 && !n) || i == null || i === ""
            ? null
            : i;
        }
      }
      return null;
    }
    i.default = l;
  },
  66,
);
