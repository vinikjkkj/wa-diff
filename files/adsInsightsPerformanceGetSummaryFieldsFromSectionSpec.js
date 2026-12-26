__d(
  "adsInsightsPerformanceGetSummaryFieldsFromSectionSpec",
  [
    "AdsInsightsPerformanceConfig",
    "AdsInsightsPerformanceMetricsUtils",
    "flatMapArray",
    "nullthrows",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (
        (r("observeRuntimeType")(
          e,
          "adsInsightsPerformanceGetSummaryFieldsFromSectionSpec.default.sectionSpec",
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
          (t = n.summaryFields) != null ? t : [],
          "adsInsightsPerformanceGetSummaryFieldsFromSectionSpec.default.return",
        );
      } else
        return r("observeRuntimeType")(
          r("flatMapArray")(r("nullthrows")(e.metrics), function (e) {
            return o("AdsInsightsPerformanceMetricsUtils").getConfig(e)
              .summaryFields;
          }),
          "adsInsightsPerformanceGetSummaryFieldsFromSectionSpec.default.return",
        );
    }
    l.default = e;
  },
  98,
);
