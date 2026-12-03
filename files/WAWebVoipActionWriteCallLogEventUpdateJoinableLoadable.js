__d(
  "WAWebVoipActionWriteCallLogEventUpdateJoinableLoadable",
  ["JSResourceForInteraction", "WALogger", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    async function s(t) {
      try {
        var n = await r("JSResourceForInteraction")(
            "WAWebVoipActionWriteCallLogEventUpdateJoinable",
          )
            .__setRef("WAWebVoipActionWriteCallLogEventUpdateJoinableLoadable")
            .load(),
          a = n.cleanupJoinableCallLog;
        await a(t);
      } catch (n) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: joinable call log cleanup failed for ",
                "",
              ])),
            t,
          )
          .catching(r("getErrorSafe")(n));
      }
    }
    l.cleanupJoinableCallLogLoadable = s;
  },
  98,
);
