__d(
  "adsInsightsPerformanceGetMetricsFromSectionSpec",
  ["invariant", "AdsInsightsPerformanceConfig", "observeRuntimeType"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      if (
        (r("observeRuntimeType")(
          e,
          "adsInsightsPerformanceGetMetricsFromSectionSpec.default.sectionSpec",
        ),
        e.subsection != null &&
          e.subsection !== "" &&
          e.subsection !== "custom")
      ) {
        var t,
          n = o("AdsInsightsPerformanceConfig").performanceTabsByID[
            e.subsection
          ];
        return r("observeRuntimeType")(
          (t = n.metrics) != null ? t : [],
          "adsInsightsPerformanceGetMetricsFromSectionSpec.default.return",
        );
      } else
        return (
          e.metrics || s(0, 200923),
          r("observeRuntimeType")(
            e.metrics,
            "adsInsightsPerformanceGetMetricsFromSectionSpec.default.return",
          )
        );
    }
    l.default = e;
  },
  98,
);
