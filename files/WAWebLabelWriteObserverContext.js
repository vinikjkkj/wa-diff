__d(
  "WAWebLabelWriteObserverContext",
  ["WALogger", "getErrorSafe", "react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = (s || (s = o("react"))).createContext,
      c = u(null);
    function d(t, n) {
      try {
        t == null ||
          t.onLabelCreate == null ||
          t.onLabelCreate(
            n.then(
              function (e) {
                return e == null ? null : String(e);
              },
              function () {
                return null;
              },
            ),
          );
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[lists] label create observer failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("lists-label-create-observer-failed");
      }
    }
    ((l.LabelWriteObserverContext = c), (l.notifyLabelCreate = d));
  },
  98,
);
