__d(
  "WAWebShortcakeLinkingPqGating",
  ["WALogger", "getErrorSafe", "gkx"],
  function (t, n, r, o, a, i, l) {
    var e;
    function s() {
      return c("wa_web_shortcake_pq_enabled", function () {
        return r("gkx")("30543");
      });
    }
    function u() {
      return (
        s() &&
        c("wa_web_shortcake_classic_disabled", function () {
          return r("gkx")("30544");
        })
      );
    }
    function c(t, n) {
      try {
        return n();
      } catch (n) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Shortcake: GK ",
                  " read failed, treating it as off",
                ])),
              t,
            )
            .catching(r("getErrorSafe")(n)),
          !1
        );
      }
    }
    ((l.isShortcakePqOfferEnabled = s),
      (l.isShortcakeClassicOfferDisabled = u));
  },
  98,
);
