__d(
  "adsMgmtCprComparisonColumnUtils",
  [
    "AdsInsightsColumn",
    "AdsMgmtCostGoalBenchmarkExperimentUtils",
    "AdsObjectTypes",
    "adsMgmtColumnGetRootColumn",
    "adsMgmtTableGetFullColumnDescriptor",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "last_7_days",
      u = "both",
      c = Object.freeze({});
    function d(e) {
      return e === "cost_goal" || e === "goal_delta";
    }
    function m(e, t, n) {
      return (
        e === r("AdsObjectTypes").CAMPAIGN &&
        n !== "0" &&
        t === "unit" &&
        o(
          "AdsMgmtCostGoalBenchmarkExperimentUtils",
        ).isCostGoalBenchmarkEnabled() &&
        h()
      );
    }
    var p = "forCprComparisonColumnType",
      _ =
        ((e = {}),
        (e[r("AdsInsightsColumn").COST_PER_RESULT] = [
          "previous_period",
          "peers",
          "cost_goal",
        ]),
        e),
      f = {
        previous_period: ["last_7d", "previous_7d", "change_7d"],
        peers: ["cost_per_result", "peer_median", "peer_ranking"],
        cost_goal: ["cost_per_result", "cost_goal", "goal_delta"],
        both: [
          "last_7d",
          "previous_7d",
          "change_7d",
          "peer_median",
          "peer_ranking",
        ],
      };
    function g() {
      return r("gkx")("27387");
    }
    function h() {
      return r("gkx")("29499");
    }
    function y(e) {
      var t;
      return (t = _[r("adsMgmtColumnGetRootColumn")(e)]) != null ? t : [];
    }
    function C(e) {
      return y(e).length > 0;
    }
    function b(e, t) {
      var n = y(e);
      return t === "both"
        ? n.includes("previous_period") && n.includes("peers")
        : n.includes(t);
    }
    function v(e) {
      return Object.keys(_).filter(function (t) {
        return b(t, e);
      });
    }
    var S = {
      both: v("both"),
      cost_goal: v("cost_goal"),
      peers: v("peers"),
      previous_period: v("previous_period"),
    };
    function R(e) {
      return S[e];
    }
    function L(e, t) {
      return e == null || Object.keys(e).length === 0 || !g()
        ? c
        : e[r("AdsInsightsColumn").COST_PER_RESULT] === "cost_goal" &&
            (t !== r("AdsObjectTypes").CAMPAIGN ||
              !o(
                "AdsMgmtCostGoalBenchmarkExperimentUtils",
              ).isCostGoalBenchmarkEnabled())
          ? I(e, [r("AdsInsightsColumn").COST_PER_RESULT], null)
          : e;
    }
    function E(e, t) {
      return Object.keys(L(e, t)).length > 0;
    }
    function k(e, t, n) {
      var o;
      return (o = L(e, n)[r("adsMgmtColumnGetRootColumn")(t)]) != null
        ? o
        : null;
    }
    function I(e, t, n) {
      var r = new Set(t),
        o = {};
      for (var a of Array.from(new Set([].concat(Object.keys(e), t))).sort()) {
        var i = r.has(a) ? n : e[a];
        i != null && (o[a] = i);
      }
      return o;
    }
    function T(e) {
      return Number.isFinite(e)
        ? Math.round(Math.abs(e) * 100) === 0
          ? "parity"
          : e > 0
            ? "higher"
            : "lower"
        : null;
    }
    var D = "peer_benchmark_sub_column";
    function x(e) {
      if (
        !$(e) ||
        r("adsMgmtColumnGetRootColumn")(e) ===
          r("AdsInsightsColumn").COST_PER_RESULT
      )
        return null;
      var t = r("adsMgmtTableGetFullColumnDescriptor")(e),
        n = t.cprComparisonColumnType;
      return n === "peer_median" || n === "peer_ranking" ? D : null;
    }
    function $(e) {
      return e.startsWith(p + "(");
    }
    function P(e, t) {
      return Object.keys(t).length === 0
        ? e
        : e.map(function (e) {
            var n = t[r("adsMgmtColumnGetRootColumn")(e.columnGroup)];
            if (n == null || !b(e.columnGroup, n) || e.columns.length !== 1)
              return e;
            var o = e.columns[0];
            return babelHelpers.extends({}, e, {
              columns: f[n].map(function (e) {
                return p + "(" + o + "," + e + ")";
              }),
            });
          });
    }
    ((l.DEFAULT_CPR_HISTORICAL_RANGE = s),
      (l.DEFAULT_CPR_COLOR_FORMATTING = u),
      (l.NO_BENCHMARK_COMPARISONS = c),
      (l.isCostGoalColumn = d),
      (l.canReadPublishedCostGoal = m),
      (l.isCprComparisonEnabled = g),
      (l.isCprComparisonEnabledWithoutExposure = h),
      (l.getColumnBenchmarks = y),
      (l.isBenchmarkColumn = C),
      (l.canShowBenchmark = b),
      (l.getBenchmarkColumns = R),
      (l.getBenchmarkComparisons = L),
      (l.hasBenchmarkComparison = E),
      (l.getColumnBenchmarkComparison = k),
      (l.setBenchmarkComparison = I),
      (l.getCprPeriodChangeDirection = T),
      (l.PEER_BENCHMARK_CELL_KEY = D),
      (l.getPeerBenchmarkCellKey = x),
      (l.isCprComparisonColumn = $),
      (l.expandCprComparisonColumnGroups = P));
  },
  98,
);
