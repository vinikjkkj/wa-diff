__d(
  "WAWebSlashCommandsReminderTimeResolve",
  [
    "WAWeb-moment",
    "WAWebIsScheduledTimeValid",
    "WAWebScheduledMessagesGatingUtils",
    "WAWebSlashCommandsReminderTimeClock",
    "WAWebSlashCommandsReminderTimeTokenData",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 14,
      s = 7,
      u = 60;
    function c(e, t) {
      var n = e.clock,
        r = e.days,
        a = e.offsetMinutes,
        i = e.partOfDay;
      if (a != null) return d(t, a);
      var l = o("WAWebSlashCommandsReminderTimeClock").resolveReminderClock(
        n,
        i,
        r.length > 0,
      );
      return l == null ? null : r.length === 0 ? m(t, l) : p(r, t, l);
    }
    function d(e, t) {
      var n =
        Math.floor(e / u) * u +
        Math.max(
          o(
            "WAWebScheduledMessagesGatingUtils",
          ).getScheduledMessagesMinDurationSeconds(),
          0,
        );
      return Math.max(b(e + t * u), b(n) + u);
    }
    function m(e, t) {
      var n = C(r("WAWeb-moment").unix(e), t);
      return r("WAWebIsScheduledTimeValid")(n, e)
        ? n
        : C(r("WAWeb-moment").unix(e).add(1, "day"), t);
    }
    function p(e, t, n) {
      var o = e.flatMap(function (e) {
          return e.kind === "weekday" ? [e.weekday] : [];
        }),
        a = e.filter(function (e) {
          return e.kind !== "weekday";
        }),
        i = _(a.length > 0 ? a : e, t, n),
        l = i == null ? null : r("WAWeb-moment").unix(i).isoWeekday();
      return l != null &&
        o.every(function (e) {
          return e === l;
        })
        ? i
        : null;
    }
    function _(e, t, n) {
      var r = e.map(function (e) {
          return f(e, t, n);
        }),
        o = r[0],
        a = babelHelpers.arrayLikeToArray(r).slice(1);
      return o != null &&
        a.every(function (e) {
          return e === o;
        })
        ? o
        : null;
    }
    function f(t, n, o) {
      var a = r("WAWeb-moment").unix(n);
      return (function (t) {
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "today"
        )
          return C(a, o);
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "days" &&
          "days" in t
        ) {
          var r = t.days;
          return r > 0 && r <= e ? C(a.clone().add(r, "day"), o) : null;
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "nextWeek"
        )
          return C(a.clone().add(s + 1 - a.isoWeekday(), "day"), o);
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "weekday" &&
          "weekday" in t &&
          "next" in t
        ) {
          var i = t.weekday,
            l = t.next;
          return g(i, l, n, o);
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "date" &&
          "day" in t &&
          "month" in t &&
          "year" in t
        ) {
          var u = t.day,
            c = t.month,
            d = t.year;
          return h(u, c, d, n, o);
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(t);
    }
    function g(e, t, n, o) {
      var a = r("WAWeb-moment").unix(n),
        i = (e - a.isoWeekday() + s) % s;
      if (i > 0) return C(a.clone().add(i, "day"), o);
      var l = C(a, o);
      return !t && r("WAWebIsScheduledTimeValid")(l, n)
        ? l
        : C(a.clone().add(s, "day"), o);
    }
    function h(e, t, n, o, a) {
      var i = r("WAWeb-moment").unix(o),
        l = i.clone().startOf("day"),
        s = y(i, t, n)
          .map(function (t) {
            var n = t[0],
              o = t[1];
            return r("WAWeb-moment")({ year: n, month: o, day: e });
          })
          .find(function (t) {
            return t.isValid() && t.date() === e && !t.isBefore(l);
          });
      return s == null ? null : C(s, a);
    }
    function y(e, t, n) {
      if (n != null) return [[n, t - 1]];
      if (t !== o("WAWebSlashCommandsReminderTimeTokenData").ANY_MONTH)
        return [
          [e.year(), t - 1],
          [e.year() + 1, t - 1],
        ];
      var r = e.clone().add(1, "month");
      return [
        [e.year(), e.month()],
        [r.year(), r.month()],
      ];
    }
    function C(e, t) {
      var n = t.hour,
        r = t.minute;
      return e.clone().hour(n).minute(r).second(0).millisecond(0).unix();
    }
    function b(e) {
      return Math.ceil(e / u) * u;
    }
    l.resolveReminderTime = c;
  },
  98,
);
