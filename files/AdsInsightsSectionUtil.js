__d(
  "AdsInsightsSectionUtil",
  [
    "cssVar",
    "invariant",
    "AdsInsightsMetricsUtils",
    "AdsInsightsPerformanceMetricsUtils",
    "AdsInsightsSections",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e = parseInt("990", 10),
      c = 12;
    function d(e, t) {
      if (
        (r("observeRuntimeType")(
          t,
          "AdsInsightsSectionUtil.sanitizeSectionSpec.baseSpec",
        ),
        e.section != null &&
          e.section != "" &&
          !o("AdsInsightsSections").isValid(e.section))
      )
        return r("observeRuntimeType")(
          {
            sectionSpec: t,
            errors: [{ message: "Invalid section", value: e.section }],
          },
          "AdsInsightsSectionUtil.sanitizeSectionSpec.return",
        );
      var n = [],
        a = e.section != null && e.section != "" ? e.section : t.section,
        i = t;
      a != t.section && (i = o("AdsInsightsSections").getDefaultForSection(a));
      var l;
      e.subsection != null &&
      e.subsection != "" &&
      o("AdsInsightsSections").isValidSubsection(a, e.subsection)
        ? (l = e.subsection)
        : (e.section != null &&
            e.section != "" &&
            n.push({ message: "Invalid subsection", value: e.subsection }),
          (l = i.subsection));
      var s = function (t) {
          return (
            t.length === 2 &&
            t.every(function (e) {
              return m(a, e);
            })
          );
        },
        u;
      e.metrics && s(e.metrics)
        ? (u = e.metrics)
        : (e.metrics &&
            n.push({ message: "Invalid metrics", value: e.metrics }),
          (u = i.metrics));
      var c = { metrics: u, section: a, subsection: l };
      return r("observeRuntimeType")(
        { sectionSpec: c, errors: n },
        "AdsInsightsSectionUtil.sanitizeSectionSpec.return",
      );
    }
    function m(e, t) {
      switch (e) {
        case "performance":
          return o("AdsInsightsPerformanceMetricsUtils").isValid(t);
        case "pacing":
        case "audience":
        case "placement":
          return o("AdsInsightsMetricsUtils").isValid(t);
        default:
          u(0, 1356, e);
      }
    }
    function p(e, t) {
      switch (
        (r("observeRuntimeType")(
          e,
          "AdsInsightsSectionUtil.hasMetrics.section",
        ),
        r("observeRuntimeType")(
          t,
          "AdsInsightsSectionUtil.hasMetrics.subsection",
        ),
        e)
      ) {
        case "performance":
          return r("observeRuntimeType")(
            t === "custom",
            "AdsInsightsSectionUtil.hasMetrics.return",
          );
        case "pacing":
        case "audience":
        case "placement":
          return r("observeRuntimeType")(
            !0,
            "AdsInsightsSectionUtil.hasMetrics.return",
          );
        default:
          u(0, 1356, e);
      }
    }
    function _() {
      return r("observeRuntimeType")(
        e - 2 * c,
        "AdsInsightsSectionUtil.getSectionWidth.return",
      );
    }
    ((l.sanitizeSectionSpec = d), (l.hasMetrics = p), (l.getSectionWidth = _));
  },
  98,
);
