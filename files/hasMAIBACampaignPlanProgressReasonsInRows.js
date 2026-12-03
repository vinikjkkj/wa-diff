__d(
  "hasMAIBACampaignPlanProgressReasonsInRows",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      return (e != null ? e : []).some(function (e) {
        if (
          e.tool_name !== "campaign_plan_progress" ||
          e.tool_call_args == null ||
          !e.tool_call_args.includes("reasons_in_rows")
        )
          return !1;
        try {
          var t = JSON.parse(e.tool_call_args);
          return (
            t != null &&
            typeof t == "object" &&
            !Array.isArray(t) &&
            t.reasons_in_rows === "true"
          );
        } catch (e) {
          return !1;
        }
      });
    }
    i.default = e;
  },
  66,
);
