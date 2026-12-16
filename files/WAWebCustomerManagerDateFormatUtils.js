__d(
  "WAWebCustomerManagerDateFormatUtils",
  ["WALogger", "WAWebL10N", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d;
    function m(t) {
      if (t == null || t === 0) return "\u2014";
      try {
        return (
          (u = f(u, { day: "numeric", month: "short", year: "numeric" })),
          u.formatter.format(t * 1e3)
        );
      } catch (t) {
        return (
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[CustomerManager] formatCustomerDate failed: ",
                "",
              ])),
            r("getErrorSafe")(t).name,
          ),
          "\u2014"
        );
      }
    }
    function p(e) {
      if (e == null || e === 0) return "\u2014";
      try {
        return (
          (c = f(c, {
            calendar: "gregory",
            day: "numeric",
            month: "short",
            timeZone: "UTC",
          })),
          c.formatter.format(e * 1e3)
        );
      } catch (e) {
        return (
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[CustomerManager] formatCustomerBirthday failed: ",
                "",
              ])),
            r("getErrorSafe")(e).name,
          ),
          "\u2014"
        );
      }
    }
    function _(e) {
      return (
        (d = f(d, { calendar: "gregory", month: "long", timeZone: "UTC" })),
        d.formatter.format(Date.UTC(2e3, e - 1, 1))
      );
    }
    function f(e, t) {
      var n = r("WAWebL10N").getFullLocale();
      return e != null && e.locale === n
        ? e
        : { formatter: new Intl.DateTimeFormat(n, t), locale: n };
    }
    ((l.formatCustomerDate = m),
      (l.formatCustomerBirthday = p),
      (l.formatBirthMonth = _),
      (l.getWAWebLocaleDateFormatter = f));
  },
  98,
);
