__d(
  "hasMAIBAGeoStrategyReasonsInRows",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "MAIBAContentComponentCampaignPlan",
      l = "MAIBAContentComponentToolCall";
    function s(t) {
      var n;
      if (t == null || !t.includes("reasons_in_rows")) return !1;
      var r;
      try {
        r = JSON.parse(t);
      } catch (e) {
        return !1;
      }
      var o =
        r != null && typeof r == "object"
          ? (n = r.layout) == null
            ? void 0
            : n.sections
          : null;
      return (
        Array.isArray(o) &&
        o.some(function (t) {
          return (
            Array.isArray(t == null ? void 0 : t.blocks) &&
            t.blocks.some(function (t) {
              var n = t == null ? void 0 : t.properties;
              return (
                ((t == null ? void 0 : t.type) === e ||
                  ((t == null ? void 0 : t.type) === l &&
                    (n == null ? void 0 : n.tool_name) ===
                      "campaign_plan_progress")) &&
                (n == null ? void 0 : n.reasons_in_rows) === "true"
              );
            })
          );
        })
      );
    }
    i.default = s;
  },
  66,
);
