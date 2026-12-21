__d(
  "WAWebSharableEventCreationCelebration",
  ["$InternalEnum", "WALogger", "WAWebUserPrefsStore", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = n("$InternalEnum").Mirrored(["SharableEventCreationCelebrated"]),
      c = u.SharableEventCreationCelebrated;
    function d() {
      var t;
      try {
        t = r("WAWebUserPrefsStore").get(c);
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[sharable_event][celebration] reading celebration state failed",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          !1
        );
      }
      if (t === !0) return !1;
      try {
        r("WAWebUserPrefsStore").set(c, !0);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[sharable_event][celebration] saving celebration state failed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !1
        );
      }
      return !0;
    }
    ((l.SharableEventUserPrefs = u),
      (l.takeSharableEventCreationCelebration = d));
  },
  98,
);
