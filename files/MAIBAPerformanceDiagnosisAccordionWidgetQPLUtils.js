__d(
  "MAIBAPerformanceDiagnosisAccordionWidgetQPLUtils",
  ["QuickPerformanceLogger", "qpl"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("qpl")._(956830892, "3530");
    function u(t, n) {
      return {
        annotate: function (a) {
          (e || (e = r("QuickPerformanceLogger"))).markerAnnotate(t, a, {
            instanceKey: n,
          });
        },
        endFail: function () {
          (e || (e = r("QuickPerformanceLogger"))).markerEnd(t, 3, n);
        },
        endSuccess: function () {
          (e || (e = r("QuickPerformanceLogger"))).markerEnd(t, 2, n);
        },
        point: function (a) {
          (e || (e = r("QuickPerformanceLogger"))).markerPoint(t, a, {
            instanceKey: n,
          });
        },
        start: function () {
          (e || (e = r("QuickPerformanceLogger"))).markerStart(t, n);
        },
      };
    }
    function c(e, t) {
      if (e.current !== 0) {
        var n = u(s, e.current);
        n.annotate({ string: { insight_source: t } });
      }
    }
    function d(e, t, n, r, o) {
      if (e.current !== 0) {
        var a = u(s, e.current);
        (a.point("query_resolved"),
          a.annotate({
            string: { insight_status: t, ad_object_level: n },
            int: { insights_count: r },
            bool: { required_regeneration: o },
          }));
      }
    }
    function m(e, t) {
      if (e.current !== 0) {
        var n = u(s, e.current);
        n.annotate({ int: { insights_count: t } });
      }
    }
    function p(e) {
      if (e.current !== 0) {
        var t = u(s, e.current);
        (t.point("insights_rendered"), t.endSuccess());
      }
    }
    function _(e) {
      if (e.current !== 0) {
        var t = u(s, e.current);
        t.endFail();
      }
    }
    function f(t, n) {
      if (t.current !== 0) {
        var o = u(s, t.current);
        (o.annotate({
          string: {
            end_reason: "ineligible",
            insight_status: n != null ? n : "UNKNOWN",
          },
        }),
          (e || (e = r("QuickPerformanceLogger"))).markerEnd(s, 4, t.current));
      }
    }
    function g(t, n) {
      if (t.current !== 0) {
        var o = u(s, t.current);
        (o.annotate({
          string: {
            end_reason: "no_insights",
            insight_status: n != null ? n : "UNKNOWN",
          },
        }),
          (e || (e = r("QuickPerformanceLogger"))).markerEnd(s, 4, t.current));
      }
    }
    ((l.performanceSummaryLoadQPLEvent = s),
      (l.createQPLMarkerHandle = u),
      (l.qplLoadAnnotateInsightSource = c),
      (l.qplLoadMarkQueryResolved = d),
      (l.qplLoadAnnotateFinalInsightsCount = m),
      (l.qplLoadMarkInsightsRendered = p),
      (l.qplLoadMarkFailed = _),
      (l.qplLoadMarkCancelIneligible = f),
      (l.qplLoadMarkCancelNoInsights = g));
  },
  98,
);
