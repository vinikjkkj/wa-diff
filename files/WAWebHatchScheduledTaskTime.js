__d(
  "WAWebHatchScheduledTaskTime",
  [
    "WAWeb-moment",
    "WAWebClock",
    "WAWebFbtIntlList",
    "WAWebL10N",
    "WAWebL10NCoerceToFBLocale",
    "fbs",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "UTC",
      s = { day: 7, month: 1, year: 2024 },
      u = "en-US-u-ca-gregory-nu-latn",
      c = 6e4,
      d = 864e5,
      m = ["year", "month", "day", "hour", "minute", "second"],
      p = {
        day: "numeric",
        hour: "numeric",
        hourCycle: "h23",
        minute: "numeric",
        month: "numeric",
        second: "numeric",
        year: "numeric",
      };
    function _(e) {
      var t = e.day,
        n = e.hour,
        r = e.minute,
        o = e.month,
        a = e.second,
        i = e.year;
      return new Date(Date.UTC(i, o - 1, t, n, r, a));
    }
    function f(e, t, n) {
      for (
        var r = A(t),
          o = _(e).getTime(),
          a = [o - d, o + d].map(function (e) {
            return N(r, e) - e;
          }),
          i = a[0],
          l = a[1],
          s = function (t) {
            var e = [t - i, t - l].filter(function (e) {
              return N(r, e) === t;
            });
            if (e.length > 0) return { v: Math.min.apply(Math, e) <= n };
          },
          u,
          m = o;
        m < o + d;
        m += c
      )
        if (((u = s(m)), u)) return u.v;
      return o - i <= n;
    }
    function g(e) {
      if (e != null)
        try {
          return new Intl.DateTimeFormat(void 0, {
            timeZone: e,
          }).resolvedOptions().timeZone;
        } catch (e) {
          return;
        }
    }
    function h() {
      var e,
        t = r("WAWebL10N").getLocale().replace("_", "-"),
        n = M(t),
        o = r("WAWebL10N").getFullLocale(),
        a = r("WAWeb-moment").locale();
      if (n == null) return a;
      var i = w(a) != null ? [o, a] : [o];
      return (e = i.find(function (e) {
        return M(e) === n;
      })) != null
        ? e
        : Intl.DateTimeFormat.supportedLocalesOf(t).length > 0
          ? D(t, n, o)
          : a;
    }
    function y(e, t) {
      return new Intl.DateTimeFormat(h(), {
        hour: "numeric",
        hourCycle: o("WAWebClock").Clock.getIs24Hour() ? "h23" : "h12",
        minute: "numeric",
        timeZone: t,
      }).format(e);
    }
    function C(e, t) {
      return new Intl.DateTimeFormat(h(), {
        day: "numeric",
        month: "short",
        timeZone: t,
        weekday: "short",
      }).format(e);
    }
    function b(e, t) {
      return new Intl.DateTimeFormat(h(), {
        timeZone: t,
        weekday: "short",
      }).format(e);
    }
    function v(e, t) {
      return new Intl.DateTimeFormat(h(), {
        day: "numeric",
        month: "numeric",
        timeZone: t,
        year: "numeric",
      }).format(e);
    }
    function S(e, t) {
      return t === "hours" && e === 1
        ? R()
        : t === "hours"
          ? r("fbs")
              ._(/*BTDS*/ "", [r("fbs")._plural(e, "count")])
              .toString()
          : t === "minutes"
            ? r("fbs")
                ._(/*BTDS*/ "", [r("fbs")._plural(e, "count")])
                .toString()
            : t === "seconds"
              ? r("fbs")
                  ._(/*BTDS*/ "", [r("fbs")._plural(e, "count")])
                  .toString()
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      t,
                  );
                })();
    }
    function R() {
      return r("fbs")._(/*BTDS*/ "").toString();
    }
    function L(t) {
      var n = t.hour,
        r = t.minute;
      return y(
        _(babelHelpers.extends({}, s, { hour: n, minute: r, second: 0 })),
        e,
      );
    }
    function E(t) {
      return b(
        _(
          babelHelpers.extends({}, s, {
            day: s.day + t,
            hour: 0,
            minute: 0,
            second: 0,
          }),
        ),
        e,
      );
    }
    function k(e) {
      var t = h(),
        n = new Intl.NumberFormat(t).format(e);
      return (function (e) {
        return e === "zero"
          ? r("fbs")
              ._(/*BTDS*/ "", [r("fbs")._param("day", n)])
              .toString()
          : e === "one"
            ? r("fbs")
                ._(/*BTDS*/ "", [r("fbs")._param("day", n)])
                .toString()
            : e === "two"
              ? r("fbs")
                  ._(/*BTDS*/ "", [r("fbs")._param("day", n)])
                  .toString()
              : e === "few"
                ? r("fbs")
                    ._(/*BTDS*/ "", [r("fbs")._param("day", n)])
                    .toString()
                : e === "many"
                  ? r("fbs")
                      ._(/*BTDS*/ "", [r("fbs")._param("day", n)])
                      .toString()
                  : r("fbs")
                      ._(/*BTDS*/ "", [r("fbs")._param("day", n)])
                      .toString();
      })(new Intl.PluralRules(t, { type: "ordinal" }).select(e));
    }
    function I(t, n) {
      var r = _({
        day: n,
        hour: 0,
        minute: 0,
        month: t,
        second: 0,
        year: s.year,
      });
      return r.getUTCDate() !== n
        ? null
        : new Intl.DateTimeFormat(h(), {
            calendar: "gregory",
            day: "numeric",
            month: "long",
            timeZone: e,
          }).format(r);
    }
    function T(e) {
      return r("WAWebFbtIntlList")(
        e,
        r("WAWebFbtIntlList").CONJUNCTIONS.AND,
        r("WAWebFbtIntlList").DELIMITERS.COMMA,
      ).toString();
    }
    function D(e, t, n) {
      var a,
        i = w(n);
      return i != null &&
        !t.endsWith("-") &&
        o("WAWebL10NCoerceToFBLocale").coerceWAWebL10nLocaleToFBLocale(n) ===
          r("WAWebL10N").getLocale() &&
        (a = x(t, i)) != null
        ? a
        : e;
    }
    function x(e, t) {
      var n = $(e, t);
      if (w(P(n)) === t) return n;
      var r = e.split("-")[0],
        a = o("WAWebL10NCoerceToFBLocale")
          .coerceWAWebL10nLocaleToFBLocale(r + "-" + t)
          .replace("_", "-");
      return M(a) === e ? a : null;
    }
    function $(e, t) {
      var n = e.split("-")[0] + "-" + t;
      return M(n) === e ? n : e + "-" + t;
    }
    function P(e) {
      try {
        return new Intl.DateTimeFormat(e).resolvedOptions().locale;
      } catch (e) {
        return "";
      }
    }
    function N(e, t) {
      var n = e.formatToParts(t),
        r = m.map(function (e) {
          var t;
          return Number(
            (t = n.find(function (t) {
              return t.type === e;
            })) == null
              ? void 0
              : t.value,
          );
        }),
        o = r[0],
        a = r[1],
        i = r[2],
        l = r[3],
        s = r[4],
        u = r[5];
      return Date.UTC(o, a - 1, i, l, s, u);
    }
    function M(e) {
      try {
        var t = new Intl.Locale(e).maximize(),
          n = t.language,
          r = t.script;
        return n + "-" + (r != null ? r : "");
      } catch (e) {
        return null;
      }
    }
    function w(e) {
      try {
        return new Intl.Locale(e).region;
      } catch (e) {
        return null;
      }
    }
    function A(e) {
      return new Intl.DateTimeFormat(
        u,
        babelHelpers.extends({}, p, { timeZone: g(e) }),
      );
    }
    ((l.WALL_CLOCK_TIME_ZONE = e),
      (l.getWallClockDate = _),
      (l.hasWallClockPassed = f),
      (l.getKnownTimeZone = g),
      (l.getHatchDateLocale = h),
      (l.formatTime = y),
      (l.formatDay = C),
      (l.formatNumericDate = v),
      (l.formatInterval = S),
      (l.formatHourly = R),
      (l.formatTimeOfDay = L),
      (l.formatWeekdayNumber = E),
      (l.formatOrdinalDay = k),
      (l.formatMonthDay = I),
      (l.formatConjunctionList = T));
  },
  226,
);
