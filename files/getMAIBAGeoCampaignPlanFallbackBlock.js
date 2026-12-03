__d(
  "getMAIBAGeoCampaignPlanFallbackBlock",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      return e.findLast(function (e) {
        var t = e.properties;
        return (
          e.type === "MAIBAContentComponentCampaignPlan" &&
          !(
            t != null &&
            typeof t == "object" &&
            !Array.isArray(t) &&
            t.why_placement === "only"
          )
        );
      });
    }
    i.default = e;
  },
  66,
);
