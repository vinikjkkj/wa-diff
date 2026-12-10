__d(
  "WAWebSmbAppointmentSlotDays",
  ["WAWebSmbAppointmentCalendarDates"],
  function (t, n, r, o, a, i, l) {
    var e = 31,
      s = 864e5;
    function u(e, t, n) {
      var r,
        a = (r = o("WAWebSmbAppointmentCalendarDates")).addSmbAppointmentMonths(
          e,
          0,
        ),
        i = r.addSmbAppointmentDays(r.addSmbAppointmentMonths(e, 1), -1),
        l = r.addSmbAppointmentDays(t, n),
        s = f(a, r.addSmbAppointmentDays(t, 0)),
        u = g(i, l);
      return s.getTime() <= u.getTime()
        ? o("WAWebSmbAppointmentCalendarDates").getSmbAppointmentDaysRange([
            s,
            u,
          ])
        : null;
    }
    function c(t, n, r) {
      for (
        var o = r.endSec,
          a = r.startSec,
          i = p(a, n),
          l = p(o - 1, n),
          u = (_(l) - _(i)) / s + 1,
          c = [],
          d = 0;
        d < u;
        d += e
      )
        c.push({
          serviceId: t,
          startDate: new Date(_(i) + d * s).toISOString().slice(0, 10),
          days: Math.min(e, u - d),
        });
      return c;
    }
    function d(e, t) {
      var n = t.endSec,
        r = t.startSec,
        o = new Map();
      for (var a of e)
        if (a.startTimeSec >= r && a.startTimeSec < n) {
          var i,
            l = m(new Date(a.startTimeSec * 1e3));
          o.set(l, [].concat((i = o.get(l)) != null ? i : [], [a]));
        }
      return o;
    }
    function m(e) {
      return o("WAWebSmbAppointmentCalendarDates").getSmbAppointmentDayRange(e)
        .startSec;
    }
    function p(e, t) {
      var n = new Intl.DateTimeFormat("en-US", {
          timeZone: t,
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        }).formatToParts(new Date(e * 1e3)),
        r = function (t) {
          var e, r;
          return (e =
            (r = n.find(function (e) {
              return e.type === t;
            })) == null
              ? void 0
              : r.value) != null
            ? e
            : "";
        };
      return r("year") + "-" + r("month") + "-" + r("day");
    }
    function _(e) {
      var t = e.split("-").map(Number),
        n = t[0],
        r = t[1],
        o = t[2];
      return Date.UTC(n, r - 1, o);
    }
    function f(e, t) {
      return e.getTime() >= t.getTime() ? e : t;
    }
    function g(e, t) {
      return e.getTime() <= t.getTime() ? e : t;
    }
    ((l.getSmbAppointmentBookableRange = u),
      (l.getSmbAppointmentSlotsRequests = c),
      (l.groupSmbAppointmentSlotsByDay = d),
      (l.getSmbAppointmentDaySec = m));
  },
  98,
);
