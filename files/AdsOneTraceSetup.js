__d(
  "AdsOneTraceSetup",
  [
    "AdsALReactUtils",
    "AdsAccountStore",
    "AdsPerfInteractionLogDataUtil",
    "ExecutionEnvironment",
    "FBLogger",
    "JSSchedulerLoomProvider",
    "JSSelfProfilerLoomProvider",
    "LongAnimationFrameConfig",
    "OneTraceQPLLogger",
    "QPLLoomProvider",
    "ResourceTimingLoomProvider",
    "cr:16473",
    "cr:16474",
    "getReactComponentStackFromDOMElement_THIS_CAN_BREAK",
    "gkx",
    "justknobx",
    "one-trace",
    "qpl",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("requireDeferred")("AdsManagerLayoutShiftBreadcrumbs").__setRef(
        "AdsOneTraceSetup",
      ),
      u = new Set([
        r("QPLLoomProvider").loomProviderId,
        r("JSSelfProfilerLoomProvider").loomProviderId,
        r("JSSchedulerLoomProvider").loomProviderId,
        r("ResourceTimingLoomProvider").loomProviderId,
      ]),
      c = 1e3 * 60 * 2,
      d = r("justknobx")._("1520"),
      m = r("justknobx")._("4116"),
      p = !1,
      _ = null;
    function f(e) {
      var t = new URL(e),
        n = t.origin + t.pathname;
      return n;
    }
    function g(e) {
      var t;
      return ((t = e.annotations.string) == null
        ? void 0
        : t.inputEventType) === "mouseover"
        ? d
        : !0;
    }
    function h(e) {
      var t;
      switch (e.traceType) {
        case "SCROLL":
          return r("qpl")._(933036033, "3352");
        case "INP":
          return g(e) ? r("qpl")._(933042198, "927") : null;
        case "LONGTASK":
          return r("gkx")("3055") ? r("qpl")._(933036036, "3613") : null;
        case "LONG_ANIMATION_FRAME":
          return ((t = e.annotations.bool) == null
            ? void 0
            : t.isLoggingSample) === !0
            ? r("qpl")._(933051648, "3168")
            : null;
        case "RESPONSIVENESS":
          return r("qpl")._(933036034, "1471");
        case "TYPING":
          return r("qpl")._(933036038, "3119");
      }
      return null;
    }
    function y() {
      p ||
        ((p = !0),
        r("justknobx")._("3242") &&
          s.onReady(function (e) {
            return e.startAdsManagerLayoutShiftBreadcrumbs();
          }),
        (e || (e = r("ExecutionEnvironment"))).canUseDOM &&
          r("gkx")("9419") &&
          document.addEventListener(
            "click",
            function (e) {
              _ = null;
              var t = e.target;
              if (t instanceof Element) {
                var n;
                _ =
                  (n =
                    o("AdsALReactUtils").getReactComponentName_THIS_CAN_BREAK(
                      t,
                    )) != null
                    ? n
                    : null;
              }
            },
            !0,
          ),
        r("one-trace").setup({
          Image: { enableTracking: !1 },
          INP: {
            enableTracking: !0,
            getReactComponentStackFromDOMElement: r(
              "getReactComponentStackFromDOMElement_THIS_CAN_BREAK",
            ),
            eventTimingCallback: function (t, n) {
              var e = f(document.URL);
              r("one-trace").addAnnotations(n.annotations, {
                string: { sanitizedURL: e },
              });
              var a = o(
                "AdsPerfInteractionLogDataUtil",
              ).getAdsObjectSelectedIds();
              r("one-trace").addAnnotations(n.annotations, {
                string_array: babelHelpers.extends({}, a),
              });
              var i = t.target,
                l = null;
              if (i instanceof Element) {
                var s;
                (m &&
                  (i == null ? void 0 : i.isConnected) === !1 &&
                  r("FBLogger")("ads-one-trace").warn(
                    "INP target is not connected",
                  ),
                  (l =
                    (s =
                      o("AdsALReactUtils").getReactComponentName_THIS_CAN_BREAK(
                        i,
                      )) != null
                      ? s
                      : l));
              } else t.name === "click" && _ != null && (l = _);
              r("one-trace").addAnnotations(n.annotations, {
                string: { reactComponentName: l },
              });
            },
            logReactStack: r("gkx")("504"),
            logReactStackHash: !1,
            overrideDelayedEventTypeFilter: ["click", "keyup", "mouseover"],
          },
          Longtask: { enableTracking: !0 },
          LoAF: {
            enableTracking: !0,
            enableLogging: function () {
              return o("LongAnimationFrameConfig").shouldLogLoAF(
                "119211728144504",
              );
            },
            enableScriptPositionConversion: function () {
              return r("justknobx")._("5031");
            },
            config: o("LongAnimationFrameConfig").getLoAFAppConfig(
              "119211728144504",
            ),
          },
          Responsiveness: {
            enableTracking: r("gkx")("21520"),
            sessionInterval: r("gkx")("407") ? c : null,
            logSubspans: !1,
          },
          Scroll: { enableTracking: !0 },
          Typing: { enableTracking: r("gkx")("21522") },
          enableCPUPressureTracking: r("gkx")("817"),
          includeInteractionTracePolicy: !0,
        }),
        r("one-trace").subscribe("trace-start", function (e) {
          (n("cr:16474") == null || n("cr:16474").start(e, u),
            n("cr:16473") == null || n("cr:16473").start(e, u),
            o("OneTraceQPLLogger").initQPL(h(e), e));
        }),
        r("one-trace").subscribe("trace-end", function (e) {
          (r("one-trace").addAnnotations(e.annotations, {
            string: {
              ad_account_id: r("AdsAccountStore").getSelectedAccountID(),
            },
          }),
            o("OneTraceQPLLogger").logQPL(h(e), e),
            n("cr:16474") == null || n("cr:16474").end(e),
            n("cr:16473") == null || n("cr:16473").end(e));
        }));
    }
    l.default = y;
  },
  98,
);
