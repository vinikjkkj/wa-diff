__d(
  "AdsInsightsTableUserSettingsReducerPlugins",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            isSummaryBreakdownOpen:
              n.show != null ? n.show : !t.isSummaryBreakdownOpen,
          });
        },
      },
      l = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, { isSummaryBreakdownOpen: !1 });
        },
      },
      s = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            isTimeRangeComparisonSwitchOn: n.show,
          });
        },
      };
    ((i.toggleSummaryBreakdown = e),
      (i.closeSummaryBreakdown = l),
      (i.toggleTimeRangeComparisonButton = s));
  },
  66,
);
