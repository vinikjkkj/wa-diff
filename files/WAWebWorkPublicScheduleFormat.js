__d(
  "WAWebWorkPublicScheduleFormat",
  ["WAWebWorkHoursSchedule"],
  function (t, n, r, o, a, i, l) {
    var e = 7,
      s = 60 * 1e3,
      u = 1440 * s,
      c = 4,
      d = 2,
      m = [0, 1, 2, 3, 4, 5, 6];
    function p(t, n, r) {
      r === void 0 && (r = null);
      var o = r != null ? r : y(),
        a = v(C(n.getTime(), o)),
        i = Array.from({ length: e + 2 * d }, function (e, t) {
          return a - d + t;
        })
          .flatMap(function (e) {
            return f(t, e);
          })
          .map(function (e) {
            return { startMs: C(e.startMs, o), endMs: C(e.endMs, o) };
          });
      return Array.from({ length: e }, function (e, t) {
        var n = a + t;
        return {
          day: S(n),
          intervals: h(
            i.flatMap(function (e) {
              return g(e, n);
            }),
          ),
        };
      });
    }
    function _(e, t, n) {
      return (
        n === void 0 && (n = null),
        o("WAWebWorkHoursSchedule").getUtcOffsetMinutes(n, t.getTime()) !==
          o("WAWebWorkHoursSchedule").getUtcOffsetMinutes(
            e.timeZone,
            t.getTime(),
          )
      );
    }
    function f(e, t) {
      var n = S(t),
        r = t * u;
      return e.intervals
        .filter(function (e) {
          return e.day === n;
        })
        .map(function (t) {
          return {
            startMs: b(r + t.startMinute * s, e.timeZone),
            endMs: b(r + t.endMinute * s, e.timeZone),
          };
        })
        .filter(function (e) {
          return e.startMs < e.endMs;
        });
    }
    function g(e, t) {
      var n = t * u,
        r = Math.max(e.startMs, n),
        o = Math.min(e.endMs, n + u);
      return r >= o
        ? []
        : [
            {
              day: S(t),
              startMinute: Math.round((r - n) / s),
              endMinute: Math.round((o - n) / s),
            },
          ];
    }
    function h(e) {
      var t = [].concat(e).sort(function (e, t) {
        return e.startMinute - t.startMinute;
      });
      return t.reduce(function (e, t) {
        var n = e.length > 0 ? e[e.length - 1] : null;
        return n == null || t.startMinute > n.endMinute
          ? [].concat(e, [t])
          : [].concat(e.slice(0, -1), [
              babelHelpers.extends({}, n, {
                endMinute: Math.max(n.endMinute, t.endMinute),
              }),
            ]);
      }, []);
    }
    function y() {
      return new Intl.DateTimeFormat().resolvedOptions().timeZone;
    }
    function C(e, t) {
      var n = Math.floor(e / s) * s;
      return e + o("WAWebWorkHoursSchedule").getUtcOffsetMinutes(t, n) * s;
    }
    function b(e, t) {
      var n = o("WAWebWorkHoursSchedule").getUtcOffsetMinutes(t, e - u),
        r = o("WAWebWorkHoursSchedule").getUtcOffsetMinutes(t, e + u),
        a = e - n * s;
      if (o("WAWebWorkHoursSchedule").getUtcOffsetMinutes(t, a) === n) return a;
      var i = e - r * s;
      return o("WAWebWorkHoursSchedule").getUtcOffsetMinutes(t, i) === r
        ? i
        : o("WAWebWorkHoursSchedule").findOffsetTransition(t, i, a);
    }
    function v(e) {
      return Math.floor(e / u);
    }
    function S(t) {
      return m[(((t + c) % e) + e) % e];
    }
    ((l.getViewerWorkWeek = p), (l.isOtherTimeForViewer = _));
  },
  98,
);
