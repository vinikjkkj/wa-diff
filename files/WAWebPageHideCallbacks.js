__d(
  "WAWebPageHideCallbacks",
  ["WALogger", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Set();
    function u(e) {
      s.add(e);
    }
    function c() {
      for (var t of s)
        try {
          t();
        } catch (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[page-hide] callback failed",
                ])),
            )
            .catching(r("getErrorSafe")(t));
        }
    }
    ((l.addPageHideCallback = u), (l.runPageHideCallbacks = c));
  },
  98,
);
