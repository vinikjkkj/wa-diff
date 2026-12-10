__d(
  "WAWebMetaAiThreadCreationRequest",
  ["Promise", "WALogger", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = null;
    function c(t) {
      if (u != null) return (s || (s = n("Promise"))).resolve(null);
      var a = (s || (s = n("Promise")))
        .resolve()
        .then(t)
        .catch(function (t) {
          return (
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "Meta AI creation request failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("meta-ai-thread-creation-request-failed"),
            { type: "failure", reason: "failed" }
          );
        })
        .finally(function () {
          u = null;
        });
      return ((u = a), a);
    }
    l.coordinateMetaAiThreadCreation = c;
  },
  98,
);
