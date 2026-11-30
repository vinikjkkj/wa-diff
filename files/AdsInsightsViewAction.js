__d(
  "AdsInsightsViewAction",
  [
    "AdsInsightsSetExportDialogAction",
    "AdsInsightsShowExportMenuAction",
    "AdsInsightsToggleChartTimeRangeSelectorPopoverAction",
    "AdsInsightsToggleExportDialogAction",
    "AdsInsightsToggleExportMenuAction",
    "AdsInsightsTogglePETimeRangeComprisonAction",
    "AdsInsightsToggleQuickViewShareDialogAction",
    "AdsInsightsToggleScheduleReportDialogAction",
    "AdsInsightsToggleShareLinkDialogAction",
    "AdsInsightsToggleSummaryBreakdownAction",
    "AdsInsightsToggleTimeRangeSelectorPopoverAction",
    "AdsInterfacesLogger",
    "AdsPEFluxStatsSetStatRangeAction",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      r("AdsInsightsToggleTimeRangeSelectorPopoverAction").dispatch(
        { shown: e },
        { line: "40", module: "AdsInsightsViewAction.js", moduleID: i.id },
      );
    }
    function s(e, t, n) {
      if ((t === void 0 && (t = !1), t)) {
        var o;
        r("AdsInterfacesLogger").log({
          eventName: "ads_manager_date_time_picker_open",
          data: ((o = {}), (o.event_source = n), o),
        });
      }
      r("AdsInsightsToggleChartTimeRangeSelectorPopoverAction").dispatch(
        { shown: e },
        { line: "59", module: "AdsInsightsViewAction.js", moduleID: i.id },
      );
    }
    function u(e) {
      r("AdsInsightsToggleQuickViewShareDialogAction").dispatch(
        { shown: e },
        { line: "65", module: "AdsInsightsViewAction.js", moduleID: i.id },
      );
    }
    function c() {
      r("AdsInsightsShowExportMenuAction").dispatch(
        {},
        { line: "71", module: "AdsInsightsViewAction.js", moduleID: i.id },
      );
    }
    function d(e) {
      r("AdsInsightsToggleExportMenuAction").dispatch(
        { shown: e },
        { line: "75", module: "AdsInsightsViewAction.js", moduleID: i.id },
      );
    }
    function m(e, t) {
      r("AdsInsightsSetExportDialogAction").dispatch(
        { dialog: e, logData: { source: t } },
        { line: "84", module: "AdsInsightsViewAction.js", moduleID: i.id },
      );
    }
    function p(e) {
      r("AdsInsightsToggleSummaryBreakdownAction").dispatch(
        { show: e },
        { line: "94", module: "AdsInsightsViewAction.js", moduleID: i.id },
      );
    }
    function _(e, t) {
      r("AdsInsightsToggleExportDialogAction").dispatch(
        { shown: e, options: t },
        { line: "105", module: "AdsInsightsViewAction.js", moduleID: i.id },
      );
    }
    function f(e) {
      r("AdsInsightsToggleShareLinkDialogAction").dispatch(
        { shown: e },
        { line: "112", module: "AdsInsightsViewAction.js", moduleID: i.id },
      );
    }
    function g(e) {
      r("AdsInsightsToggleScheduleReportDialogAction").dispatch(
        { shown: e },
        { line: "118", module: "AdsInsightsViewAction.js", moduleID: i.id },
      );
    }
    function h(e, t, n, o, a, l) {
      var s;
      r("AdsPEFluxStatsSetStatRangeAction").dispatch(
        {
          rangeType: e,
          statRange: t,
          comparisonTimeRange: n,
          comparePreset: o,
          logData:
            ((s = {}),
            (s.time_since_load = a),
            (s.source = JSON.stringify({ isSidePanelOpen: l })),
            s),
        },
        { line: "131", module: "AdsInsightsViewAction.js", moduleID: i.id },
      );
    }
    function y(e, t) {
      var n;
      (r("AdsInterfacesLogger").log({
        eventName: "ads_manager_date_time_picker_compare",
        data: ((n = {}), (n.status = e), (n.view_surface = t), n),
      }),
        r("AdsInsightsTogglePETimeRangeComprisonAction").dispatch(
          { show: e },
          { line: "159", module: "AdsInsightsViewAction.js", moduleID: i.id },
        ));
    }
    ((l.toggleTimeRangeSelectorPopover = e),
      (l.toggleChartTimeRangeSelectorPopover = s),
      (l.toggleShareQuickViewDialog = u),
      (l.showExportMenu = c),
      (l.toggleExportMenu = d),
      (l.setExportDialog = m),
      (l.toggleSummaryBreakdown = p),
      (l.toggleExportDialog = _),
      (l.toggleShareLinkDialog = f),
      (l.toggleScheduleReportDialog = g),
      (l.setTableStatRange = h),
      (l.toggleTimeRangeComparisonButton = y));
  },
  98,
);
