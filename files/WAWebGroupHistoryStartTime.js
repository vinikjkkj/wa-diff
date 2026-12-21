__d(
  "WAWebGroupHistoryStartTime",
  ["WATimeUtils", "WAWebClock", "WAWebL10N"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      t === void 0 && (t = o("WATimeUtils").unixTime());
      var n = new Date(e * 1e3),
        a = n.getFullYear() === new Date(t * 1e3).getFullYear();
      return new Intl.DateTimeFormat(r("WAWebL10N").getFullLocale(), {
        month: "short",
        day: "numeric",
        year: a ? void 0 : "numeric",
        hour: "numeric",
        minute: "2-digit",
        hourCycle: o("WAWebClock").Clock.getIs24Hour() ? "h23" : "h12",
      }).format(n);
    }
    l.formatGroupHistoryStartTime = e;
  },
  98,
);
