__d(
  "adsMgmtGetActivityLogDateInterval",
  [
    "AdsInsightsTimeRange",
    "AdsInsightsTimeRangeUtil",
    "LocalDate",
    "LocalDateInterval",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("LocalDate").create(2014, 1, 1);
    function s(t, n) {
      var a = r("LocalDate").today(t),
        i = a.addDays(1),
        l = function () {
          return r("LocalDateInterval").create(e, i);
        },
        s = n.getValidDatePresetOrNull();
      return s != null && !r("AdsInsightsTimeRange").getPresets().has(s)
        ? l()
        : o("AdsInsightsTimeRangeUtil").toDateInterval(n, a, l);
    }
    l.default = s;
  },
  98,
);
