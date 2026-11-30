__d(
  "DayPartingUtils",
  ["AdsApiScheduleObjectFields", "Assert", "removeFromArray"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 60,
      s = 7,
      u = 24,
      c = 168;
    function d(e) {
      return e === 0
        ? 0
        : e === 1
          ? 1
          : e === 2
            ? 2
            : e === 3
              ? 3
              : e === 4
                ? 4
                : e === 5
                  ? 5
                  : 6;
    }
    function m(e, t) {
      r("Assert").isTrue(e.length === s);
      for (
        var n = p(s, function () {
            return 0;
          }),
          a = [];
        ;
      ) {
        for (var i, l, u = null, c = 0; c < s; ) {
          if (n[c] < e[c].length) {
            ((u = e[c][n[c]]), n[c]++);
            break;
          }
          c++;
        }
        if (u === null) break;
        for (
          var m = [d(c)],
            _ =
              ((i = {}),
              (i[o("AdsApiScheduleObjectFields").START_MINUTE] =
                u.start_minute),
              (i[o("AdsApiScheduleObjectFields").END_MINUTE] = u.end_minute),
              (i[o("AdsApiScheduleObjectFields").DAYS] = m),
              i);
          c < 7;
        ) {
          if (n[c] < e[c].length) {
            var f = e[c][n[c]],
              g =
                f.start_minute === u.start_minute &&
                f.end_minute === u.end_minute;
            g && (m.push(d(c)), n[c]++);
          }
          c++;
        }
        a.push(
          ((l = {}),
          (l[o("AdsApiScheduleObjectFields").START_MINUTE] =
            _[o("AdsApiScheduleObjectFields").START_MINUTE]),
          (l[o("AdsApiScheduleObjectFields").END_MINUTE] =
            _[o("AdsApiScheduleObjectFields").END_MINUTE]),
          (l[o("AdsApiScheduleObjectFields").DAYS] = m),
          (l[o("AdsApiScheduleObjectFields").TIMEZONE_TYPE] =
            t != null ? t : null),
          l),
        );
      }
      return a;
    }
    function p(e, t) {
      for (var n = new Array(e), r = 0; r < e; r++) n[r] = t();
      return n;
    }
    function _(e, t, n) {
      return (
        r("removeFromArray")(e, "no_pacing"),
        r("removeFromArray")(e, "standard"),
        r("removeFromArray")(e, "probabilistic_pacing_v2"),
        t
          ? e.push("no_pacing")
          : n
            ? e.push("probabilistic_pacing_v2")
            : e.length === 0 && e.push("standard"),
        e
      );
    }
    function f(e, t) {
      return (
        r("removeFromArray")(e, "day_parting"),
        r("removeFromArray")(e, "standard"),
        t ? e.push("day_parting") : e.length === 0 && e.push("standard"),
        e
      );
    }
    ((l.MINUTES_IN_HOUR = e),
      (l.DAYS_IN_WEEK = s),
      (l.HOURS_IN_DAY = u),
      (l.HOURS_IN_WEEK = c),
      (l.mergeDays = m),
      (l.createArray = p),
      (l.setPacingType = _),
      (l.setDayParting = f));
  },
  98,
);
