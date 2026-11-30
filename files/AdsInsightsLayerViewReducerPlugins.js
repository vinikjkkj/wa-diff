__d(
  "AdsInsightsLayerViewReducerPlugins",
  ["AdsInsightsLayerCategory"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            layers: t.layers.set(
              r("AdsInsightsLayerCategory").INSIGHTS_EXPORT_MENU_IN_REPORTING,
              !0,
            ),
          });
        },
      },
      s = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            layers: t.layers.set(
              r("AdsInsightsLayerCategory").INSIGHTS_EXPORT_MENU_IN_REPORTING,
              n.shown,
            ),
          });
        },
      },
      u = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            layers: t.layers.set(
              r("AdsInsightsLayerCategory").COLUMN_SET_EDITOR,
              n.shown,
            ),
          });
        },
      },
      c = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            layers: t.layers.set(
              r("AdsInsightsLayerCategory").INSIGHTS_EXPORT_DIALOG,
              n.shown,
            ),
            options: n.options,
          });
        },
      },
      d = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            layers: t.layers.set(
              r("AdsInsightsLayerCategory").SHARE_LINK_DIALOG,
              n.shown,
            ),
          });
        },
      },
      m = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            layers: t.layers.set(
              r("AdsInsightsLayerCategory").SHARE_QUICK_VIEW_DIALOG,
              n.shown,
            ),
          });
        },
      },
      p = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            layers: t.layers.set(
              r("AdsInsightsLayerCategory").SCHEDULE_REPORT_DIALOG,
              n.shown,
            ),
          });
        },
      };
    ((l.showExportMenu = e),
      (l.toggleExportMenu = s),
      (l.toggleColumnSetEditor = u),
      (l.toggleExportDialog = c),
      (l.toggleShareLinkDialog = d),
      (l.toggleQuickViewShareDialog = m),
      (l.toggleScheduleReportDialog = p));
  },
  98,
);
