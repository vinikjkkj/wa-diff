__d(
  "adsMgmtColumnToDescriptor",
  ["memoizeStringOnly"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = function (t, n) {
        var e = Array(n).fill("(\\w+)").join(",");
        return new RegExp("^" + t + "\\((.+)," + e + "\\)$");
      },
      s = e("forAttributionWindow", 1),
      u = e("forAttributionWindowType", 1),
      c = e("forComparisonColumnType", 1),
      d = e("forObjectType", 1),
      m = e("forBudgetForecast", 1),
      p = e("forCprComparisonColumnType", 1),
      _ = function (t) {
        var e = "";
        if ((e = s.exec(t))) return { base: _(e[1]), attributionWindow: e[2] };
        if ((e = u.exec(t)))
          return { base: _(e[1]), attributionWindowType: e[2] };
        if ((e = d.exec(t))) return { base: _(e[1]), objectType: e[2] };
        if ((e = c.exec(t)))
          return { base: _(e[1]), comparisonColumnType: e[2] };
        if ((e = m.exec(t))) return { base: _(e[1]), budgetForecastType: e[2] };
        if ((e = p.exec(t))) {
          var n = e[2];
          return n === "cost_per_result" ||
            n === "peer_median" ||
            n === "peer_ranking" ||
            n === "last_7d" ||
            n === "previous_7d" ||
            n === "change_7d" ||
            n === "cost_goal" ||
            n === "goal_delta"
            ? { base: _(e[1]), cprComparisonColumnType: n }
            : { columnID: t };
        } else return { columnID: t };
      },
      f = r("memoizeStringOnly")(_);
    l.default = f;
  },
  98,
);
