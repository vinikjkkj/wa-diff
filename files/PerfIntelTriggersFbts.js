__d(
  "PerfIntelTriggersFbts",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = s._(/*BTDS*/ ""),
      u = s._(/*BTDS*/ ""),
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ "");
    function f(e) {
      return s._(/*BTDS*/ "", [s._param("area", e)]);
    }
    function g(e, t) {
      return s._(/*BTDS*/ "", [s._param("metric", e), s._param("value", t)]);
    }
    ((l.PERF_INTEL_TRIGGERS_COLUMN_HEADER = e),
      (l.WHAT_TO_DO_LABEL = u),
      (l.METRIC_LABEL = c),
      (l.LAST_WEEK_LABEL = d),
      (l.THIS_WEEK_LABEL = m),
      (l.RULED_OUT_LABEL = p),
      (l.USUAL_RANGE_LABEL = _),
      (l.getWhyLabel = f),
      (l.getEvidenceNowLabel = g));
  },
  226,
);
