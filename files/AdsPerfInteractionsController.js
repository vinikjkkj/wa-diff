__d(
  "AdsPerfInteractionsController",
  [
    "AMRelayRequestMetadataEvent",
    "AdsErrorSetup",
    "AdsInteractionTriggerEmitter",
    "AdsManagerErrorUtils",
    "AdsManagerInteractionQuickLogModule",
    "AdsMgmtQPLLogger",
    "AdsPerfFELabsRegressionInjectionConstants",
    "AdsPerfInteractionAddSpansUtil",
    "AdsPerfInteractionConstants",
    "AdsPerfInteractionLogDataUtil",
    "AdsPerfInteractionSLITimeoutReclassification",
    "AdsPerfInteractionUtil",
    "AdsPerfInteractionVCHolder",
    "AdsWebLoomGlobalLogger",
    "ApiClient",
    "Arbiter",
    "DateConsts",
    "EventEmitter",
    "FBLogger",
    "InteractionTracing",
    "InteractionTracingMetrics",
    "NavigationTracing",
    "QPLEvent",
    "URI",
    "XControllerInteractionRecorder",
    "cr:90",
    "flipObject",
    "getAdsPerfInteractionConfigForInteraction",
    "gkx",
    "interaction-tracing-metrics",
    "performanceNow",
    "preloadedGraphAPI",
    "qex",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;
    function c(e) {
      return [e.params.tool, e.params.section, e.params.tray]
        .filter(Boolean)
        .join(".")
        .toLowerCase();
    }
    var d = r("flipObject")(r("AdsManagerInteractionQuickLogModule"));
    function m(e, t) {
      var n,
        r = (n = e.overrideComponent) != null ? n : {};
      return t != null && r[t] != null ? r[t] : e.component;
    }
    function p(e, t) {
      var n = e === "am.edit_ads.load_preview" && r("qex")._("972") === !0,
        a = t.shouldMergeParallelInteractions,
        i = t.shouldMergeParallelInteractionsForVC,
        l = n ? !0 : a,
        s = n
          ? !0
          : i != null
            ? i
            : o("AdsPerfInteractionUtil").shouldApplyNewParallelMergeForVC(e);
      return {
        previewParallelMerge: n,
        shouldMergeParallelInteractions: l,
        shouldMergeParallelInteractionsForVC: s,
      };
    }
    function _(e) {
      var t = r("InteractionTracingMetrics").get(e);
      if ((t == null ? void 0 : t.wasCanceled) === !0)
        try {
          var n = (s || (s = r("URI"))).getNextURI().getPath(),
            o = new s(window.location.href).getPath();
          n != null &&
            o !== n &&
            r("InteractionTracingMetrics").addMetadata(e, "next_route", n);
        } catch (e) {}
    }
    function f(e, t, n, a) {
      var i = e.get(t),
        l = i == null ? void 0 : i.interactionID;
      if (
        l != null &&
        (r("InteractionTracingMetrics").addMetadata(
          l,
          "newInteractionSameHTRoot",
          o("AdsPerfInteractionUtil").getAdsManagerInteractionQPLName(n),
        ),
        !a)
      ) {
        var s;
        i == null ||
          (s = i.interactionTracingAPI) == null ||
          s.cancelTrace("aborted:New Interaction", !0);
      }
      e.forEach(function (e, a) {
        var i;
        if (a !== t) {
          var l = e.interactionID,
            s = o(
              "interaction-tracing-metrics",
            ).InteractionTracingMetricsCore.get(l),
            u = [
              o("AdsPerfInteractionUtil").getAdsManagerInteractionQPLName(n),
            ];
          if (
            (s == null ||
            (i = s.annotations) == null ||
            (i = i.string_array) == null
              ? void 0
              : i.newInteractionsDifferentHTRoot) != null
          ) {
            var c = s.annotations.string_array.newInteractionsDifferentHTRoot;
            u = u.concat(c);
          }
          r("InteractionTracingMetrics").addAnnotationStringArray(
            l,
            "newInteractionsDifferentHTRoot",
            u,
          );
        }
      });
    }
    var g = (function () {
        function t() {
          var e = this;
          ((this.$1 = new Map()),
            (this.$2 = new Map()),
            (this.$3 = new Map()),
            (this.$4 = new Map()),
            (this.$5 = new Map()),
            (this.$6 = "default"),
            (this.$7 = new Map()),
            (this.$8 = 0),
            (this.$9 = new Set()),
            o("AdsWebLoomGlobalLogger").init(this),
            n("cr:90") && n("cr:90")(),
            r("AdsErrorSetup")(),
            r("ApiClient").subscribe("request.prepare", function (t, n) {
              e.$10(n);
            }),
            r("Arbiter").subscribe("AsyncRequest/send", function (t, n) {
              var r = n.request;
              o(
                "AdsPerfInteractionConstants",
              ).LOG_INTERACTIONS_METADATA_CONTROLLERS_ALLOWLIST.some(
                function (e) {
                  return r.getURI().includes(e);
                },
              ) && (e.$10(r.getData()), e.$11(r.getData()));
            }),
            o("AMRelayRequestMetadataEvent").listen(function (t) {
              return e.$10(t);
            }));
        }
        var a = t.prototype;
        return (
          (a.$11 = function (t) {
            ((t.__activeScenarioIDs = JSON.stringify(t.__activeScenarioIDs)),
              (t.__activeScenarios = JSON.stringify(t.__activeScenarios)),
              (t.__interactionsMetadata = JSON.stringify(
                t.__interactionsMetadata,
              )));
          }),
          (a.$10 = function (t) {
            var e = [],
              n = [],
              r = [];
            if (
              (this.getAllOngoingInteraction().forEach(function (t, a) {
                if (
                  o("AdsPerfInteractionUtil")
                    .getPerformanceInteractions()
                    .includes(t.interaction) ||
                  o(
                    "AdsPerfInteractionConstants",
                  ).ENABLE_BACKEND_DATA_FOR_INTERACTIONS.has(t.interaction)
                ) {
                  (e.push(t.interactionID), n.push(t.interaction));
                  var i = o(
                    "AdsPerfInteractionLogDataUtil",
                  ).getConvertedDataToBackend(t);
                  r.push(i);
                }
              }),
              t.__activeScenarioIDs != null)
            ) {
              var a;
              (a = t.__activeScenarioIDs).push.apply(a, e);
            } else t.__activeScenarioIDs = e;
            if (t.__activeScenarios != null) {
              var i;
              (i = t.__activeScenarios).push.apply(i, n);
            } else t.__activeScenarios = n;
            if (t.__interactionsMetadata != null) {
              var l;
              (l = t.__interactionsMetadata).push.apply(l, r);
            } else t.__interactionsMetadata = r;
          }),
          (a.$12 = function (t) {
            if (
              r("gkx")("21236") &&
              o("AdsPerfFELabsRegressionInjectionConstants")
                .SHOULD_INJECT_REGRESSION &&
              t ===
                o("AdsPerfFELabsRegressionInjectionConstants")
                  .DEFAULT_AFFECTED_QPL_EVENT
            )
              for (
                var e = (u || (u = r("performanceNow")))();
                (u || (u = r("performanceNow")))() - e <
                o("AdsPerfFELabsRegressionInjectionConstants")
                  .DEFAULT_REGRESSION_SIZE_MS;
              );
          }),
          (a.onRouteState = function (t) {
            var e = this,
              n = c(t);
            ((this.$6 = n),
              this.$5.forEach(function (t, r) {
                var a = e.getActiveInteractionTraceAPI(r);
                a &&
                  (a.setTracePolicy(n),
                  o("AdsInteractionTriggerEmitter").startRealInteraction(
                    babelHelpers.extends({}, t, {
                      interactionID: r,
                      tracePolicy: n,
                      triggerContext: null,
                    }),
                  ),
                  e.$5.delete(r));
              }));
          }),
          (a.markRouteExitForSLI = function () {
            var e = (u || (u = r("performanceNow")))();
            this.$3.forEach(function (t) {
              var n = t.interactionConfig,
                a = t.interactionID;
              if (
                o(
                  "AdsPerfInteractionSLITimeoutReclassification",
                ).hasSLITimeoutReclassification(
                  n.sliTimeoutReclassification,
                  "route_exit_before_vc",
                )
              ) {
                var i = r("InteractionTracingMetrics").get(a);
                i != null &&
                  !i.hasVcReport &&
                  r("InteractionTracingMetrics").addFirstMarkerPoint(
                    a,
                    o("AdsPerfInteractionSLITimeoutReclassification")
                      .ROUTE_EXIT_POINT,
                    "AppTiming",
                    e,
                  );
              }
            });
          }),
          (a.getActiveInteractionTraceAPI = function (t) {
            return this.$4.get(t);
          }),
          (a.getActiveInteractionTraceAPIByInteractionComponent = function (t) {
            var e,
              n =
                (e = this.getAllOngoingInteraction().get(t)) == null
                  ? void 0
                  : e.interactionID;
            return n != null ? this.getActiveInteractionTraceAPI(n) : null;
          }),
          (a.getActiveInteraction = function (t) {
            var e;
            return (e = this.$2.get(t)) == null ? void 0 : e.interactionID;
          }),
          (a.getActiveInteractionConfig = function (t) {
            var e;
            return (e = this.$2.get(t)) == null ? void 0 : e.interactionConfig;
          }),
          (a.isOtherInteractionOngoing = function (t, n) {
            var e = this.$2.get(t);
            return (
              e != null &&
              e.interaction !== n &&
              o("AdsPerfInteractionUtil").isInteractionOngoing(e.interactionID)
            );
          }),
          (a.getAllActiveInteractions = function () {
            return this.$2;
          }),
          (a.getAllOngoingInteraction = function () {
            return this.$3;
          }),
          (a.getAllOngoingInteractionIds = function () {
            return Array.from(this.$3.values()).map(function (e) {
              return e.interactionID;
            });
          }),
          (a.incrementUserInteractionCount = function (t) {
            var e = this.$2.get(t);
            return e == null ? null : ++e.userInteractionCount;
          }),
          (a.markInteractionAsShown = function (t) {
            var e = this.$3.get(t);
            e != null && (e.hasBeenShown = !0);
          }),
          (a.interactionConfig = function (t) {
            return r("getAdsPerfInteractionConfigForInteraction")(t);
          }),
          (a.getInteractionTraceType = function (t) {
            var e;
            return (e = r("InteractionTracingMetrics").get(t)) == null
              ? void 0
              : e.type;
          }),
          (a.getInteractionStartCallsite = function (t) {
            var e;
            return (e = r("InteractionTracingMetrics").get(t)) == null ||
              (e = e.annotations) == null ||
              (e = e.string) == null
              ? void 0
              : e.start_callsite;
          }),
          (a.createInteraction = function (t, n, a) {
            return a === "NAVIGATION"
              ? o("NavigationTracing").traceNavigation(t, n)
              : a === "INITIAL_LOAD"
                ? o("NavigationTracing").traceInitialLoad(t, n)
                : r("InteractionTracing").startInteraction(t, n);
          }),
          (a.$13 = function (t, n, a, i, l, s, u) {
            if (t.wwwEvent != null) {
              var e,
                c = t.wwwEvent;
              o(
                "AdsPerfInteractionLogDataUtil",
              ).annotateHTInteractionBaseDataInWwwQPL(c, n, a, this.$6, {
                start_callsite: i,
                interactionId: l,
                tracePolicy: this.$6,
                interaction_index: this.$8,
              });
              var d = o("AdsMgmtQPLLogger").getMarkerStart(
                  c,
                  o("AdsMgmtQPLLogger").DEFAULT_INSTANCE_KEY,
                ),
                m = r("InteractionTracingMetrics").get(l),
                p = m == null ? void 0 : m.vcTracker,
                _ =
                  p == null ||
                  (e = p.markerPoints.get("visuallyComplete")) == null
                    ? void 0
                    : e.timestamp,
                f =
                  _ != null
                    ? o("AdsPerfInteractionConstants").WWW_QPL_END_ACTION[u]
                    : 4158,
                g =
                  _ != null && d != null
                    ? d + (_ / 1e3) * o("DateConsts").MS_PER_SEC
                    : void 0;
              o("AdsMgmtQPLLogger").markerEnd(c, f, g);
            }
            (n === "am.management.page_load" ||
              n === "am.syd.route_initial_load") &&
              (o(
                "AdsPerfInteractionLogDataUtil",
              ).annotateHTInteractionBaseDataInWwwQPL(
                r("qpl")._(41484289, "3972"),
                n,
                a,
                s,
                {
                  mismatched_preloaders:
                    o("preloadedGraphAPI").getMismatchedPreloaders(),
                },
              ),
              o("AdsMgmtQPLLogger").endStartupCompleteWithServer(
                o("AdsPerfInteractionConstants").WWW_QPL_END_ACTION[u],
              ));
          }),
          (a.$14 = function (t, n, a, i) {
            var e = this;
            if (t) {
              this.$4.set(n, t);
              var l = null;
              ((l = r("XControllerInteractionRecorder").start()),
                t == null ||
                  t.onComplete(function () {
                    var t;
                    ((t = l) == null || t.stop(n),
                      e.$4.delete(n),
                      e.$5.delete(n));
                    var s = r("InteractionTracingMetrics").get(n);
                    if (i) {
                      var u;
                      ((u = o(
                        "AdsPerfInteractionAddSpansUtil",
                      )).addServerDataToTrace(n),
                        u.addPreloaderEventsToTrace(n),
                        u.addTotalSizesDownloadedDuringLoad(n),
                        u.addBootloaderPayloadHTMLBytesToTrace(n));
                    }
                    if (s && !s.wasCanceled && s.tracePolicy == null) {
                      var c, d;
                      r("FBLogger")("ads").warn(
                        "Interaction %s trace policy was never set in AdsPerfInteractionsController.js (loomRefId=%s) (traceId=%s)",
                        a,
                        (c =
                          (d = s.annotations.string) == null
                            ? void 0
                            : d.loomRefId) != null
                          ? c
                          : "[none]",
                        s.traceId,
                      );
                    }
                  }),
                t == null ||
                  t.onBeforeLog(function (e) {
                    _(e.traceId);
                  }));
            }
          }),
          (a.startInteraction = function (n, a, i) {
            var t,
              l,
              s,
              c,
              _,
              g,
              h,
              y,
              C = this,
              b,
              v;
            (t = this.$7.get(n)) == null ||
              t.emit("before_start", { interaction: n });
            var S = this.interactionConfig(n);
            if (S == null)
              return (
                r("FBLogger")("ads_logging").mustfix(
                  "No interaction config was found for the interaction named `%s`. Add a config for this interaction to `getAdsPerfInteractionConfigForInteraction`.",
                  n,
                ),
                ""
              );
            var R = S.crashResilient,
              L = S.interactionClass,
              E = S.qplEvent,
              k = S.traceType,
              I = p(n, S),
              T = I.previewParallelMerge,
              D = I.shouldMergeParallelInteractions,
              x = I.shouldMergeParallelInteractionsForVC,
              $ = S.isNavigation,
              P = m(S, i == null ? void 0 : i.overrideTrackingSurface),
              N =
                (l = (s = i == null ? void 0 : i.traceType) != null ? s : k) !=
                null
                  ? l
                  : "INTERACTION",
              M = N === "INITIAL_LOAD",
              w = M
                ? 0
                : (c = i == null ? void 0 : i.startTime) != null
                  ? c
                  : (u || (u = r("performanceNow")))(),
              A =
                (_ = i == null ? void 0 : i.tracePolicy) != null ? _ : this.$6;
            M && A !== "default" && ($ = !1);
            var F =
                (g = i == null ? void 0 : i.isVeryLongInteraction) != null && g
                  ? o("AdsPerfInteractionConstants")
                      .ADS_VERY_LONG_INTERACTION_TRACING_CONFIG
                  : o("AdsPerfInteractionConstants").ADS_DEFAULT_TRACING_CONFIG,
              O = S.isUserFlow === !0,
              B = {
                interactionClass: L,
                startTime: w,
                tracePolicy: $ === !0 ? null : A,
                traceType: N,
                qplEvent: E,
                cfg: babelHelpers.extends({}, F, {
                  crashResilient: R,
                  qplMarkerType: O ? 2 : 1,
                  qplEnableE2ETracing: !0,
                }),
                debugName: d[(e || (e = o("QPLEvent"))).getMarkerId(E)],
              },
              W = this.$2.get(P),
              q = W == null ? void 0 : W.interactionID,
              U =
                D === !0 &&
                (!T || (W == null ? void 0 : W.interaction) === n) &&
                ((W == null ? void 0 : W.interaction) !== "am.table.scroll" ||
                  n === "am.table.scroll") &&
                !(
                  n === "am.table.scroll" &&
                  (W == null ? void 0 : W.interaction) === "am.table.scroll" &&
                  q != null &&
                  ((h = r("InteractionTracingMetrics").get(q)) == null
                    ? void 0
                    : h.completed) != null
                );
            if (
              q != null &&
              U &&
              !o("AdsPerfInteractionUtil").shouldStartNewInteraction(n, q, x)
            )
              return (
                o("AdsPerfInteractionUtil").setAndLogParallelInteraction(q, n),
                q
              );
            (r("gkx")("24547") &&
              (B.VCConfigOverride = babelHelpers.extends(
                {},
                B.VCConfigOverride,
                { log_contentful_paint_in_ht_root: !0 },
              )),
              o("AdsPerfInteractionUtil").resetParallelInteractionCount(q));
            var V = this.getAllOngoingInteraction();
            f(V, P, n, U);
            var H = null;
            function G(e) {
              H = e;
            }
            var z = this.createInteraction(B, G, N);
            this.$14(H, z, n, M);
            var j = S.sliTimeoutReclassification;
            (j != null &&
              H != null &&
              o(
                "AdsPerfInteractionSLITimeoutReclassification",
              ).attachSLITimeoutReclassification(H, j),
              $ === !0 &&
                B.tracePolicy == null &&
                this.$5.set(z, { interaction: n, callsite: a }),
              this.$12(B.debugName),
              a != null &&
                r("InteractionTracingMetrics").addMetadata(
                  z,
                  "start_callsite",
                  a,
                ),
              D === !0 &&
                o("AdsPerfInteractionUtil").setAndLogParallelInteraction(z, n));
            var K = this.$1.get(P);
            if (K == null) {
              var Q;
              (Q = this.$3.get(P)) == null ||
                (Q = Q.interactionTracingAPI) == null ||
                Q.cancelTrace(
                  "aborted:New Interaction Before Mount HT root",
                  !0,
                );
            }
            var X = o(
              "AdsPerfInteractionUtil",
            ).getFlowInstanceIDFromInteraction(n, ++this.$8);
            X == null &&
              r("FBLogger")("ads").warn(
                "Hero Tracing: Interaction %s failed to catch flow instance ID. Interaction ID: %s, interaction index: %s",
                n,
                z,
                this.$8,
              );
            var Y = {
              interaction: n,
              interactionID: z,
              interactionConfig: S,
              flowInstanceID: X,
              hasBeenShown: !1,
              interactionTracingAPI: H,
              userInteractionCount: 0,
            };
            return (
              this.$2.set(P, Y),
              this.$3.set(P, Y),
              o("AdsPerfInteractionLogDataUtil").addHeroTracingStartMetadata(
                z,
                A,
                this.$8,
                O,
              ),
              (y = H) == null ||
                y.onCompleteSync(function () {
                  var e;
                  (o("AdsPerfInteractionUtil").setRevisitInInteraction(n, C.$6),
                    o(
                      "AdsPerfInteractionLogDataUtil",
                    ).addHeroTracingBaseMetadata(n, P, z, C.$6),
                    (e = C.$7.get(n)) == null ||
                      e.emit("end", {
                        interaction: n,
                        interactionID: z,
                        interactionComponent: P,
                      }));
                }),
              (b = H) == null ||
                b.onLog(function (e, t) {
                  var r, o;
                  (E ===
                    ((r = C.$3.get(P)) == null
                      ? void 0
                      : r.interactionConfig.qplEvent) && C.$3.delete(P),
                    C.$13(S, n, P, a, z, A, t),
                    (o = C.$7.get(n)) == null ||
                      o.emit("log", {
                        interaction: n,
                        interactionID: z,
                        interactionComponent: P,
                        traceStatus: t,
                      }));
                }),
              K != null && H != null && K(H, S),
              $ !== !0 &&
                o("AdsInteractionTriggerEmitter").startRealInteraction({
                  interaction: n,
                  interactionID: z,
                  tracePolicy: A,
                  callsite: a,
                  triggerContext: i == null ? void 0 : i.triggerContext,
                }),
              (v = this.$7.get(n)) == null ||
                v.emit("start", {
                  interaction: n,
                  interactionID: z,
                  interactionComponent: P,
                }),
              S.wwwEvent != null &&
                o("AdsMgmtQPLLogger").markerStart(S.wwwEvent),
              this.$9.has(P) &&
                this.annotateAndCancel(P, "aborted:Virtualized"),
              z
            );
          }),
          (a.startVCHolder = function (t, n, r) {
            var e = this.getActiveInteraction(t);
            e != null && o("AdsPerfInteractionVCHolder").startVCHolder(e, n, r);
          }),
          (a.endVCHolder = function (t, n, r) {
            var e = this.getActiveInteraction(t);
            e != null && o("AdsPerfInteractionVCHolder").endVCHolder(e, n, r);
          }),
          (a.$15 = function (t) {
            var e = this.$7.get(t);
            return (
              e || ((e = new (r("EventEmitter"))()), this.$7.set(t, e)),
              e
            );
          }),
          (a.addEventListener = function (t, n, r) {
            return this.$15(t).addListener(n, r);
          }),
          (a.registerListener = function (t, n) {
            if (!this.$1.has(t)) this.$1.set(t, n);
            else {
              var e,
                o = (e = this.getActiveInteraction(t)) != null ? e : "";
              r("FBLogger")("ads").warn(
                "Component %s registered multiple times in AdsPerfInteractionsController. Interaction ID: %s",
                t,
                o,
              );
            }
          }),
          (a.unregisterListener = function (t) {
            this.$1.has(t) && this.$1.delete(t);
          }),
          (a.addErrorMetadataToInteraction = function (t, n) {
            var e,
              a,
              i,
              l =
                (e = (a = n.errorContext) == null ? void 0 : a.errorCode) !=
                null
                  ? e
                  : o("AdsManagerErrorUtils").getErrorCode(n.error);
            l != null &&
              r("InteractionTracingMetrics").addMetadata(t, "error_code", l);
            var s = (i = n.error) == null ? void 0 : i.name;
            s != null &&
              r("InteractionTracingMetrics").addMetadata(t, "error_name", s);
            var u = o("AdsManagerErrorUtils").getErrorMessage(n.error);
            (u != null &&
              r("InteractionTracingMetrics").addMetadata(t, "error_message", u),
              o("AdsManagerErrorUtils").addCausalErrorMetadataToInteraction(
                t,
                n.error,
              ));
          }),
          (a.annotateFailure = function (t, n, o, a) {
            var e = this.getActiveInteraction(t);
            if (e != null) {
              if (
                (r("InteractionTracingMetrics").addMetadata(e, "isError", 1),
                r("InteractionTracingMetrics").addMetadata(
                  e,
                  "errorComponent",
                  n,
                ),
                a != null &&
                  r("InteractionTracingMetrics").addMetadata(
                    e,
                    "failureType",
                    a,
                  ),
                o == null)
              ) {
                r("FBLogger")("ads_error_logging").warn(
                  "No error data was passed in when annotating failure for component `%s` and source `%s`",
                  t,
                  n,
                );
                return;
              }
              this.addErrorMetadataToInteraction(e, o);
            }
          }),
          (a.annotateAndCancelWithApiError = function (t, n, o) {
            var e = this.getActiveInteraction(t);
            if (e != null) {
              (r("InteractionTracingMetrics").addMetadata(
                e,
                "isCancelWithApiError",
                1,
              ),
                n != null &&
                  r("InteractionTracingMetrics").addMetadata(
                    e,
                    "errorComponent",
                    n,
                  ),
                o != null && this.addErrorMetadataToInteraction(e, o));
              var a = this.$3.get(t);
              if (a != null) {
                var i;
                (i = a.interactionTracingAPI) == null ||
                  i.cancelTrace("aborted:Cancel with api error", !0);
                var l = a.interaction;
                this.$15(l).emit("end", {
                  interaction: l,
                  interactionID: e,
                  interactionComponent: t,
                });
              }
            }
          }),
          (a.annotateAndCancel = function (t, n) {
            n === void 0 && (n = "aborted:Cancel");
            var e = this.getActiveInteraction(t);
            if (e != null) {
              r("InteractionTracingMetrics").addMetadata(e, "isCancel", 1);
              var o = this.$3.get(t);
              if (o != null) {
                var a;
                (a = o.interactionTracingAPI) == null || a.cancelTrace(n, !0);
                var i = o.interaction;
                this.$15(i).emit("end", {
                  interaction: i,
                  interactionID: e,
                  interactionComponent: t,
                });
              }
            }
          }),
          (a.__annotateAndForceSuccess = function (t, n) {
            var e = this.getActiveInteraction(t);
            if (e != null) {
              n != null &&
                o(
                  "AdsPerfInteractionLogDataUtil",
                ).addHeroTracingInteractionCustomMetadata(e, n);
              var r = this.$3.get(t);
              if (r != null) {
                var a;
                (a = r.interactionTracingAPI) == null || a.forceCompleteTrace();
                var i = r.interaction;
                this.$15(i).emit("end", {
                  interaction: i,
                  interactionID: e,
                  interactionComponent: t,
                });
              }
            }
          }),
          (a.addCustomInteractionAnnotation = function (t, n, r) {
            var e = this.getActiveInteraction(t);
            e != null &&
              (o(
                "AdsPerfInteractionLogDataUtil",
              ).addHeroTracingInteractionCustomMetadata(e, n),
              r != null && this.addErrorMetadataToInteraction(e, { error: r }));
          }),
          (a.addCustomInteractionPoint = function (t, n, o, a, i) {
            a === void 0 && (a = (u || (u = r("performanceNow")))());
            var e = this.getActiveInteraction(t);
            e != null &&
              r("InteractionTracingMetrics").addMarkerPoint(e, n, o, a, i);
          }),
          (a.getInteractionsForGlobalLogging = function () {
            var e = [];
            return (
              this.$3.forEach(function (t, n) {
                e.push(
                  o("AdsPerfInteractionUtil").getAdsManagerInteractionQPLName(
                    t.interaction,
                  ),
                );
              }),
              e
            );
          }),
          (a.getInteractionIDsForGlobalLogging = function () {
            return this.getAllOngoingInteractionIds().filter(function (e) {
              return o("AdsPerfInteractionUtil").isInteractionOngoing(e);
            });
          }),
          (a.getFlowInstanceIDsForGlobalLogging = function () {
            var e = [];
            return (
              this.$3.forEach(function (t, n) {
                var r = t.flowInstanceID;
                r != null && e.push(r);
              }),
              e
            );
          }),
          (a.addToVirtualizedHeroTracingComponents = function (t) {
            this.$9.add(t);
          }),
          (a.removeFromVirtualizedHeroTracingComponents = function (t) {
            this.$9.delete(t);
          }),
          t
        );
      })(),
      h = new g();
    l.default = h;
  },
  98,
);
