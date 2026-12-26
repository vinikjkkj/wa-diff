__d(
  "adsInsightsPerformanceGetBreakdownsFromSectionSpec",
  ["AdsInsightsPerformanceConfig", "observeRuntimeType"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (
        (r("observeRuntimeType")(
          e,
          "adsInsightsPerformanceGetBreakdownsFromSectionSpec.default.sectionSpec",
        ),
        e.subsection !== "custom")
      ) {
        var t,
          n,
          a,
          i = o("AdsInsightsPerformanceConfig").performanceTabsByID[
            (t = e.subsection) != null ? t : ""
          ];
        return r("observeRuntimeType")(
          {
            breakdowns: (n = i.breakdowns) != null ? n : [],
            sort: (a = i.sort) != null ? a : [],
          },
          "adsInsightsPerformanceGetBreakdownsFromSectionSpec.default.return",
        );
      } else
        return r("observeRuntimeType")(
          { breakdowns: [], sort: [] },
          "adsInsightsPerformanceGetBreakdownsFromSectionSpec.default.return",
        );
    }
    l.default = e;
  },
  98,
);
