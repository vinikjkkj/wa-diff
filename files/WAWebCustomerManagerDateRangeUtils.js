__d(
  "WAWebCustomerManagerDateRangeUtils",
  ["WAWebCustomerManagerDateFormatUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return t < e ? { start: t, end: e } : { start: e, end: t };
    }
    function s(t, n) {
      if (t == null || n == null) return [];
      for (
        var r = e(t, n), o = r.end, a = r.start, i = [], l = new Date(a);
        l <= o;
      )
        (i.push(new Date(l)), l.setDate(l.getDate() + 1));
      return i;
    }
    var u;
    function c(e) {
      return (
        (u = o(
          "WAWebCustomerManagerDateFormatUtils",
        ).getWAWebLocaleDateFormatter(u, {
          day: "numeric",
          month: "long",
          year: "numeric",
        })),
        u.formatter.format(e)
      );
    }
    function d(e, t) {
      return c(e) + " \u2013 " + c(t);
    }
    function m(t, n) {
      var r = e(t, n),
        o = r.end,
        a = r.start,
        i = Math.floor(
          new Date(
            a.getFullYear(),
            a.getMonth(),
            a.getDate(),
            0,
            0,
            0,
            0,
          ).getTime() / 1e3,
        ),
        l = Math.floor(
          new Date(
            o.getFullYear(),
            o.getMonth(),
            o.getDate(),
            23,
            59,
            59,
            999,
          ).getTime() / 1e3,
        );
      return { endSec: l, startSec: i };
    }
    ((l.normalizeRange = e),
      (l.getRangeHighlightDates = s),
      (l.formatDateLocalized = c),
      (l.formatRangeLocalized = d),
      (l.getCustomRangeSecondsBounds = m));
  },
  98,
);
