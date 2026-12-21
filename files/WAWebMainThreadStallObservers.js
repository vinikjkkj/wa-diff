__d(
  "WAWebMainThreadStallObservers",
  ["WALogger", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Set();
    function u(e) {
      return (
        s.add(e),
        function () {
          s.delete(e);
        }
      );
    }
    function c(t, n, a) {
      for (var i of s)
        try {
          i(t, n, a);
        } catch (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[metric-attribution] main thread stall observer failed",
                ])),
            )
            .catching(r("getErrorSafe")(t));
        }
    }
    ((l.addMainThreadStallObserver = u),
      (l.notifyMainThreadStallObservers = c));
  },
  98,
);
