__d(
  "AdsReachFrequencyGraphUtils",
  [
    "cssVar",
    "AdsBuyingTypes",
    "AdsPlannerStyleUtils",
    "AdsReachFrequencyConstants",
    "AdsReachFrequencyCurveConstants",
    "AdsReachFrequencyHelper",
    "d3-old/scale/linear",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      return r("d3-old/scale/linear")().domain([0, e]);
    }
    function u(e) {
      var t =
          e[e.length - 1].y *
          o("AdsReachFrequencyConstants").Style.CURVE_Y_AXIS_SCALAR,
        n = e[0].y;
      return (
        e.forEach(function (e, t) {
          n = Math.min(n, e.y);
        }),
        r("d3-old/scale/linear")().domain([n, t])
      );
    }
    function c(e, t, n) {
      return e
        ? e.map(function (e) {
            return { data: e, pixel: { x: t(e.x), y: n(e.y) } };
          })
        : [];
    }
    function d(e, t, n, a) {
      var i,
        l,
        s,
        u = !1;
      return (
        n === r("AdsBuyingTypes").AUCTION &&
          a &&
          a.curve_upper_confidence_range &&
          a.curve_lower_confidence_range &&
          ((u = !0),
          (i = a.curve_upper_confidence_range.reach),
          (l = a.is_conversion_goal
            ? a.curve_upper_confidence_range.uniq_video_views_2s_upper
            : a.curve_upper_confidence_range.reach_upper),
          (s = a.is_conversion_goal
            ? a.curve_lower_confidence_range.uniq_video_views_2s_lower
            : a.curve_lower_confidence_range.reach_lower)),
        e.map(function (e) {
          return babelHelpers.extends({}, e, {
            $meta: e.reach < t ? { className: "shaded" } : null,
            reach_upper_bound: u
              ? o(
                  "AdsReachFrequencyHelper",
                ).getConfidenceRangeValueFromInterpolation(i, l, e.reach)
              : e.reach,
            reach_lower_bound: u
              ? o(
                  "AdsReachFrequencyHelper",
                ).getConfidenceRangeValueFromInterpolation(i, s, e.reach)
              : e.reach,
          });
        })
      );
    }
    function m(e, t, n) {
      return e.filter(function (e) {
        return e.reach >= t && e.reach <= n;
      });
    }
    function p(e) {
      return {
        line: { stroke: e, strokeDasharray: "5, 5", strokeWidth: 1 },
        "line.shaded": { stroke: e, strokeDasharray: "100000" },
        area: { fill: e, opacity: 0.1 },
        "area.shaded": { opacity: 0.5 },
        "area.interval": { fill: "#DADDE1" },
        "annotationline.selected": { stroke: e },
        annotationmarker: { fill: e },
        "annotationline.selected:drag": { stroke: e },
        "annotationline.selected:drag:reference": { stroke: e },
        "guide>line": { stroke: e, strokeDasharray: "100000" },
        "guide>point": { stroke: e, fill: e },
      };
    }
    function _(e, t) {
      var n = o("AdsReachFrequencyCurveConstants").CURVE_DEFAULT_STYLES_V2;
      if (e === o("AdsReachFrequencyConstants").DISPLAY_MODE.POWER_EDITOR) {
        var r = {
          'axis[orientation="vertical"]': { width: 54 },
          'axis[orientation="horizontal"]>axismark': { paddingTop: 20 },
          chart: { paddingTop: 30, paddingRight: 16 },
          'gridline[orientation="horizontal"]': {
            visibility: "visible",
            stroke: "#cccccc",
            strokeWidth: 0.5,
          },
          annotationmarker: {
            fill: o("AdsPlannerStyleUtils").getTheme(0).chart,
          },
          'gridline[orientation="vertical"]:last-child': {
            visibility: "visible",
          },
        };
        return babelHelpers.extends(
          {},
          n,
          o("AdsReachFrequencyCurveConstants").CURVE_CF_STYLES,
          r,
        );
      } else if (
        e === o("AdsReachFrequencyConstants").DISPLAY_MODE.RF_PLANNER &&
        t
      )
        return babelHelpers.extends({}, n, p(t), {
          chart: { backgroundColor: "transparent", padding: "20 20 16 40" },
          'gridline[orientation="horizontal"]': { visibility: "visible" },
        });
      return n;
    }
    function f(e, t, n) {
      var r = babelHelpers.extends({}, e);
      return (
        (r.barlabel = { visibility: "visible" }),
        n.forEach(function (e) {
          if (!t || e.versionID === t || n.length === 1) {
            r['bar.version[series="' + e.versionID + '"]'] = {
              fill: o("AdsPlannerStyleUtils").getTheme(e.versionIndex).chart,
            };
            var a =
              r['axis[orientation="horizontal"]>axisbucketmark:secondary'];
            a != null &&
              typeof a == "object" &&
              (r['axis[orientation="horizontal"]>axisbucketmark:secondary'] =
                babelHelpers.extends({}, a, {
                  color: o("AdsPlannerStyleUtils").getTheme(e.versionIndex)
                    .chart,
                }));
          } else
            r['bar.version[series="' + e.versionID + '"]'] = {
              fill: "#dddfe2",
            };
        }),
        r
      );
    }
    ((l.getScaleX = e),
      (l.getScaleY = u),
      (l.getDrawableCurvePoints = c),
      (l.getProcessedCurveDataForDisplay = d),
      (l.getFilteredBudgetReachCurveData = m),
      (l.getReachBudgetCurveStyles = _),
      (l.getThemedStyleForVerticalBars = f));
  },
  98,
);
