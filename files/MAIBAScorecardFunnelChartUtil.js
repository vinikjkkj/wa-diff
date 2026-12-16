__d(
  "MAIBAScorecardFunnelChartUtil",
  ["AdsCurrencyFormatter", "ads-lib-formatters", "intlSummarizeNumber"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = o("ads-lib-formatters").createIntlPercentFormatter(2, !1);
    function s(t, n) {
      if (t != null) {
        var a = t.toUpperCase();
        if (a === "CURRENCY")
          return function (e) {
            var t =
              Math.abs(e) >= 1e3
                ? r("intlSummarizeNumber")(Math.abs(e), 1)
                : Number.isInteger(e)
                  ? e.toFixed(0)
                  : e.toFixed(2);
            return r("AdsCurrencyFormatter").replaceWithSymbol(n, t);
          };
        if (a === "PERCENTAGE")
          return function (t) {
            return String(e(t));
          };
        if (a === "INT" || a === "INTEGER")
          return function (e) {
            if (Math.abs(e) >= 1e3)
              return r("intlSummarizeNumber")(Math.abs(e), 1);
            var t = o("ads-lib-formatters").createIntlNumberFormatter(0);
            return String(t(e));
          };
        if (a === "FLOAT")
          return function (e) {
            if (Math.abs(e) >= 1e3)
              return r("intlSummarizeNumber")(Math.abs(e), 1);
            var t = o("ads-lib-formatters").createIntlNumberFormatter(2);
            return String(t(e));
          };
      }
    }
    function u(e, t, n, r) {
      if (e.length === 0 || t.length === 0) return { columns: [], maxValue: 0 };
      var o = e[n],
        a = s(o == null ? void 0 : o.type, r),
        i = new Map(),
        l = [],
        u = 0;
      for (var c of t) {
        var d,
          m,
          p,
          _,
          f = c.values,
          g = (d = f[0]) != null ? d : "",
          h = (m = f[1]) != null ? m : "",
          y = (p = f[n + 2]) != null ? p : "",
          C = f.slice(2).some(function (e) {
            return e != null && e !== "";
          }),
          b = C ? "active" : "missing",
          v =
            (b === "active" &&
              y !== "" &&
              parseFloat(y.replace(/[^0-9.\-]/g, ""))) ||
            0;
        b === "active" && v > u && (u = v);
        var S = b === "active" && y !== "" && a != null ? String(a(v)) : y;
        (i.has(g) || (i.set(g, []), l.push(g)),
          (_ = i.get(g)) == null ||
            _.push({
              audienceType: h,
              formattedValue: S,
              numericValue: v,
              status: b,
            }));
      }
      var R = l.map(function (e) {
        var t;
        return { header: e, rows: (t = i.get(e)) != null ? t : [] };
      });
      return { columns: R, maxValue: u };
    }
    l.parseFunnelData = u;
  },
  98,
);
