__d(
  "WAWebAboutExpiryUtils",
  ["WATimeUtils", "WAWeb-moment"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.duration,
        n = e.expiryTs,
        r = e.isPreset;
      return r || n == null
        ? t
        : m(new Date((n + o("WATimeUtils").getClockSkew()) * 1e3));
    }
    function s(e, t) {
      return e.date === t.date && e.time === t.time;
    }
    function u(e, t) {
      return typeof e == "number" || typeof t == "number" ? e === t : s(e, t);
    }
    function c(e, t) {
      var n, r;
      return (
        e.text === t.text &&
        ((n = e.emoji) != null ? n : null) ===
          ((r = t.emoji) != null ? r : null) &&
        u(e.expiry, t.expiry)
      );
    }
    var d = 30;
    function m(e) {
      var t = r("WAWeb-moment")(e).locale("en");
      return { date: t.format("YYYY-MM-DD"), time: t.format("HH:mm") };
    }
    var p = function () {
      var e = r("WAWeb-moment")().format("YYYY-MM-DD"),
        t = r("WAWeb-moment")().add(d, "days").format("YYYY-MM-DD");
      return [e, t];
    };
    function _(e) {
      var t = e.date,
        n = e.time,
        o = r("WAWeb-moment")(t + " " + n, "YYYY-MM-DD HH:mm", "en", !0);
      return o.isValid() && n !== "24:00" ? o.valueOf() : null;
    }
    function f(e) {
      return e == null ? 0 : Math.max(0, Math.floor((e - Date.now()) / 1e3));
    }
    function g(e, t) {
      for (var n = e; n > 0 && t(n); ) n -= 1;
      return n;
    }
    ((l.getStoredAboutExpiry = e),
      (l.isSameCustomTime = s),
      (l.matchesAboutValues = c),
      (l.getLocalDateTime = m),
      (l.getCustomDateBoundaries = p),
      (l.getCustomExpiryMs = _),
      (l.getCustomDurationSeconds = f),
      (l.getCustomSaveDuration = g));
  },
  98,
);
