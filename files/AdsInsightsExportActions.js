__d(
  "AdsInsightsExportActions",
  [
    "AdsInsightsExportCancelAction",
    "AdsInsightsShowExportMenuAction",
    "AdsInsightsViewAction",
    "AdsReportBuilderRedirect",
    "JSResource",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      r("AdsInsightsExportCancelAction").dispatch(
        { data: { export: e } },
        { line: "25", module: "AdsInsightsExportActions.js", moduleID: i.id },
      );
    }
    function s(e) {
      o("AdsInsightsViewAction").toggleExportDialog(!0, e);
    }
    function u(e, t, n) {
      o("AdsReportBuilderRedirect").redirectToAdsReporting(e, t, n);
    }
    function c() {
      o("AdsInsightsViewAction").toggleShareLinkDialog(!0);
    }
    function d() {
      o("AdsInsightsViewAction").toggleScheduleReportDialog(!0);
    }
    function m(e, t, n, o, a, l, s, u, c) {
      r("JSResource").loadAll(
        [
          r("JSResource")("AdsInsightsReportAction").__setRef(
            "AdsInsightsExportActions",
          ),
        ],
        function (d) {
          (d.exportView(e, t, {
            format: n != null ? n : "csv",
            includeSummary: o,
            name: a,
            includeDeleted: l,
            timezoneID: s,
            allowExportComparison: u,
            useUnifiedAttributionSetting: c,
          }),
            r("AdsInsightsShowExportMenuAction").dispatch(
              {},
              {
                line: "75",
                module: "AdsInsightsExportActions.js",
                moduleID: i.id,
              },
            ));
        },
      );
    }
    ((l.onCancelExport = e),
      (l.onExportViewClick = s),
      (l.exportReportBuilder = u),
      (l.onShareLinkClick = c),
      (l.onScheduleReportClick = d),
      (l.exportReportFromView = m));
  },
  98,
);
