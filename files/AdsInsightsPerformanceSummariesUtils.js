__d(
  "AdsInsightsPerformanceSummariesUtils",
  ["AdsInsightsPerformanceSummaryConfig", "observeRuntimeType"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = function (t) {
        r("observeRuntimeType")(
          t,
          "AdsInsightsPerformanceSummariesUtils.getDescriptor.metric",
        );
        var e = /^(\w+)\((\w+)\)$/.exec(t);
        return r("observeRuntimeType")(
          e ? { reducer: e[1], field: e[2] } : { field: t },
          "AdsInsightsPerformanceSummariesUtils.getDescriptor.return",
        );
      },
      s = {},
      u = function (t) {
        return (
          r("observeRuntimeType")(
            t,
            "AdsInsightsPerformanceSummariesUtils.getConfig.metric",
          ),
          s[t] ||
            (s[t] = o("AdsInsightsPerformanceSummaryConfig").buildConfig(t)),
          r("observeRuntimeType")(
            s[t],
            "AdsInsightsPerformanceSummariesUtils.getConfig.return",
          )
        );
      };
    ((l.getDescriptor = e),
      (l.getConfig = u),
      (l.average = o("AdsInsightsPerformanceSummaryConfig").average));
  },
  98,
);
