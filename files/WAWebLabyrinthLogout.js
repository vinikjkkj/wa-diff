__d(
  "WAWebLabyrinthLogout",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebLabyrinthFailureLogger",
    "cr:19085",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 1e4,
      u = r("JSResourceForInteraction")("WAWebLabyrinthDebugStorage").__setRef(
        "WAWebLabyrinthLogout",
      );
    async function c() {
      d();
      try {
        var t = await o("WAPromiseTimeout").promiseTimeout(u.load(), s),
          n = t.destroy;
        await n();
      } catch (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "destroyStorage: loading Labyrinth debug storage failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("labyrinth-debug-storage-load-failed");
      }
    }
    function d() {
      try {
        var e;
        (e = m()) == null || e.stopLabyrinthCompanionOnboarding();
      } catch (e) {
        o("WAWebLabyrinthFailureLogger")
          .labyrinthFailureLogger(e)
          .mustfix("[labyrinth-companion-onboarding] stop failed");
      }
    }
    function m() {
      return n("cr:19085");
    }
    ((l.clearLabyrinthAtLogout = c),
      (l.stopLabyrinthCompanionOnboardingIfEnabled = d));
  },
  98,
);
