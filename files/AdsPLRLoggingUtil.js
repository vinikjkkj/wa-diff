__d(
  "AdsPLRLoggingUtil",
  ["ProductLevelReportingEventsLoggerFalcoEvent", "hyperionUtil"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {};
    function u(e) {
      e == null ? delete s.ui_version : (s.ui_version = e);
    }
    function c(e) {
      s.visible_tab = e;
    }
    function d() {
      (delete s.ui_version, delete s.visible_tab);
    }
    function m(t) {
      var n = babelHelpers.extends({}, s);
      r("ProductLevelReportingEventsLoggerFalcoEvent").log(function () {
        var r = t(),
          a = babelHelpers.extends({}, r, {
            browser_session_id: (e || (e = o("hyperionUtil"))).ClientSessionID,
          });
        return Object.keys(n).length === 0
          ? a
          : babelHelpers.extends({}, a, {
              action_data: babelHelpers.extends({}, n, r.action_data),
            });
      });
    }
    function p(e) {
      m(function () {
        var t;
        return {
          ad_account_id: e.adAccountID,
          event_severity: "error",
          event: "ui_plr_table_call_pagination_api_error",
          time_range: e.timeRange,
          report_run_id: e.reportRunID,
          stacktrace: e.error.stack,
          debug_message:
            "table_row_cursor: " +
            String(e.tableRowCursor) +
            " | " +
            ((t = e.error.message) != null ? t : ""),
          action_data: { breakdown: e.breakdown },
        };
      });
    }
    ((l.updatePLRPageLoggingUIVersion = u),
      (l.updatePLRPageLoggingVisibleTab = c),
      (l.clearPLRPageLoggingContext = d),
      (l.logPLREvent = m),
      (l.logPLRTablePaginationError = p));
  },
  98,
);
