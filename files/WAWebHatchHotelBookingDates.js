__d(
  "WAWebHatchHotelBookingDates",
  ["WAWebClock", "WAWebL10N"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = /^\d{4}-\d{2}-\d{2}$/,
      s =
        /^(\d{4})-(\d{2})-(\d{2})[Tt ](\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?([Zz]|[+-]\d{2}:\d{2})$/;
    function u(e, t) {
      var n = d(e.checkIn),
        o = d(e.checkOut);
      if (n == null || o == null || o < n)
        return e.checkIn + " \u2013 " + e.checkOut;
      var a = new Date(t).getFullYear(),
        i =
          new Date(n).getUTCFullYear() === a &&
          new Date(o).getUTCFullYear() === a;
      return new Intl.DateTimeFormat(r("WAWebL10N").getFullLocale(), {
        day: "numeric",
        month: "short",
        timeZone: "UTC",
        weekday: "short",
        year: i ? void 0 : "numeric",
      }).formatRange(new Date(n), new Date(o));
    }
    function c(e, t) {
      var n = s.exec(e.trim());
      if (n == null) return e;
      var a = n[1],
        i = n[2],
        l = n[3],
        u = n[4],
        c = n[5],
        d = n[6],
        p = n[7],
        _ = [a, i, l, u, c, d != null ? d : "0"].map(Number),
        f = new Date(Date.UTC(_[0], _[1] - 1, _[2], _[3], _[4], _[5])),
        g =
          f.getUTCFullYear() === _[0] &&
          f.getUTCMonth() === _[1] - 1 &&
          f.getUTCDate() === _[2] &&
          f.getUTCHours() === _[3] &&
          f.getUTCMinutes() === _[4] &&
          f.getUTCSeconds() === _[5];
      if (!g) return e;
      var h = p.toUpperCase() === "Z";
      return !h && !m(p)
        ? e
        : new Intl.DateTimeFormat(r("WAWebL10N").getFullLocale(), {
            day: "numeric",
            hour: "numeric",
            hourCycle: o("WAWebClock").Clock.getIs24Hour() ? "h23" : "h12",
            minute: "2-digit",
            month: "short",
            timeZone: h ? t : "UTC",
            timeZoneName: h ? "short" : void 0,
            year: "numeric",
          }).format(f);
    }
    function d(t) {
      var n = Date.parse(t + "T12:00:00Z");
      return e.test(t) &&
        !Number.isNaN(n) &&
        new Date(n).toISOString().slice(0, 10) === t
        ? n
        : null;
    }
    function m(e) {
      var t = Number(e.slice(1, 3)),
        n = Number(e.slice(4, 6));
      return t <= 23 && n <= 59;
    }
    ((l.formatHatchStayDates = u), (l.formatHatchCancellationDeadline = c));
  },
  98,
);
