__d(
  "WAWebWorkHoursSchedule",
  ["WALogger"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Map([
        ["Sun", 0],
        ["Mon", 1],
        ["Tue", 2],
        ["Wed", 3],
        ["Thu", 4],
        ["Fri", 5],
        ["Sat", 6],
      ]),
      u = 60,
      c = 24 * u,
      d = 7 * c,
      m = 60 * 1e3,
      p = new Map(),
      _ = new Set();
    function f(e, t, n) {
      var r = S(t, n),
        o = r.day,
        a = r.minute;
      return e.some(function (e) {
        return e.day === o && e.startMinute <= a && a < e.endMinute;
      });
    }
    function g(e, t, n) {
      var r = v(t, n);
      if (r == null || e.length === 0) return null;
      var o = Math.min.apply(
          Math,
          e.flatMap(function (e) {
            return [e.startMinute, e.endMinute].map(function (t) {
              return y(r, e.day * c + t);
            });
          }),
        ),
        a = Math.floor(n.getTime() / m) * m,
        i = a + o * m,
        l = b(t, i) - b(t, a),
        s = i - l * m,
        u = l === 0 ? null : C(t, a, Math.max(s, i));
      return u != null && f(e, t, new Date(u)) !== f(e, t, n)
        ? new Date(u)
        : new Date(s > n.getTime() ? s : i);
    }
    function h(e) {
      return e == null || _.has(e) ? !1 : (L(e), !_.has(e));
    }
    function y(e, t) {
      var n = (t - e + d) % d;
      return n === 0 ? d : n;
    }
    function C(e, t, n) {
      for (var r = b(e, t), o = t, a = n; a - o > m; ) {
        var i = o + Math.floor((a - o) / 2 / m) * m;
        b(e, i) === r ? (o = i) : (a = i);
      }
      return a;
    }
    function b(e, t) {
      var n = R(e, new Date(t)),
        r = Date.UTC(
          Number(n.get("year")),
          Number(n.get("month")) - 1,
          Number(n.get("day")),
          Number(n.get("hour")),
          Number(n.get("minute")),
        );
      return Math.round((r - t) / m);
    }
    function v(e, t) {
      var n = S(e, t),
        r = n.day,
        o = n.minute;
      return r == null ? null : r * c + o;
    }
    function S(e, t) {
      var n,
        r = R(e, t);
      return {
        day: s.get((n = r.get("weekday")) != null ? n : ""),
        minute: Number(r.get("hour")) * u + Number(r.get("minute")),
      };
    }
    function R(e, t) {
      return new Map(
        L(e)
          .formatToParts(t)
          .map(function (e) {
            var t = e.type,
              n = e.value;
            return [t, n];
          }),
      );
    }
    function L(t) {
      if (t == null || _.has(t)) return E(null);
      var n = p.get(t);
      if (n != null) return n;
      try {
        var r = E(t);
        return (p.set(t, r), r);
      } catch (n) {
        return (
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[work-hours] unknown time zone of the work schedule, using the local time zone",
              ])),
          ),
          _.add(t),
          E(null)
        );
      }
    }
    function E(e) {
      return new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        hourCycle: "h23",
        minute: "2-digit",
        timeZone: e != null ? e : void 0,
        weekday: "short",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      });
    }
    ((l.isWithinWorkHours = f),
      (l.getNextWorkHoursBoundary = g),
      (l.isKnownTimeZone = h),
      (l.findOffsetTransition = C),
      (l.getUtcOffsetMinutes = b));
  },
  98,
);
