__d(
  "PerformanceSummaryFunnelContextUtils",
  ["$InternalEnum", "AdsGuidanceTab"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum")({
        Performance: "performance",
        Actions: "actions",
        Budget: "budget",
        Creative: "creative",
        Audience: "audience",
      }),
      s = n("$InternalEnum")({
        NoObjects: "no_objects",
        AggregateAll: "aggregate_all",
        Single: "single",
        Multiple: "multiple",
      });
    function u(t) {
      return t === r("AdsGuidanceTab").ACTIONS
        ? e.Actions
        : t === r("AdsGuidanceTab").BUDGET
          ? e.Budget
          : t === r("AdsGuidanceTab").CREATIVE
            ? e.Creative
            : t === r("AdsGuidanceTab").AUDIENCE
              ? e.Audience
              : t === r("AdsGuidanceTab").PERF
                ? e.Performance
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        t,
                    );
                  })();
    }
    function c(e, t) {
      return t === 0
        ? s.NoObjects
        : e === 0
          ? s.AggregateAll
          : e === 1
            ? s.Single
            : s.Multiple;
    }
    ((l.PerformanceSummaryPane = e),
      (l.PerformanceSummarySelectionMode = s),
      (l.getPerformanceSummaryPane = u),
      (l.getPerformanceSummarySelectionMode = c));
  },
  98,
);
