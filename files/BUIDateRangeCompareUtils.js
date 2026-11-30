__d(
  "BUIDateRangeCompareUtils",
  [
    "invariant",
    "BUIDateRangeComparePresets",
    "BUIDateRangeConsts",
    "BUIDateRangeUtils",
    "Locale",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = 100;
    function u(e) {
      var t = e.date,
        n = e.flags,
        a = e.selection,
        i = n.isOddClick,
        l = n.shouldSetCompareInterval,
        u = a.compareInterval,
        c = a.comparePreset,
        d = a.interval;
      if (
        ((d && u) || s(0, 3487),
        l
          ? ((u = i
              ? o("BUIDateRangeUtils").setIntervalStart(u, t)
              : o("BUIDateRangeUtils").setIntervalEnd(u, t)),
            (l = i),
            (c = o("BUIDateRangeUtils").CUSTOM.value))
          : ((d = i
              ? o("BUIDateRangeUtils").setIntervalStart(d, t)
              : o("BUIDateRangeUtils").setIntervalEnd(d, t)),
            (l = !i),
            !i && c && c !== o("BUIDateRangeUtils").CUSTOM.value && (l = !1)),
        c && c !== o("BUIDateRangeUtils").CUSTOM.value)
      ) {
        var m = r("BUIDateRangeComparePresets")[c];
        d && (u = m.calculateInterval(d));
      }
      return {
        compareInterval: u,
        comparePreset: c,
        interval: d,
        shouldSetCompareInterval: l,
      };
    }
    function c(e, t) {
      var n = r("BUIDateRangeComparePresets")[t];
      if (n) return n.calculateInterval(e);
    }
    function d(e, t) {
      return !e ||
        !t ||
        e.start.isAfterOrEqual(t.end.subtractDays(1)) ||
        e.end.subtractDays(1).isBeforeOrEqual(t.start)
        ? null
        : e.start.isBefore(t.start)
          ? o("BUIDateRangeUtils").createInterval(
              t.start,
              t.end.min(e.end).subtractDays(1),
            )
          : o("BUIDateRangeUtils").createInterval(
              e.start,
              e.end.min(t.end).subtractDays(1),
            );
    }
    function m(e, t) {
      var n = e.getDayOfWeek(),
        r = t ? "0 6px 6px 0" : "0 3px 3px 0",
        a = t ? "6px 0 0 6px" : "3px 0 0 3px";
      return n === 0
        ? o("Locale").isRTL()
          ? r
          : a
        : n === 6
          ? o("Locale").isRTL()
            ? a
            : r
          : null;
    }
    function p(e, t, n) {
      return !n && !t && e
        ? null
        : {
            intervalType: t
              ? o("BUIDateRangeConsts").BUIDateRangeIntervalType
                  .COMPARE_INTERVAL
              : o("BUIDateRangeConsts").BUIDateRangeIntervalType.INTERVAL,
            position: e
              ? o("BUIDateRangeConsts").BUIDateRangeIntervalPositionType.START
              : o("BUIDateRangeConsts").BUIDateRangeIntervalPositionType.END,
          };
    }
    ((l.calculateDateRangeOnClick = u),
      (l.getCompareInterval = c),
      (l.getOverlap = d),
      (l.getBorderRadius = m),
      (l.getCompareHeaderHighlightState = p),
      (l.COMPARE_LABEL_SINGLE_DAY_WIDTH = e));
  },
  98,
);
