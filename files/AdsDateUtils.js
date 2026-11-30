__d(
  "AdsDateUtils",
  ["DateConsts", "LocalDateTime", "Timezone", "parseISODate"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return r("parseISODate")(e);
    }
    function s(t) {
      if (t == null || t === "" || t === "0") return null;
      var n = e(t);
      return n.getUTCFullYear() < 1970 ? null : t;
    }
    function u(e) {
      var t = e == null || e === 0 ? Date.now() : +e,
        n = Date.now();
      return Math.floor((t - n) / o("DateConsts").MS_PER_DAY);
    }
    function c(e) {
      var t = r("LocalDateTime").now(e),
        n = new (r("LocalDateTime"))(
          t.year,
          t.month + 1,
          0,
          0,
          0,
          0,
        ).toDateTime(o("Timezone").UTC);
      return n.getDayOfMonth();
    }
    ((l.sanitizeDateTimeFromAPI = s),
      (l.daysDiff = u),
      (l.getNumberOfDaysInCurrentMonth = c),
      (l.parseISODate = e));
  },
  98,
);
