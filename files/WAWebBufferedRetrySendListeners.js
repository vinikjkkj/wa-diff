__d(
  "WAWebBufferedRetrySendListeners",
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
    function c(t) {
      s.forEach(function (n) {
        try {
          n(t);
        } catch (t) {
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[offline-delivery-receipt] buffered retry send listener failed: ",
                "",
              ])),
            r("getErrorSafe")(t).name,
          );
        }
      });
    }
    ((l.addBufferedRetrySendListener = u), (l.notifyBufferedRetrySend = c));
  },
  98,
);
