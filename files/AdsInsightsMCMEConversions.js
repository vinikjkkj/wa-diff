__d(
  "AdsInsightsMCMEConversions",
  ["fbt", "Base64"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = "mcme_custom_event.",
      u = "offsite_conversion.fb_pixel_custom.",
      c = "app_custom_event.";
    function d(e, t) {
      for (
        var n = Array.from(e, function (e) {
            var t;
            return (t = e.codePointAt(0)) != null ? t : 0;
          }),
          r = Array.from(t, function (e) {
            var t;
            return (t = e.codePointAt(0)) != null ? t : 0;
          }),
          o = 0;
        o < Math.min(n.length, r.length);
        o++
      ) {
        var a = n[o] - r[o];
        if (a !== 0) return a;
      }
      return n.length - r.length;
    }
    function m(t) {
      if (t == null) return null;
      var n = t.indexOf(":");
      if (n >= 0 && t.slice(0, n) !== "conversions") return null;
      var o = n < 0 ? t : t.slice(n + 1);
      if (!o.startsWith(e)) return null;
      var a = new Set(),
        i = new Set(),
        l = null;
      for (var s of o.slice(e.length).split(".")) {
        var m = void 0;
        try {
          if (((m = r("Base64").decode(s)), r("Base64").encode(m) !== s))
            return null;
        } catch (e) {
          return null;
        }
        if (l != null && d(l, m) >= 0) return null;
        if (((l = m), m.startsWith(u))) {
          var p = m.slice(u.length);
          if (p === "" || /^ *$/.test(p) || /[\x00-\x1f\x7f]/.test(p))
            return null;
          a.add(p);
        } else if (m.startsWith(c)) {
          var _ = m.slice(c.length);
          if (_ === "" || /^ *$/.test(_) || /[\x00-\x1f\x7f]/.test(_))
            return null;
          i.add(_);
        } else return null;
      }
      return { webEventNames: Array.from(a), appEventNames: Array.from(i) };
    }
    function p(e) {
      var t = e.webEventNames.length > 0,
        n = e.appEventNames.length > 0,
        r = Array.from(new Set([].concat(e.webEventNames, e.appEventNames)));
      if (r.length === 0) return null;
      var o = r.length === 1 ? r[0] : null;
      return o != null
        ? t && n
          ? s._(/*BTDS*/ "", [s._param("custom event name", o)])
          : t
            ? s._(/*BTDS*/ "", [s._param("custom event name", o)])
            : s._(/*BTDS*/ "", [s._param("custom event name", o)])
        : t && n
          ? s._(/*BTDS*/ "")
          : t
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "");
    }
    ((l.getMCMEIndicatorCustomEvents = m),
      (l.format3COCustomEventResultLabel = p));
  },
  226,
);
