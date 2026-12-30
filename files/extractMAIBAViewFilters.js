__d(
  "extractMAIBAViewFilters",
  [
    "AdsAIContextLightweightUtils",
    "AdsAIContextPathUtils",
    "AdsInsightsTimeRangeUtil",
    "AdsManagerAppContext",
    "AdsReportDatePresetTypeValidator",
    "LocalDate",
    "LocalDateInterval",
    "gkx",
    "isStringNullOrEmpty",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e,
        t,
        n,
        a = o("AdsAIContextPathUtils").getURLParams(),
        i = a.pathname,
        l = a.searchParams,
        u = o("AdsAIContextLightweightUtils").determineView(i);
      switch (u) {
        case "ACCOUNT_OVERVIEW":
          return ((e = { preset: "last_7d" }), { metrics_date_range: e });
        case "TABLE":
          if (((e = s(l)), e == null)) {
            var c;
            if (
              ((t =
                r("AdsManagerAppContext") == null ||
                (c = r("AdsManagerAppContext").getValue("DATE_PRESET")) == null
                  ? void 0
                  : c.toString()),
              t === void 0)
            ) {
              var d, m;
              n = {
                start:
                  r("AdsManagerAppContext") == null ||
                  (d = r("AdsManagerAppContext").getValue(
                    "DATE_INTERVAL_START",
                  )) == null
                    ? void 0
                    : d.toString(),
                end:
                  r("AdsManagerAppContext") == null ||
                  (m = r("AdsManagerAppContext").getValue(
                    "DATE_INTERVAL_END",
                  )) == null
                    ? void 0
                    : m.toString(),
              };
            }
            e = { interval: n, preset: t };
          }
          return { metrics_date_range: e };
        case "ADS_REPORTING":
          return { metrics_date_range: s(l) };
      }
      return null;
    }
    function s(e) {
      var t = e.get("time_range");
      if (
        (t == null && (t = e.get("date")),
        t == null && (t = e.get("insights_date")),
        t != null)
      ) {
        var n,
          o = t.split(","),
          a = o[0],
          i = o[1],
          l =
            (n = r("AdsReportDatePresetTypeValidator")(i)) != null ? n : void 0;
        if (!r("isStringNullOrEmpty")(a)) {
          var s = a.split("_"),
            c = s[0],
            d = s[1],
            m = u(c, d);
          return m == null
            ? r("isStringNullOrEmpty")(l)
              ? null
              : { preset: l }
            : { preset: l, interval: m };
        }
        return { preset: l };
      }
      return null;
    }
    function u(e, t) {
      var n = r("LocalDate").fromISOStringNullable(e),
        a = r("LocalDate").fromISOStringNullable(t),
        i;
      if (r("gkx")("25503")) {
        if (n == null || a == null || n.compare(a) > 0) return null;
        i = r("LocalDateInterval").create(n, a);
      } else {
        if ((n == null || a == null) && r("qex")._("2928") === !0) return null;
        i = r("LocalDateInterval").fromStrings(e, t);
      }
      var l = o("AdsInsightsTimeRangeUtil").intervalToAPIParams(i),
        s = l.since,
        u = l.until;
      return { start: s, end: u };
    }
    l.default = e;
  },
  98,
);
