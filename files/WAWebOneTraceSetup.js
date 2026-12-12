__d(
  "WAWebOneTraceSetup",
  [
    "LongAnimationFrameConfig",
    "OneTraceQPLLogger",
    "WAWebEncryptedRid",
    "WAWebEnvironment",
    "WAWebLoggedOutSeparationGating",
    "WAWebUserPrefsIndexedDBStorage",
    "gkx",
    "justknobx",
    "one-trace",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = !1;
    function s() {
      if (!e) {
        var t;
        ((e = !0),
          r("one-trace").subscribe("trace-start", function (e) {
            o("OneTraceQPLLogger").initQPL(m(e), e);
          }),
          r("one-trace").subscribe("trace-end", function (e) {
            var t = m(e);
            (r("one-trace").addAnnotations(e.annotations, {
              string: babelHelpers.extends(
                {
                  subplatform: r("WAWebEnvironment").isWindows
                    ? "hybrid"
                    : "web",
                  environment: r("WAWebEnvironment").getEnvironment(),
                  encrypted_rid:
                    o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb
                      .loadedUserPrefs != null
                      ? o("WAWebEncryptedRid").getEncryptedRid()
                      : "",
                  logged_out_separation: o(
                    "WAWebLoggedOutSeparationGating",
                  ).getLoggedOutSeparationExperiment(),
                },
                d(e.traceType, t),
              ),
              bool: { is_compiler_enabled: r("gkx")("7685") },
            }),
              o("OneTraceQPLLogger").logQPL(t, e));
          }),
          r("one-trace").setup({
            Image: { enableTracking: !1 },
            Longtask: { enableTracking: !1 },
            LoAF: {
              enableTracking: !0,
              enableLogging: function () {
                return o("LongAnimationFrameConfig").shouldLogLoAF(
                  "" + 0x97e965c4439a,
                );
              },
              enableScriptPositionConversion: function () {
                return r("justknobx")._("5031");
              },
              config: o("LongAnimationFrameConfig").getLoAFAppConfig(
                "" + 0x97e965c4439a,
              ),
            },
            INP: {
              enableTracking: (t = r("gkx"))("18542"),
              logReactStack: !1,
              logReactStackHash: !1,
            },
            Responsiveness: { enableTracking: t("18542") },
            Scroll: { enableTracking: t("18842") },
            Typing: { enableTracking: t("19206") },
          }));
      }
    }
    var u = Object.freeze({}),
      c = new Set(["INP", "LONG_ANIMATION_FRAME"]);
    function d(e, t) {
      return t == null || !c.has(e)
        ? u
        : {
            pf_composer_events: r("justknobx")._("8647")
              ? "composer_on"
              : "composer_off",
            pf_reply_events: r("justknobx")._("1608")
              ? "reply_on"
              : "reply_off",
          };
    }
    function m(e) {
      var t;
      switch (e.traceType) {
        case "IMAGE":
          return null;
        case "SCROLL":
          return r("qpl")._(802952254, "1042");
        case "LONG_ANIMATION_FRAME":
          return ((t = e.annotations.bool) == null
            ? void 0
            : t.isLoggingSample) === !0
            ? r("qpl")._(802951449, "2884")
            : null;
        case "LONGTASK":
          return null;
        case "TYPING":
          return r("qpl")._(802948194, "3732");
        case "RESPONSIVENESS":
          return r("qpl")._(802960199, "1272");
        case "INP":
          return r("qpl")._(802947073, "3733");
      }
      return null;
    }
    l.default = s;
  },
  98,
);
