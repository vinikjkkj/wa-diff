__d(
  "WAWebLeadStageObserver",
  ["WALogger", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e, t, n) {
      return t === n
        ? null
        : u(function () {
            return e == null
              ? void 0
              : e({ affectedCustomerCount: 1, newStage: n, previousStage: t });
          });
    }
    function u(t) {
      try {
        return t();
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[lists] lead stage observer failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("lists-lead-stage-observer-failed"),
          null
        );
      }
    }
    ((l.observeLeadStageWrite = s), (l.notifyLeadStageObserver = u));
  },
  98,
);
