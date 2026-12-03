__d(
  "WAWebSyncdAfterPersistCallbacks",
  ["WALogger", "WAWebSyncdConst", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e, t) {
      if (e.actionState === o("WAWebSyncdConst").SyncActionState.Success) {
        var n = e.afterPersist;
        n != null && t.push(n);
      }
    }
    function u(t) {
      for (var n of t)
        try {
          n();
        } catch (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "syncd: after persistence callback failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("syncd: after persistence callback failed");
        }
    }
    ((l.collectAfterPersistCallback = s), (l.runAfterPersistCallbacks = u));
  },
  98,
);
