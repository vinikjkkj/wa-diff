__d(
  "WAWebSmbAppointmentCalendarDates",
  ["WAWebClock", "WAWebL10N"],
  function (t, n, r, o, a, i, l) {
    var e = 1e3,
      s = 7,
      u = new Set(["REQUESTED", "CONFIRMED", "DONE"]);
    function c(e) {
      return { startSec: x(T(e)), endSec: x(m(e, 1)) };
    }
    function d(e) {
      return { startSec: c(e[0]).startSec, endSec: c(e[e.length - 1]).endSec };
    }
    function m(e, t) {
      return new Date(e.getFullYear(), e.getMonth(), e.getDate() + t);
    }
    function p(e, t) {
      return new Date(e.getFullYear(), e.getMonth() + t, 1);
    }
    function _(e) {
      var t = m(e, -((e.getDay() + s - 1) % s));
      return Array.from({ length: s }, function (e, n) {
        return m(t, n);
      });
    }
    function f(e) {
      for (
        var t = p(e, 1).getTime(), n = [], r = _(p(e, 0));
        r[0].getTime() < t;
        r = _(m(r[0], s))
      )
        n.push(r);
      return n;
    }
    function g(e, t) {
      return (
        e.getFullYear() === t.getFullYear() &&
        e.getMonth() === t.getMonth() &&
        e.getDate() === t.getDate()
      );
    }
    function h(e) {
      return u.has(e);
    }
    function y(e) {
      return new Intl.DateTimeFormat(r("WAWebL10N").getFullLocale(), {
        weekday: "long",
        month: "long",
        day: "numeric",
      }).format(e);
    }
    function C(e) {
      return new Intl.DateTimeFormat(r("WAWebL10N").getFullLocale(), {
        weekday: "short",
        month: "short",
        day: "numeric",
      }).format($(e));
    }
    function b(e) {
      return new Intl.DateTimeFormat(r("WAWebL10N").getFullLocale(), {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).formatRange(e[0], e[e.length - 1]);
    }
    function v(e) {
      return new Intl.DateTimeFormat(r("WAWebL10N").getFullLocale(), {
        month: "long",
        year: "numeric",
      }).format(e);
    }
    function S(e, t) {
      return new Intl.DateTimeFormat(r("WAWebL10N").getFullLocale(), {
        weekday: t,
      }).format(e);
    }
    function R(e) {
      return new Intl.DateTimeFormat(r("WAWebL10N").getFullLocale(), {
        day: "numeric",
      }).format(e);
    }
    function L(e) {
      return new Intl.DateTimeFormat(r("WAWebL10N").getFullLocale(), {
        hour: "numeric",
        hourCycle: D(),
        minute: "2-digit",
      }).format($(e));
    }
    function E(e) {
      var t = $(e),
        n = D();
      return new Intl.DateTimeFormat(r("WAWebL10N").getFullLocale(), {
        hour: "numeric",
        hourCycle: n,
        minute: t.getMinutes() === 0 && n === "h12" ? void 0 : "2-digit",
      }).format(t);
    }
    function k(e) {
      return new Intl.DateTimeFormat(r("WAWebL10N").getFullLocale(), {
        hour: "numeric",
        hourCycle: D(),
        timeZone: "UTC",
      }).format(Date.UTC(1970, 0, 1, e));
    }
    function I(e, t) {
      var n = $(e),
        o = $(t),
        a = { hour: "numeric", minute: "2-digit", hourCycle: D() };
      g(n, o) || ((a.month = "short"), (a.day = "numeric"));
      var i = new Intl.DateTimeFormat(r("WAWebL10N").getFullLocale(), a);
      return t > e ? i.formatRange(n, o) : i.format(n);
    }
    function T(e) {
      return m(e, 0);
    }
    function D() {
      return o("WAWebClock").Clock.getIs24Hour() ? "h23" : "h12";
    }
    function x(t) {
      return Math.floor(t.getTime() / e);
    }
    function $(t) {
      return new Date(t * e);
    }
    ((l.getSmbAppointmentDayRange = c),
      (l.getSmbAppointmentDaysRange = d),
      (l.addSmbAppointmentDays = m),
      (l.addSmbAppointmentMonths = p),
      (l.getSmbAppointmentWeekDays = _),
      (l.getSmbAppointmentMonthWeeks = f),
      (l.isSameSmbAppointmentDay = g),
      (l.isShownOnSmbAppointmentCalendar = h),
      (l.formatSmbAppointmentDay = y),
      (l.formatSmbAppointmentDate = C),
      (l.formatSmbAppointmentWeek = b),
      (l.formatSmbAppointmentMonth = v),
      (l.formatSmbAppointmentWeekday = S),
      (l.formatSmbAppointmentDayOfMonth = R),
      (l.formatSmbAppointmentTime = L),
      (l.formatSmbAppointmentStartTime = E),
      (l.formatSmbAppointmentHour = k),
      (l.formatSmbAppointmentTimes = I));
  },
  98,
);
