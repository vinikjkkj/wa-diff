__d(
  "adsMgmtTableGetColumnConfig",
  [
    "AdsGuidanceActionsRawFbts",
    "AdsMgmtColumn",
    "AdsMgmtTableColumnConfigGroupLevelOverrides",
    "AdsMgmtTableDefaultColumnConfig",
    "AdsMgmtTableInsightsColumnLevelOverrides",
    "AdsMgmtTableMetadataColumnLevelOverrides",
    "AdsMgmtTableUIColumnLevelOverrides",
    "AdsOSQuickViewExperimentUtils",
    "filterObject",
    "memoizeWithArgs",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e !== void 0;
    }
    var s = function (n) {
      return r("filterObject")(n, e);
    };
    function u(e) {
      var t = []
        .concat(r("AdsMgmtTableColumnConfigGroupLevelOverrides"), [
          r("AdsMgmtTableUIColumnLevelOverrides"),
          r("AdsMgmtTableInsightsColumnLevelOverrides"),
          r("AdsMgmtTableMetadataColumnLevelOverrides"),
        ])
        .reduce(function (t, n) {
          return n.isApplicable(e)
            ? babelHelpers.extends({}, t, s(n.getProps(e)))
            : t;
        }, {});
      return e.id === r("AdsMgmtColumn").RECOMMENDATIONS_GUIDANCE &&
        (t == null ? void 0 : t.id) ===
          r("AdsMgmtColumn").RECOMMENDATIONS_GUIDANCE &&
        o(
          "AdsOSQuickViewExperimentUtils",
        ).getIsAccountInOSQuickViewActionsRename()
        ? babelHelpers.extends({}, t, {
            label: o("AdsGuidanceActionsRawFbts").ACTIONS_COLUMN_HEADER_RENAMED,
          })
        : t;
    }
    function c(e) {
      return babelHelpers.extends(
        {},
        r("AdsMgmtTableDefaultColumnConfig"),
        u(e),
        { id: e.id },
      );
    }
    var d = r("memoizeWithArgs")(
      function (e) {
        return c(e);
      },
      function (e) {
        var t, n, r, o, a, i;
        return (
          e.id +
          ":" +
          ((t = e.attributionWindow) != null ? t : "null") +
          ":" +
          ((n = e.attributionWindowType) != null ? n : "null") +
          ":" +
          ((r = e.comparisonColumnType) != null ? r : "null") +
          ":" +
          ((o = e.objectType) != null ? o : "null") +
          ":" +
          ((a = e.budgetForecastType) != null ? a : "null") +
          ":" +
          ((i = e.cprComparisonColumnType) != null ? i : "null")
        );
      },
    );
    l.default = d;
  },
  98,
);
