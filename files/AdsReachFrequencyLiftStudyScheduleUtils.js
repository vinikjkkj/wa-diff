__d(
  "AdsReachFrequencyLiftStudyScheduleUtils",
  ["fbt", "DateConsts", "DateTime"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = 24,
      u = 1,
      c = 0;
    function d(e, t, n, o) {
      o === void 0 && (o = c);
      var a = n,
        i = t,
        l = !1,
        s = m(e);
      for (var u of s) {
        var d = r("DateTime").create(u.startTime, o),
          f = r("DateTime").create(u.endTime, o);
        if (_(a, i, d, f)) {
          l = !0;
          var g = y(n, d);
          if (g) {
            i = b(d);
            break;
          }
          var h = p(n.toDate(), f.toDate());
          h ? ((a = d.isSameOrAfter(n) ? C(d) : n), (i = b(f))) : (a = C(f));
        }
      }
      return {
        overrideStartDate: a,
        overrideEndDate: i,
        hasLiftStudyOverride: l,
      };
    }
    function m(e) {
      var t = [];
      (e.forEach(function (e) {
        (t.push(e.startTime), t.push(e.endTime));
      }),
        t.sort(function (e, t) {
          return e - t;
        }));
      for (var n = [], r = 0; r < t.length - 1; r++)
        t[r] !== t[r + 1] && n.push({ startTime: t[r], endTime: t[r + 1] });
      return n;
    }
    function p(t, n) {
      var r = Math.abs(n.getTime() - t.getTime()),
        a = r / o("DateConsts").MS_PER_HOUR;
      return a >= e;
    }
    function _(e, t, n, r) {
      return e.isBefore(r) && t.isAfter(n);
    }
    function f(e) {
      if (e.length === 0) return "";
      var t = s._(/*BTDS*/ "");
      return t;
    }
    function g(e) {
      if (e == null || e.length === 0) return [];
      var t = m(e),
        n = new Set();
      for (var a of t) {
        var i = r("DateTime")
            .create(a.startTime, c)
            .subtractHours(o("DateConsts").HOUR_PER_DAY),
          l = r("DateTime")
            .create(a.endTime, c)
            .subtractHours(o("DateConsts").HOUR_PER_DAY);
        (n.add(h(i.toDate())), n.add(h(l.toDate())));
      }
      return Array.from(n);
    }
    function h(e) {
      var t = e.getUTCMonth() + 1,
        n = e.getUTCDate(),
        r = t < 10 ? "0" + t : String(t),
        o = n < 10 ? "0" + n : String(n);
      return r + "/" + o;
    }
    function y(e, t) {
      return e.isBefore(t) && p(e.toDate(), t.toDate());
    }
    function C(e) {
      return e.addMinutes(u);
    }
    function b(e) {
      return e.subtractMinutes(u);
    }
    ((l.getDatesFromLiftStudySchedules = d),
      (l.getLiftStudyMessage = f),
      (l.getLiftStudyBlockedDates = g));
  },
  226,
);
