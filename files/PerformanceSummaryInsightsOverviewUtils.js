__d(
  "PerformanceSummaryInsightsOverviewUtils",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = 3,
      u = s._(/*BTDS*/ ""),
      c = s._(/*BTDS*/ ""),
      d = function (n) {
        return s._(/*BTDS*/ "", [
          s._param("Number of selected metrics", n.length, [0, n.length]),
          s._param("Possible amount of metrics selectable", e, [0, e]),
        ]);
      },
      m = s._(/*BTDS*/ "", [s._param("amount", e, [0, e])]),
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ "");
    ((l.MAX_SELECTED = e),
      (l.label = u),
      (l.CUSTOMIZE_CHART_LABEL = c),
      (l.numOfSelectedMetrics = d),
      (l.dropdownHeader = m),
      (l.customizeButton = p),
      (l.customizeTooltipContent = _));
  },
  226,
);
