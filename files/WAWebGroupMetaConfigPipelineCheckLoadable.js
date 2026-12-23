__d(
  "WAWebGroupMetaConfigPipelineCheckLoadable",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebGroupMetaConfigGating",
    "WAWebLazyLoadedRetriable",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 0.01,
      u = r("WAWebLazyLoadedRetriable")(async function () {
        return r("JSResourceForInteraction")(
          "WAWebGroupMetaConfigPipelineCheck",
        )
          .__setRef("WAWebGroupMetaConfigPipelineCheckLoadable")
          .load();
      }, "WAWebGroupMetaConfigPipelineCheck");
    function c(t) {
      o("WAWebGroupMetaConfigGating").isGroupMetaConfigEnabled() &&
        u()
          .then(function (e) {
            var n = e.logGroupMetaConfigPipelineCheck;
            return n(t);
          })
          .catch(function (t) {
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-mc] pipeline check failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("group-mc-pipeline-check-failed", { sampling: s });
          });
    }
    l.maybeLogGroupMetaConfigPipelineCheck = c;
  },
  98,
);
