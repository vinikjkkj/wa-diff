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
      c = new Map(),
      d = new Set();
    function m(e, t, n) {
      var r,
        o = new Map(
          p(t)
            .formatToParts(n)
            .map(function (e) {
              var t = e.type,
                n = e.value;
              return [t, n];
            }),
        ),
        a = s.get((r = o.get("weekday")) != null ? r : ""),
        i = Number(o.get("hour")) * u + Number(o.get("minute"));
      return e.some(function (e) {
        return e.day === a && e.startMinute <= i && i < e.endMinute;
      });
    }
    function p(t) {
      if (t == null || d.has(t)) return _(null);
      var n = c.get(t);
      if (n != null) return n;
      try {
        var r = _(t);
        return (c.set(t, r), r);
      } catch (n) {
        return (
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[work-hours] unknown time zone of the work schedule, using the local time zone",
              ])),
          ),
          d.add(t),
          _(null)
        );
      }
    }
    function _(e) {
      return new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        hourCycle: "h23",
        minute: "2-digit",
        timeZone: e != null ? e : void 0,
        weekday: "short",
      });
    }
    l.isWithinWorkHours = m;
  },
  98,
);
