__d(
  "WAWebSmbAppointmentDayLayout",
  ["WAWebSmbAppointmentCalendarDates"],
  function (t, n, r, o, a, i, l) {
    var e = 24,
      s = 1e3,
      u = 60;
    function c(e, t) {
      return e.filter(function (e) {
        var n = e.endTimeSec,
          r = e.startTimeSec,
          a = e.status;
        return (
          o("WAWebSmbAppointmentCalendarDates").isShownOnSmbAppointmentCalendar(
            a,
          ) &&
          r < t.endSec &&
          (n > t.startSec || r === t.startSec)
        );
      });
    }
    function d(e, t, n) {
      var r = c(e, t)
          .map(function (e) {
            return p(e, t, n);
          })
          .sort(function (e, t) {
            return e.topHours - t.topHours;
          }),
        o = [],
        a = [],
        i = 0;
      for (var l of r)
        (l.topHours >= i && (o.push.apply(o, m(a)), (a = [])),
          a.push(l),
          (i = Math.max(i, l.bottomHours)));
      return (o.push.apply(o, m(a)), o);
    }
    function m(e) {
      var t = [],
        n = e.map(function (e) {
          var n = t.findIndex(function (t) {
              return t <= e.topHours;
            }),
            r = n === -1 ? t.length : n;
          return ((t[r] = e.bottomHours), r);
        });
      return e.map(function (e, r) {
        return babelHelpers.extends({}, e, { column: n[r], columns: t.length });
      });
    }
    function p(t, n, r) {
      var o = _(t.startTimeSec, n);
      return {
        appointment: t,
        topHours: o,
        bottomHours: Math.min(Math.max(_(t.endTimeSec, n), o + r), e),
      };
    }
    function _(t, n) {
      if (t <= n.startSec) return 0;
      if (t >= n.endSec) return e;
      var r = new Date(t * s);
      return r.getHours() + r.getMinutes() / u;
    }
    ((l.getSmbAppointmentsShownInDay = c), (l.placeSmbAppointmentsInDay = d));
  },
  98,
);
