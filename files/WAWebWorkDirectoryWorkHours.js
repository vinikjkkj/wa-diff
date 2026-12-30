__d(
  "WAWebWorkDirectoryWorkHours",
  ["fbt", "WAWeb-moment", "WAWebClock", "WAWebL10N"],
  function (t, n, r, o, a, i, l, s) {
    var e = 7,
      u = 3,
      c = 60 * 1e3,
      d = 1440 * c,
      m = Date.UTC(2024, 0, 7);
    function p(e) {
      var t = _(e);
      if (t == null) return null;
      var n = new Set(
        e.map(function (e) {
          return e.day;
        }),
      );
      return s
        ._(/*BTDS*/ "", [
          s._param("days", f(n)),
          s._param("hours", h(t.startMinute, t.endMinute)),
        ])
        .toString();
    }
    function _(e) {
      return e.reduce(function (e, t) {
        return e == null || t.day < e.day ? t : e;
      }, null);
    }
    function f(t) {
      if (t.size === e) return s._(/*BTDS*/ "").toString();
      var n = r("WAWeb-moment").localeData().firstDayOfWeek(),
        o = Array.from({ length: e }, function (t, r) {
          return (n + r) % e;
        }),
        a = g(o, t);
      return a != null
        ? s
            ._(/*BTDS*/ "", [
              s._param("firstDay", y(a.first)),
              s._param("lastDay", y(a.last)),
            ])
            .toString()
        : b(
            o
              .filter(function (e) {
                return t.has(e);
              })
              .map(y),
          );
    }
    function g(t, n) {
      if (n.size < u) return null;
      var r = t.findIndex(function (r, o) {
        return n.has(r) && !n.has(t[(o + e - 1) % e]);
      });
      if (r < 0) return null;
      var o = Array.from({ length: n.size }, function (n, o) {
        return t[(r + o) % e];
      });
      return o.every(function (e) {
        return n.has(e);
      })
        ? { first: o[0], last: o[o.length - 1] }
        : null;
    }
    function h(e, t) {
      return s
        ._(/*BTDS*/ "", [
          s._param("startTime", C(e)),
          s._param("endTime", C(t)),
        ])
        .toString();
    }
    function y(e) {
      return new Intl.DateTimeFormat(r("WAWebL10N").getFullLocale(), {
        timeZone: "UTC",
        weekday: "short",
      }).format(m + e * d);
    }
    function C(e) {
      return new Intl.DateTimeFormat(r("WAWebL10N").getFullLocale(), {
        hour: "numeric",
        hourCycle: o("WAWebClock").Clock.getIs24Hour() ? "h23" : "h12",
        minute: "2-digit",
        timeZone: "UTC",
      }).format(m + e * c);
    }
    function b(e) {
      try {
        return new Intl.ListFormat(r("WAWebL10N").getFullLocale(), {
          style: "short",
          type: "unit",
        }).format(e);
      } catch (t) {
        return e.join(", ");
      }
    }
    ((l.formatWorkHoursSummary = p),
      (l.getFirstDayInterval = _),
      (l.formatHours = h));
  },
  226,
);
