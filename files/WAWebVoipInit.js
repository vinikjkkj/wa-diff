__d(
  "WAWebVoipInit",
  [
    "WACustomError",
    "WALogger",
    "WAPromiseTimeout",
    "WAResolvable",
    "WAWebBackendApi",
    "WAWebBoolFunc",
    "WAWebCallWamEvent",
    "WAWebCoreActionsODS",
    "WAWebCountryCodeUtils",
    "WAWebEnvironment",
    "WAWebJoinableCallWamEvent",
    "WAWebODS",
    "WAWebPageVisibilityRecency",
    "WAWebUserPrefsGeneral",
    "WAWebUserPrefsMeUser",
    "WAWebVisibilityAwareTimeout",
    "WAWebVoipBackgroundWarmConditions",
    "WAWebVoipBootInitDecision",
    "WAWebVoipBrowserAudioStatus",
    "WAWebVoipCrashRecovery",
    "WAWebVoipDeferredBootLogging",
    "WAWebVoipGatingUtils",
    "WAWebVoipHiddenPrewarmIdleWork",
    "WAWebVoipInitEventEmitter",
    "WAWebVoipInitFailureRecovery",
    "WAWebVoipInitOutcomeLog",
    "WAWebVoipInitReliabilityGates",
    "WAWebVoipLastCallLogging",
    "WAWebVoipLastCallStore",
    "WAWebVoipNetworkMedium",
    "WAWebVoipPthreadGlueFailureTracker",
    "WAWebVoipQplHelpers",
    "WAWebVoipSignalingEnums",
    "WAWebVoipStackInterface",
    "WAWebVoipWasmArtifactRecoveryEvents",
    "WAWebVoipWasmArtifactRegistry",
    "WAWebVoipWasmArtifactSkewErrors",
    "WAWebWidFactory",
    "WAWebWindowsHybridBridgeInitiator",
    "cr:17219",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v,
      S,
      R,
      L,
      E,
      k,
      I,
      T,
      D,
      x,
      $,
      P,
      N = (e = n("cr:17219")) != null ? e : {},
      M = N.getWindowsBridge,
      w = 1,
      A = 5e3,
      F = 300 * 1e3,
      O = 1500 * 1e3,
      B = 60 * 1e3,
      W = 5e3,
      q,
      U = 0,
      V = "prewarm",
      H = null,
      G = null,
      z = null,
      j = null,
      K = !1,
      Q = !1,
      X = null,
      Y = 0,
      J = null,
      Z = null,
      ee = 0,
      te = !1,
      ne = !1,
      re = 0,
      oe = null;
    async function ae(e, t, n, r, a) {
      e === void 0 && (e = "prewarm");
      var i = o("WAWebUserPrefsMeUser").getMaybeMeDeviceLid();
      if (i == null) {
        (o("WALogger").WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "voip: init skipped, selfLid not available yet",
            ])),
        ),
          (K = !0),
          o(
            "WAWebVoipInitEventEmitter",
          ).VoipInitEventEmitter.triggerVoipInitFailure());
        return;
      }
      if (!i.equals(q))
        ((q = i),
          (V = e),
          Ie(),
          (H = t),
          (G = n),
          (z = r),
          (j = a),
          await _e(i));
      else {
        if (t != null) {
          var l = V === "prewarm" ? "prewarm_owned" : "intent_owned";
          o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
            function () {
              o("WAWebCoreActionsODS").logCallVoipBootInitFired(l);
            },
          );
        }
        me && (await me.promise, Ge(e) && (await ae(e, t, n, r, a)));
      }
    }
    function ie() {
      return (
        o(
          "WAWebVoipInitEventEmitter",
        ).VoipInitEventEmitter.getDidVoipInitError() &&
        K &&
        Y < ke()
      );
    }
    async function le() {
      if (Z != null) return await Z;
      var e = de();
      Z = e;
      try {
        return await e;
      } finally {
        Z === e && (Z = null);
      }
    }
    async function se(e) {
      return o(
        "WAWebVoipInitEventEmitter",
      ).VoipInitEventEmitter.getIsVoipInited()
        ? !0
        : (nt(),
          o(
            "WAWebVoipWasmArtifactRecoveryEvents",
          ).emitVoipWasmArtifactRecovered(),
          await ce({ artifact_recovery_attempt: e }));
    }
    async function ue(e, t) {
      return o(
        "WAWebVoipInitEventEmitter",
      ).VoipInitEventEmitter.getIsVoipInited()
        ? !0
        : await ce({ init_recovery_attempt: e }, t);
    }
    async function ce(e, t) {
      if (
        (t === void 0 && (t = o("WAWebBoolFunc").returnTrue),
        me != null &&
          (await me.promise,
          o(
            "WAWebVoipInitEventEmitter",
          ).VoipInitEventEmitter.getIsVoipInited()))
      )
        return !0;
      if (!t()) return !1;
      ((q = null),
        o(
          "WAWebVoipInitEventEmitter",
        ).VoipInitEventEmitter.markVoipInitUntried(),
        (X = e));
      try {
        await ae(V);
      } finally {
        X = null;
      }
      return o(
        "WAWebVoipInitEventEmitter",
      ).VoipInitEventEmitter.getIsVoipInited();
    }
    async function de() {
      if (
        me &&
        (await me.promise,
        o("WAWebVoipInitEventEmitter").VoipInitEventEmitter.getIsVoipInited())
      )
        return !0;
      if (!ie())
        return o(
          "WAWebVoipInitEventEmitter",
        ).VoipInitEventEmitter.getIsVoipInited();
      var e = o("WAWebUserPrefsMeUser").getMaybeMeDeviceLid();
      if (e == null) return !1;
      (Y++,
        r("WAWebODS").incr("web.call.voip_init.retry_attempt"),
        (q = e),
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "voip: retrying init after transient failure attempt=",
              " max=",
              "",
            ])),
          Y,
          ke(),
        ));
      var t = ee,
        n = await Ze();
      if (
        t !== ee ||
        o("WAWebVoipInitEventEmitter").VoipInitEventEmitter.getIsVoipInited()
      ) {
        var a;
        return (
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "voip: skip retry, a newer init started in idle wait",
              ])),
          ),
          await ((a = me) == null ? void 0 : a.promise),
          o("WAWebVoipInitEventEmitter").VoipInitEventEmitter.getIsVoipInited()
        );
      }
      var i = o("WAWebUserPrefsMeUser").getMaybeMeDeviceLid();
      if (i == null || !e.equals(i))
        return (
          o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "voip: skip retry, identity changed in idle wait",
              ])),
          ),
          o("WAWebVoipInitEventEmitter").VoipInitEventEmitter.getIsVoipInited()
        );
      await _e(e, !0, n);
      var l = o(
        "WAWebVoipInitEventEmitter",
      ).VoipInitEventEmitter.getIsVoipInited();
      return (
        l
          ? r("WAWebODS").incr("web.call.voip_init.retry_success")
          : (r("WAWebODS").incr("web.call.voip_init.retry_failure"),
            ie() || r("WAWebODS").incr("web.call.voip_init.retry_exhausted")),
        l
      );
    }
    var me = null;
    function pe(e, t) {
      var n = !1;
      return new Promise(function (a, i) {
        var l = o("WAWebVisibilityAwareTimeout").startVisibilityAwareTimeout({
          foregroundMs: F,
          absoluteMs: O,
          onTimeout: function () {
            ((n = !0),
              r("WAWebODS").incr("web.call.voip_init.backstop_timeout"),
              i(
                new (o("WACustomError").TimeoutError)(
                  "voip: init backstop timeout",
                ),
              ));
          },
        });
        e.then(
          function (e) {
            if (n) {
              t();
              return;
            }
            (l.cancel(), a(e));
          },
          function (e) {
            if (n) {
              o("WALogger")
                .WARN(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: init rejected after backstop timeout, ignoring late failure",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("voip-init-late-rejection-after-backstop");
              return;
            }
            (l.cancel(), i(e));
          },
        );
      });
    }
    async function _e(e, t, n) {
      if (
        (t === void 0 && (t = !1),
        o("WALogger").LOG(
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
              "voip: init after me_ready",
            ])),
        ),
        !(
          o(
            "WAWebVoipInitEventEmitter",
          ).VoipInitEventEmitter.getDidVoipInitError() && !t
        ))
      ) {
        if (
          me &&
          (await me.promise,
          o(
            "WAWebVoipInitEventEmitter",
          ).VoipInitEventEmitter.getIsVoipInited() ||
            o(
              "WAWebVoipInitEventEmitter",
            ).VoipInitEventEmitter.getDidVoipInitError())
        ) {
          o("WALogger").LOG(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "voip: init already done, ignoring duplicate call",
              ])),
          );
          return;
        }
        me = new (o("WAResolvable").Resolvable)();
        var a = ++U,
          i = H,
          l = Be(i, t);
        (!t &&
          i != null &&
          o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
            function () {
              o("WAWebCoreActionsODS").logCallVoipBootInitFired(i.reason);
            },
          ),
          o("WAWebVoipQplHelpers").startVoipInitQpl(Me()),
          l || o("WAWebVoipInitOutcomeLog").logVoipInitAttemptOnce(we(i)),
          Te(t, n),
          De(),
          $e(t));
        try {
          var s, u, c;
          if (
            (o(
              "WAWebVoipInitEventEmitter",
            ).VoipInitEventEmitter.markVoipInitAttemptStarted(
              V === "prewarm" &&
                (!t ||
                  o(
                    "WAWebVoipInitEventEmitter",
                  ).VoipInitEventEmitter.getVoipWebStackCreatedAtMs() != null),
            ),
            o(
              "WAWebVoipInitEventEmitter",
            ).VoipInitEventEmitter.markVoipInitTrigger(we(i)),
            o("WAWebVoipGatingUtils").isUnsupportedBrowserForWebCalling())
          ) {
            (o("WALogger").LOG(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: init skipped due to unsupported browser",
                ])),
            ),
              o("WAWebCoreActionsODS").logCallVoipInitSkipUnsupported(),
              o("WAWebVoipQplHelpers").endVoipInitQplFail(
                "unsupported_browser",
              ),
              (K = !1),
              o(
                "WAWebVoipInitEventEmitter",
              ).VoipInitEventEmitter.triggerVoipInitFailure());
            return;
          }
          (Ke(),
            o(
              "WAWebVoipBrowserAudioStatus",
            ).preDetectBrowserAudioCapabilities(),
            tt());
          var d = await o("WAWebVoipStackInterface").getVoipStackInterface();
          if ((d == null ? void 0 : d.type) === "windows") {
            var m = null;
            try {
              m = await o("WAPromiseTimeout").promiseTimeout(
                o("WAWebCountryCodeUtils").getMyCallingCode(),
                A,
              );
            } catch (e) {
              o("WALogger")
                .WARN(
                  g ||
                    (g = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: getMyCallingCode failed or timed out, using fallback: ",
                      "",
                    ])),
                  String(e),
                )
                .sendLogs("voip-get-self-country-code-failed");
            }
            try {
              await d.setSelfCountryCode(m != null ? m : "");
            } catch (e) {
              o("WALogger")
                .WARN(
                  h ||
                    (h = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: setSelfCountryCode failed, continuing init: ",
                      "",
                    ])),
                  String(e),
                )
                .sendLogs("voip-set-self-country-code-failed");
            }
          }
          var v = o("WAWebUserPrefsMeUser").getMaybeMeDevicePn(),
            S = v != null && !v.isLid() ? v : null,
            R = S != null ? o("WAWebWidFactory").asUserWidOrThrow(S) : null,
            L =
              d == null
                ? void 0
                : d.voipInit(
                    (s = S == null ? void 0 : S.toString({ legacy: !0 })) !=
                      null
                      ? s
                      : "",
                    (u = R == null ? void 0 : R.toString({ legacy: !0 })) !=
                      null
                      ? u
                      : "",
                    e.toString({ legacy: !0 }),
                  ),
            E = !1,
            k = function () {
              if (!E) {
                if (((E = !0), (d == null ? void 0 : d.type) === "web"))
                  var e = new (o("WAWebCallWamEvent").CallWamEvent)(),
                    t = new (o(
                      "WAWebJoinableCallWamEvent",
                    ).JoinableCallWamEvent)();
                try {
                  o("WAWebVoipNetworkMedium").startNetworkMediumMonitoring();
                } catch (e) {
                  o("WALogger").WARN(
                    y ||
                      (y = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: network medium monitoring failed to start: ",
                        "",
                      ])),
                    e,
                  );
                }
                if (
                  ((d == null ? void 0 : d.type) === "web" &&
                    o("WAWebVoipCrashRecovery").initCrashRecovery(),
                  (d == null ? void 0 : d.type) === "windows")
                ) {
                  var n;
                  M == null ||
                    (n = M(
                      r("WAWebWindowsHybridBridgeInitiator").WAWebVoipInit,
                    )) == null ||
                    (n = n.voip) == null ||
                    n.setHandlers(d.callbacks);
                }
                (We(l),
                  o("WAWebVoipInitOutcomeLog").logVoipInitReadyOnce(Ae(i)),
                  Ie(),
                  qe(l),
                  o("WAWebVoipQplHelpers").endVoipInitQplSuccess({
                    bool: { download_only: !1 },
                  }));
              }
            };
          (await pe(
            Promise.all([
              L,
              d == null
                ? void 0
                : d.setHideMyIp(
                    (c = o("WAWebUserPrefsGeneral").getUserPrivacySettings()
                      .disallowAllP2p) != null
                      ? c
                      : !1,
                  ),
            ]),
            function () {
              if (a === U)
                try {
                  k();
                } catch (e) {
                  o("WALogger")
                    .WARN(
                      C ||
                        (C = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: late init success setup failed",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e))
                    .sendLogs("voip-late-init-success-setup-failed");
                }
            },
          ),
            k());
        } catch (e) {
          o("WAWebVoipQplHelpers").endVoipInitQplFail("init_error", ve(e));
          var I = e instanceof Error ? e.message : String(e),
            T =
              r("WAWebEnvironment").isWindows &&
              I.includes(
                "Attempted to create Web stack in Windows environment",
              );
          if (T) {
            (o("WALogger").LOG(
              b ||
                (b = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: init skipped on Windows Hybrid due to mis-resolve",
                ])),
            ),
              (K = !1),
              o(
                "WAWebVoipInitEventEmitter",
              ).VoipInitEventEmitter.triggerVoipInitFailure());
            return;
          }
          ((Q = !0), Ue(t, l));
          var D = fe(e);
          (Ee(e, D, t), je(e, l));
          var x =
            (D && ye()) ||
            o(
              "WAWebVoipPthreadGlueFailureTracker",
            ).hasTerminalPthreadGlueFailure();
          ((K = !x),
            x &&
              o("WAWebBackendApi").frontendFireAndForget(
                "markVoipWasmArtifactUnavailable",
              ),
            Ve(l, D),
            o(
              "WAWebVoipInitEventEmitter",
            ).VoipInitEventEmitter.getDidVoipInitError() &&
              !ie() &&
              o("WAWebVoipInitOutcomeLog").logVoipInitDeadOnce(e),
            He(e),
            Ke());
        } finally {
          var $;
          (o(
            "WAWebVoipInitEventEmitter",
          ).VoipInitEventEmitter.markVoipInitAttemptEnded(),
            ($ = me) == null || $.resolve(),
            (me = null));
        }
      }
    }
    function fe(e) {
      var t = e instanceof Error ? e.name + ": " + e.message : String(e);
      return (
        he(t) ||
        t.includes("No EM_ASM constant found") ||
        t.includes(
          o("WAWebVoipWasmArtifactSkewErrors").WORKER_GLUE_BUILD_MISMATCH_TOKEN,
        )
      );
    }
    var ge = [
      /function import requires a callable|imported function does not match the expected type|module is not an object or function/,
      /import object field \'[^\']*\' is not an? (?:Function|Object)|imported function \'[^\']*\' signature mismatch/,
      /import (?:function )?\S+ must be (?:callable|an object)|imported function \S+ signature doesn\'t match/,
    ];
    function he(e) {
      return ge.some(function (t) {
        return t.test(e);
      });
    }
    function ye() {
      try {
        return r("justknobx")._("5809");
      } catch (e) {
        return !0;
      }
    }
    function Ce(e) {
      return e.includes("stack interface load timed out")
        ? "stack_interface_load"
        : e.includes("timeout waiting for RPC ready")
          ? "worker_rpc_ready"
          : e.includes(
                o("WAWebVoipWasmArtifactSkewErrors")
                  .WORKER_GLUE_BUILD_MISMATCH_TOKEN,
              )
            ? "worker_glue_handshake"
            : e.includes(
                  o("WAWebVoipWasmArtifactSkewErrors")
                    .PINNED_WORKER_GLUE_LOAD_FAILED_TOKEN,
                )
              ? "worker_glue_load"
              : e.includes("No EM_ASM constant found")
                ? "wasm_runtime"
                : e.includes("LinkError") || e.includes("WebAssembly") || he(e)
                  ? "wasm_instantiate"
                  : "init";
    }
    function be(e) {
      return e.includes(
        o("WAWebVoipWasmArtifactSkewErrors").WORKER_GLUE_BUILD_MISMATCH_TOKEN,
      )
        ? "worker_glue_skew"
        : e.includes(
              o("WAWebVoipWasmArtifactSkewErrors")
                .PINNED_WORKER_GLUE_LOAD_FAILED_TOKEN,
            )
          ? "worker_glue_pinned_load_failed"
          : e.includes("__cxa_current_primary_exception")
            ? "missing_cxa_primary_exception"
            : e.includes("fd_sync")
              ? "missing_fd_sync"
              : e.includes("invoke_")
                ? "missing_invoke_trampoline"
                : e.includes("No EM_ASM constant found")
                  ? "missing_em_asm"
                  : he(e)
                    ? "wasm_import_mismatch"
                    : e.includes("LinkError")
                      ? "linkerror_other"
                      : "other";
    }
    function ve(e) {
      var t = e instanceof Error ? e.name + ": " + e.message : String(e);
      return {
        int: {
          failure_fingerprint_code: Re(be(t)),
          failure_phase_code: Se(Ce(t)),
        },
      };
    }
    function Se(e) {
      return e === "stack_interface_load"
        ? 1
        : e === "worker_rpc_ready"
          ? 2
          : e === "worker_glue_handshake"
            ? 3
            : e === "worker_glue_load"
              ? 4
              : e === "wasm_runtime"
                ? 5
                : e === "wasm_instantiate"
                  ? 6
                  : e === "init"
                    ? 7
                    : (function () {
                        throw Error(
                          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                            e,
                        );
                      })();
    }
    function Re(e) {
      return e === "worker_glue_skew"
        ? 1
        : e === "worker_glue_pinned_load_failed"
          ? 2
          : e === "missing_cxa_primary_exception"
            ? 3
            : e === "missing_fd_sync"
              ? 4
              : e === "missing_invoke_trampoline"
                ? 5
                : e === "missing_em_asm"
                  ? 6
                  : e === "linkerror_other"
                    ? 7
                    : e === "other"
                      ? 8
                      : e === "wasm_import_mismatch"
                        ? 9
                        : (function () {
                            throw Error(
                              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                e,
                            );
                          })();
    }
    function Le() {
      var e;
      return (e = o(
        "WAWebVoipWasmArtifactRegistry",
      ).getSelectedVoipWasmUri()) != null
        ? e
        : "unknown";
    }
    function Ee(e, t, n) {
      var r = e instanceof Error ? e.name + ": " + e.message : String(e);
      (t &&
        !n &&
        (o("WAWebCoreActionsODS").logCallVoipInitWasmContractMismatch(),
        r.includes(
          o("WAWebVoipWasmArtifactSkewErrors").WORKER_GLUE_BUILD_MISMATCH_TOKEN,
        ) &&
          o(
            "WAWebCoreActionsODS",
          ).logCallVoipInitWasmArtifactWorkerGlueSkewDetected()),
        o("WALogger").LOG(
          v ||
            (v = babelHelpers.taggedTemplateLiteralLoose([
              "voip: init failure artifacts phase=",
              " fingerprint=",
              " expectedWasmUri=",
              "",
            ])),
          Ce(r),
          be(r),
          Le(),
        ));
    }
    function ke() {
      if (J == null)
        try {
          J = Math.max(0, r("justknobx")._("4786"));
        } catch (e) {
          (o("WALogger").WARN(
            S ||
              (S = babelHelpers.taggedTemplateLiteralLoose([
                "voip: init retry count JK unavailable, using fallback=",
                ": ",
                "",
              ])),
            w,
            String(e),
          ),
            (J = w));
        }
      return J;
    }
    function Ie() {
      (ee++,
        (K = !1),
        (Y = 0),
        (J = null),
        (Z = null),
        (re = 0),
        (H = null),
        (G = null),
        (z = null),
        (j = null));
    }
    function Te(e, t) {
      try {
        (o("WAWebVoipQplHelpers").voipInitQplAnnotateStart({
          bootDecision: o(
            "WAWebVoipBootInitDecision",
          ).getVoipBootInitDecision(),
          bootDecisionReason: o(
            "WAWebVoipBootInitDecision",
          ).getVoipBootInitDecisionReason(),
          isRetry: e,
        }),
          o("WAWebVoipQplHelpers").voipInitQplAnnotateTrigger(xe(e)),
          t != null &&
            o("WAWebVoipQplHelpers").voipInitQplAnnotateRetryIdleWait(t));
      } catch (e) {
        o("WALogger")
          .WARN(
            R ||
              (R = babelHelpers.taggedTemplateLiteralLoose([
                "voip: init start annotation failed",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    function De() {
      try {
        o("WAWebVoipLastCallLogging").logVoipLastCallAtInit(
          o("WAWebVoipLastCallStore").getBootLastCall(),
        );
      } catch (e) {
        o("WALogger")
          .WARN(
            L ||
              (L = babelHelpers.taggedTemplateLiteralLoose([
                "voip: last call logging failed",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    function xe(e) {
      var t;
      return (t = e ? null : j) != null
        ? t
        : o("WAWebPageVisibilityRecency").snapshotPageVisibility();
    }
    function $e(e) {
      o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
        function () {
          !e &&
            o("WAWebVoipBootInitDecision").getVoipBootInitDecision() ===
              "deferred" &&
            o("WAWebCoreActionsODS").logCallVoipInitDeferredStart(Pe());
        },
      );
    }
    function Pe() {
      return V === "call"
        ? "call"
        : V === "incoming"
          ? Ne(G)
          : V === "prewarm"
            ? H == null
              ? "prewarm_unscheduled"
              : "prewarm_scheduled"
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    V,
                );
              })();
    }
    function Ne(e) {
      return e == null
        ? "incoming_other"
        : e.isGroup
          ? "incoming_group"
          : e.msgType !== o("WAWebVoipSignalingEnums").TYPE.OFFER
            ? "incoming_other"
            : e.isCallEnded
              ? "incoming_offer_ended"
              : e.isFreshOffer
                ? "incoming_offer_fresh"
                : "incoming_offer_queued_30s_plus";
    }
    function Me() {
      var e = babelHelpers.extends({}, X, { trigger_code: Fe(V) });
      z != null && (e.intent_backend_load_ms = z);
      var t = { trigger_source: V },
        n = H;
      n != null &&
        ((t.boot_defer_reason = n.reason),
        (e.boot_defer_reason_code = Oe(n.reason)),
        n.waitMs != null && (e.boot_defer_wait_ms = n.waitMs));
      var r = G;
      return r == null
        ? { int: e, string: t }
        : ((e.incoming_msg_type = r.msgType),
          (e.incoming_queued_ms = r.queuedMs),
          (t.incoming_payload_tag = r.payloadTag),
          {
            bool: {
              incoming_call_ended: r.isCallEnded,
              incoming_fresh_offer: r.isFreshOffer,
              incoming_is_group: r.isGroup,
              incoming_offline: r.isOffline,
            },
            int: e,
            string: t,
          });
    }
    function we(e) {
      var t;
      return V === "prewarm"
        ? (t = e == null ? void 0 : e.reason) != null
          ? t
          : "boot"
        : V === "call"
          ? "call"
          : V === "incoming"
            ? "incoming"
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    V,
                );
              })();
    }
    function Ae(e) {
      return e != null ? "deferred" : V === "prewarm" ? "eager" : "intent";
    }
    function Fe(e) {
      return e === "prewarm"
        ? 1
        : e === "call"
          ? 2
          : e === "incoming"
            ? 3
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function Oe(e) {
      return e === "deadline"
        ? 1
        : e === "scheduler_error"
          ? 2
          : e === "hidden_prewarm"
            ? 3
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function Be(e, t) {
      return !t && (e == null ? void 0 : e.reason) === "hidden_prewarm";
    }
    function We(e) {
      (e &&
        o("WAWebVoipHiddenPrewarmIdleWork").watchTabFromHiddenPrewarmSuccess(),
        o(
          "WAWebVoipInitEventEmitter",
        ).VoipInitEventEmitter.triggerVoipInitSuccess(e));
    }
    function qe(e) {
      (o("WAWebCoreActionsODS").logCallVoipInitSuccess(), e && ze("success"));
    }
    function Ue(e, t) {
      t ? ze("failure") : e || o("WAWebCoreActionsODS").logCallVoipInitError();
    }
    function Ve(e, t) {
      if (e && K) {
        ((q = null),
          o(
            "WAWebVoipInitEventEmitter",
          ).VoipInitEventEmitter.markVoipInitUntried(),
          o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
            function () {
              o("WALogger").LOG(
                E ||
                  (E = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [deferred-boot] hidden_prewarm init failed, VoIP left untried",
                  ])),
              );
            },
          ));
        return;
      }
      o(
        "WAWebVoipInitEventEmitter",
      ).VoipInitEventEmitter.triggerVoipInitFailure(
        t ? "wasm_contract_mismatch" : null,
      );
    }
    function He(e) {
      o(
        "WAWebVoipInitEventEmitter",
      ).VoipInitEventEmitter.getDidVoipInitError() &&
        (K && o("WAWebVoipInitFailureRecovery").isRecoverableVoipInitFailure(e)
          ? o("WAWebVoipInitFailureRecovery").armVoipInitFailureRecovery(ue)
          : o("WAWebVoipInitFailureRecovery").stopVoipInitFailureRecovery());
    }
    function Ge(e) {
      return (
        e !== "prewarm" &&
        !o(
          "WAWebVoipInitEventEmitter",
        ).VoipInitEventEmitter.getIsVoipInited() &&
        !o(
          "WAWebVoipInitEventEmitter",
        ).VoipInitEventEmitter.getDidVoipInitError()
      );
    }
    function ze(e) {
      o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
        function () {
          var t = !document.hidden && document.hasFocus();
          (o("WAWebCoreActionsODS").logCallVoipBootHiddenPrewarmInit(e),
            t &&
              o("WAWebCoreActionsODS").logCallVoipBootHiddenPrewarmInit(
                "ended_visible",
              ),
            e === "success" &&
              o("WAWebCoreActionsODS").logCallVoipBootHiddenPrewarmPostInit(
                document.hidden ? "hidden" : "visible",
              ),
            o("WALogger").LOG(
              k ||
                (k = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [deferred-boot] hidden_prewarm init_end outcome=",
                  " visible_focused=",
                  "",
                ])),
              e,
              String(t),
            ));
        },
      );
    }
    function je(e, t) {
      var n = o("WALogger").ERROR(
          I ||
            (I = babelHelpers.taggedTemplateLiteralLoose([
              "voip: init failed: ",
              "",
            ])),
          e,
        ),
        r = t ? n.tags("non-sad") : n;
      r.sendLogs("voip: init-failed");
    }
    function Ke() {
      te ||
        ((te = !0),
        (ne = document.hidden),
        document.addEventListener("visibilitychange", function () {
          var e = ne && !document.hidden;
          ((ne = document.hidden),
            e &&
              Qe().catch(function (e) {
                o("WALogger")
                  .ERROR(
                    T ||
                      (T = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: visibility init check failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("voip-visibility-init-failed");
              }));
        }));
    }
    async function Qe() {
      if (oe != null) return await oe;
      var e = Xe();
      oe = e;
      try {
        return await e;
      } finally {
        oe === e && (oe = null);
      }
    }
    async function Xe() {
      if (
        !document.hidden &&
        (me && (await me.promise),
        !(
          document.hidden ||
          o("WAWebVoipInitEventEmitter").VoipInitEventEmitter.getIsVoipInited()
        ) &&
          o(
            "WAWebVoipInitEventEmitter",
          ).VoipInitEventEmitter.getDidVoipInitError())
      ) {
        if (!Ye()) {
          o("WAWebCoreActionsODS").logCallVoipInitVisibilityRetrySuppressed();
          return;
        }
        if (!ie()) {
          o("WAWebCoreActionsODS").logCallVoipInitVisibilityRetrySuppressed();
          return;
        }
        var e = Z != null;
        if (e) {
          (o("WAWebCoreActionsODS").logCallVoipInitVisibilityRetrySuppressed(),
            await le());
          return;
        }
        (Je(),
          o("WALogger").LOG(
            D ||
              (D = babelHelpers.taggedTemplateLiteralLoose([
                "voip: retrying init after tab became visible",
              ])),
          ),
          r("WAWebODS").incr("web.call.voip_init.visibility_retry_attempt"));
        var t = await le();
        t && r("WAWebODS").incr("web.call.voip_init.visibility_retry_success");
      }
    }
    function Ye() {
      return re === 0 || Date.now() - re >= B;
    }
    function Je() {
      re = Date.now();
    }
    async function Ze() {
      var e = document.hidden;
      e &&
        r("WAWebODS").incr("web.call.voip_init.retry_idle_wait.started_hidden");
      var t = self.performance.now();
      await o("WAWebVoipBackgroundWarmConditions").waitForIdleCallback(et(e));
      var n = {
        endedHidden: document.hidden,
        startedHidden: e,
        waitMs: Math.round(self.performance.now() - t),
      };
      return (at(n), n);
    }
    function et(e) {
      return e && ot()
        ? o("WAWebVoipHiddenPrewarmIdleWork").HIDDEN_TAB_IDLE_FALLBACK_MS
        : null;
    }
    function tt() {
      Q && rt() && nt();
    }
    function nt() {
      ((Q = !1),
        o("WAWebVoipWasmArtifactRecoveryEvents").requestVoipWasmReload());
    }
    function rt() {
      try {
        return o("WAWebVoipInitReliabilityGates").isVoipInitWasmEnvFixEnabled();
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              x ||
                (x = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: WASM reload gate failed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !1
        );
      }
    }
    function ot() {
      try {
        return o(
          "WAWebVoipBootInitDecision",
        ).isDeferredVoipBootHiddenPrewarmEnabled();
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              $ ||
                ($ = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: hidden prewarm gate failed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !1
        );
      }
    }
    function at(e) {
      var t = e.endedHidden,
        n = e.startedHidden,
        a = e.waitMs;
      (o("WALogger").LOG(
        P ||
          (P = babelHelpers.taggedTemplateLiteralLoose([
            "voip: init retry idle wait ms=",
            " started_hidden=",
            " ended_hidden=",
            "",
          ])),
        a,
        String(n),
        String(t),
      ),
        n &&
          (r("WAWebODS").incr(
            "web.call.voip_init.retry_idle_wait.hidden_ended",
          ),
          a >= W &&
            r("WAWebODS").incr(
              "web.call.voip_init.retry_idle_wait.hidden_long",
            )));
    }
    ((l.initWAWebVoip = ae),
      (l.canRetryWAWebVoipInitAfterFailure = ie),
      (l.retryWAWebVoipInitAfterFailure = le),
      (l.restartVoipInitAfterArtifactRecovery = se));
  },
  98,
);
