__d(
  "WAWebWorkHoursForm",
  ["WAWebL10N"],
  function (t, n, r, o, a, i, l) {
    var e = [0, 1, 2, 3, 4, 5, 6],
      s = 60,
      u = 24 * s - 1,
      c = new Set([1, 2, 3, 4, 5]),
      d = "09:00",
      m = "17:00";
    function p(e) {
      var t = e.workHours,
        n = e.workHoursTimeZone;
      return t == null || n == null ? null : { intervals: t, timeZone: n };
    }
    function _(e) {
      var t,
        n,
        r =
          ((t = e.silenceOutsideWorkHours) == null ? void 0 : t.messages) ===
          !0,
        o = (n = e.workHours) != null ? n : [],
        a = v(o);
      return a == null
        ? { days: c, start: d, end: m, silenceOutsideWorkHours: r }
        : {
            days: new Set(
              o.map(function (e) {
                var t = e.day;
                return t;
              }),
            ),
            start: L(a.startMinute),
            end: L(a.endMinute),
            silenceOutsideWorkHours: r,
          };
    }
    function f(e) {
      if (e.days.size === 0) return "no-days";
      var t = E(e.start),
        n = E(e.end);
      return t == null || n == null || n <= t ? "invalid-range" : null;
    }
    function g(e, t) {
      return (
        !b(e, t) || e.silenceOutsideWorkHours !== t.silenceOutsideWorkHours
      );
    }
    function h(e, t, n, r, o) {
      if (f(e) != null) return null;
      var a = e.silenceOutsideWorkHours;
      return n == null
        ? { intervals: S(e), timeZone: r, silenceOutsideWorkHours: a }
        : !o && !g(e, t)
          ? null
          : {
              intervals: b(e, t) ? n.intervals : S(e, t, v(n.intervals)),
              timeZone: o ? r : n.timeZone,
              silenceOutsideWorkHours: a,
            };
    }
    function y(e, t, n, r) {
      var o = I(t, r);
      return e == null || n || k(e.timeZone) === k(t)
        ? { source: "browser", name: o }
        : { source: "saved", name: I(e.timeZone, r) };
    }
    function C() {
      return Intl.DateTimeFormat().resolvedOptions().timeZone;
    }
    function b(e, t) {
      return (
        e.start === t.start &&
        e.end === t.end &&
        e.days.size === t.days.size &&
        Array.from(e.days).every(function (e) {
          return t.days.has(e);
        })
      );
    }
    function v(e) {
      return [].concat(e).sort(function (e, t) {
        return e.day - t.day;
      })[0];
    }
    function S(t, n, r) {
      var o = R(
          t.start,
          n == null ? void 0 : n.start,
          r == null ? void 0 : r.startMinute,
        ),
        a = R(
          t.end,
          n == null ? void 0 : n.end,
          r == null ? void 0 : r.endMinute,
        );
      return e
        .filter(function (e) {
          return t.days.has(e);
        })
        .map(function (e) {
          return { day: e, startMinute: o, endMinute: a };
        });
    }
    function R(e, t, n) {
      var r;
      return e === t && n != null ? n : (r = E(e)) != null ? r : 0;
    }
    function L(e) {
      var t = Math.min(e, u),
        n = Math.floor(t / s),
        r = t % s;
      return String(n).padStart(2, "0") + ":" + String(r).padStart(2, "0");
    }
    function E(e) {
      var t = e.split(":").map(Number),
        n = t[0],
        r = t[1];
      return Number.isInteger(n) && Number.isInteger(r) ? n * s + r : null;
    }
    function k(e) {
      try {
        return new Intl.DateTimeFormat("en-US", {
          timeZone: e,
        }).resolvedOptions().timeZone;
      } catch (t) {
        return e;
      }
    }
    function I(e, t) {
      try {
        var n, o;
        return (n =
          (o = new Intl.DateTimeFormat(r("WAWebL10N").getFullLocale(), {
            timeZone: e,
            timeZoneName: "long",
          })
            .formatToParts(t)
            .find(function (e) {
              return e.type === "timeZoneName";
            })) == null
            ? void 0
            : o.value) != null
          ? n
          : e;
      } catch (t) {
        return e;
      }
    }
    ((l.WORK_HOURS_WEEKDAYS = e),
      (l.getSavedWorkHours = p),
      (l.getWorkHoursForm = _),
      (l.getWorkHoursFormError = f),
      (l.hasWorkHoursFormChanges = g),
      (l.getWorkHoursToSave = h),
      (l.getWorkHoursTimeZoneNote = y),
      (l.getBrowserTimeZone = C));
  },
  98,
);
