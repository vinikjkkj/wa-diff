__d(
  "WAWebVoipCleanupExperiment",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebABPropsCache",
    "WAWebEnvironment",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = { arm: "none", offload: !1 };
    function c(e) {
      e.type === "web" && m(e) && p();
    }
    function d(t) {
      if (!m(t)) return u;
      var n = p();
      if (n == null) return u;
      try {
        var a =
            o("WAWebABPropsCache").getABPropExpoKey(
              "web_voip_lock_fix_cleanup",
            ) != null,
          i = n ? "test" : "control";
        return { arm: a ? i : "none", offload: n && !r("justknobx")._("7005") };
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: failed to resolve stats cleanup assignment",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          u
        );
      }
    }
    function m(e) {
      return !r("WAWebEnvironment").isWindows && e.usesWorkerForCleanup === !0;
    }
    function p() {
      try {
        return (
          o("WAWebABProps").getABPropConfigValue(
            "web_voip_lock_fix_cleanup",
          ) === !0
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: failed to read stats cleanup prop",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
    }
    ((l.exposeCleanupAtCallStart = c), (l.getCleanupAssignment = d));
  },
  98,
);
