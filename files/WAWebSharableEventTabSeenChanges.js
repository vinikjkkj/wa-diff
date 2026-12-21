__d(
  "WAWebSharableEventTabSeenChanges",
  ["WALogger", "WAWebUserPrefsStore", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = "SharableEventTabSeenChanges";
    function c() {
      var e;
      return (e = d()) != null ? e : {};
    }
    function d() {
      var t;
      try {
        t = r("WAWebUserPrefsStore").get(u);
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[sharable_event][tab-seen] reading seen changes failed",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          null
        );
      }
      if (t == null || typeof t != "object" || Array.isArray(t)) return {};
      var n = {};
      return (
        Object.entries(t).forEach(function (e) {
          var t = e[0],
            r = e[1];
          typeof r == "number" && Number.isFinite(r) && (n[t] = r);
        }),
        n
      );
    }
    function m(e) {
      try {
        return (r("WAWebUserPrefsStore").set(u, e), !0);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[sharable_event][tab-seen] saving seen changes failed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !1
        );
      }
    }
    ((l.getSharableEventTabSeenChanges = c),
      (l.readSharableEventTabSeenChanges = d),
      (l.saveSharableEventTabSeenChanges = m));
  },
  98,
);
