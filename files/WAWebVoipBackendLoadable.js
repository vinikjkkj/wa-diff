__d(
  "WAWebVoipBackendLoadable",
  [
    "JSResourceForInteraction",
    "WACustomError",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebABProps",
    "WAWebCoreActionsODS",
    "WAWebPageVisibilityRecency",
    "WAWebVoipBootDecisionODS",
    "WAWebVoipBootInitDecision",
    "WAWebVoipBootLoginHold",
    "WAWebVoipChunkLoadFailFast",
    "WAWebVoipDeferredBootLogging",
    "WAWebVoipGatingUtils",
    "WAWebVoipInitReliability",
    "WAWebVoipInitReliabilityGates",
    "WAWebVoipWaitForRequiredModule",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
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
      S = 5e3,
      R = 3e4,
      L = null,
      E = new Set(),
      k = new Set(),
      I = async function () {
        if (
          (o("WAWebVoipInitReliability").latchVoipInitReliabilityLevel(),
          q() || o("WAWebVoipInitReliabilityGates").isVoipInitChunkFixEnabled())
        ) {
          var e = await O();
          if (e != null) return e;
        }
        var t = await Promise.all([N().load(), A().load()]),
          n = t[0],
          r = t[1];
        return { WAWebVoipInit: n, WAWebHandleVoipCallOffer: r };
      };
    function T() {
      return (M(), U() ? D() : I());
    }
    function D() {
      return o("WAWebVoipChunkLoadFailFast").failFastOnVoipChunkLoadError(I(), [
        N().getModuleId(),
        A().getModuleId(),
        F().getModuleId(),
      ]);
    }
    function x() {
      try {
        if (
          !o("WAWebVoipGatingUtils").isVoipDownloadEnabled() ||
          o("WAWebVoipBootInitDecision").isDeferredVoipBootInitEnabled()
        )
          return null;
      } catch (t) {
        o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
          function () {
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [deferred-boot] boot backend prefetch gate failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t));
          },
        );
      }
      return I();
    }
    function $(e) {
      (P(),
        o("WAWebPageVisibilityRecency").startPageVisibilityRecencyTracking());
      var t;
      try {
        if (!o("WAWebVoipGatingUtils").isVoipDownloadEnabled())
          return (
            o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
              function () {
                o("WALogger").LOG(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [deferred-boot] boot_gate source=",
                      " decision=skip reason=download_disabled",
                    ])),
                  e,
                );
              },
            ),
            Promise.resolve()
          );
        if (o("WAWebVoipBootLoginHold").isVoipBootHeldUntilLogin())
          return (
            o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
              function () {
                o("WALogger").LOG(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [deferred-boot] boot_gate source=",
                      " decision=hold reason=until_login",
                    ])),
                  e,
                );
              },
            ),
            Promise.resolve()
          );
        (o("WAWebVoipInitReliability").latchVoipInitReliabilityLevel(),
          (t = o("WAWebVoipBootInitDecision").isDeferredVoipBootInitEnabled()));
      } catch (t) {
        return (G(t, "gate", e), H(e, !0));
      }
      return (
        o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
          function () {
            var n = o(
              "WAWebVoipBootInitDecision",
            ).getVoipBootInitDecisionReason();
            (o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [deferred-boot] boot_gate source=",
                  " decision=",
                  " reason=",
                  "",
                ])),
              e,
              t ? "deferred" : "eager",
              n != null ? n : "unknown",
            ),
              Q(n));
          },
        ),
        t ? (z(e), X(e), Promise.resolve()) : H(e)
      );
    }
    function P() {
      Promise.resolve()
        .then(function () {
          return r("JSResourceForInteraction")(
            "WAWebVoipMainThreadLockReporter",
          )
            .__setRef("WAWebVoipBackendLoadable")
            .load();
        })
        .then(function (e) {
          var t = e.reportMainThreadLockMarkers;
          return t();
        })
        .catch(function (e) {
          o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
            function () {
              o("WALogger")
                .WARN(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [MainThreadLock] marker reporter load failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e));
            },
          );
        });
    }
    function N() {
      return r("JSResourceForInteraction")("WAWebVoipInit").__setRef(
        "WAWebVoipBackendLoadable",
      );
    }
    function M() {
      try {
        if (!o("WAWebVoipGatingUtils").isVoipDownloadEnabled()) return;
      } catch (e) {
        o("WALogger")
          .WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "voip: availability tracking skipped, download gate failed",
              ])),
          )
          .catching(r("getErrorSafe")(e));
        return;
      }
      r("JSResourceForInteraction")("WAWebVoipAvailabilityCheckpoints")
        .__setRef("WAWebVoipBackendLoadable")
        .load()
        .then(function (e) {
          var t = e.startVoipAvailabilityEpisode;
          return t(w);
        })
        .catch(function (e) {
          o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: availability tracking failed to start",
                ])),
            )
            .catching(r("getErrorSafe")(e));
        });
    }
    function w() {
      return N().getModuleIfRequired() != null;
    }
    function A() {
      return r("JSResourceForInteraction")("WAWebHandleVoipCallOffer").__setRef(
        "WAWebVoipBackendLoadable",
      );
    }
    function F() {
      return r("JSResourceForInteraction")(
        "WAWebVoipDeferredBootJsBackend",
      ).__setRef("WAWebVoipBackendLoadable");
    }
    async function O() {
      var e = F();
      e.getModuleIfRequired() == null && (await e.load().catch(B));
      var t = N().getModuleIfRequired(),
        n = A().getModuleIfRequired();
      return t == null || n == null
        ? null
        : { WAWebVoipInit: t, WAWebHandleVoipCallOffer: n };
    }
    async function B(e) {
      o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
        function () {
          o("WALogger")
            .WARN(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [deferred-boot] backend bundle load rejected, waiting for its code",
                ])),
            )
            .catching(r("getErrorSafe")(e));
        },
      );
      var t = await W();
      if (t == null) throw e;
    }
    function W() {
      return o("WAWebVoipInitReliabilityGates").isVoipInitChunkFixEnabled()
        ? (L != null ||
            (L = o("WAWebVoipWaitForRequiredModule").waitForRequiredModule(
              F(),
              R,
            )),
          L)
        : o("WAWebVoipWaitForRequiredModule").waitForRequiredModule(F(), R);
    }
    function q() {
      try {
        return o("WAWebVoipBootInitDecision").isDeferredVoipBootInitEnabled();
      } catch (e) {
        return (
          o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
            function () {
              o("WALogger")
                .WARN(
                  f ||
                    (f = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [deferred-boot] backend bundle gate failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e));
            },
          ),
          !1
        );
      }
    }
    function U() {
      try {
        return o(
          "WAWebVoipBootInitDecision",
        ).isDeferredVoipBootEarlyModulePrefetchEnabled();
      } catch (e) {
        return (
          o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
            function () {
              o("WALogger")
                .WARN(
                  g ||
                    (g = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [deferred-boot] chunk_fail_fast gate_failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e));
            },
          ),
          !1
        );
      }
    }
    function V(e) {
      try {
        return !o("WAWebVoipGatingUtils").isVoipDownloadEnabled();
      } catch (t) {
        return (G(t, "gate", e), !1);
      }
    }
    function H(e, t) {
      return (
        t === void 0 && (t = !1),
        M(),
        I().then(function (n) {
          var r = n.WAWebVoipInit;
          if (!(t && V(e))) return r.initWAWebVoip();
        })
      );
    }
    function G(e, t, n) {
      o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
        function () {
          o("WALogger")
            .ERROR(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [deferred-boot] failed stage=",
                  " source=",
                  "",
                ])),
              t,
              n,
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("voip-deferred-boot-failed");
        },
      );
    }
    function z(e) {
      var t = !1;
      Promise.resolve()
        .then(function () {
          var n = r("JSResourceForInteraction")("WAWebVoipBootInitScheduler")
            .__setRef("WAWebVoipBackendLoadable")
            .load();
          return o("WAPromiseTimeout")
            .promiseTimeout(n, S)
            .catch(function (r) {
              if (!(r instanceof o("WACustomError").TimeoutError) || !j())
                throw r;
              return (
                (t = !0),
                o(
                  "WAWebVoipDeferredBootLogging",
                ).safelyLogVoipDeferredBootEvent(function () {
                  (K("wait"),
                    o("WALogger").LOG(
                      y ||
                        (y = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [deferred-boot] schedule_wait source=",
                          " reason=scheduler_load_timeout",
                        ])),
                      e,
                    ));
                }),
                n
              );
            });
        })
        .then(function (e) {
          var t = e.scheduleDeferredVoipBootInit;
          t(!0);
        })
        .catch(function (n) {
          if (t) {
            G(n, "scheduler_after_wait", e);
            return;
          }
          (n instanceof o("WACustomError").TimeoutError
            ? o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
                function () {
                  (K("fail_open"),
                    o("WALogger").LOG(
                      C ||
                        (C = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [deferred-boot] schedule_fail_open source=",
                          " reason=scheduler_load_timeout",
                        ])),
                      e,
                    ));
                },
              )
            : G(n, "scheduler", e),
            V(e) ||
              H(e, !0).catch(function (t) {
                G(t, "fallback", e);
              }));
        });
    }
    function j() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "web_voip_deferred_boot_init_max_delay_ms",
        ) <= 0
      );
    }
    function K(e) {
      E.has(e) ||
        (E.add(e),
        o("WAWebCoreActionsODS").logCallVoipBootGateSchedulerLoadTimeout(e));
    }
    function Q(e) {
      e == null ||
        k.has(e) ||
        (k.add(e), o("WAWebVoipBootDecisionODS").logCallVoipBootDecision(e));
    }
    function X(e) {
      var t;
      try {
        t = o(
          "WAWebVoipBootInitDecision",
        ).isDeferredVoipBootEarlyModulePrefetchEnabled();
      } catch (t) {
        o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
          function () {
            o("WALogger")
              .ERROR(
                b ||
                  (b = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [deferred-boot] wasm_idle_warm gate_failed source=",
                    "",
                  ])),
                e,
              )
              .catching(r("getErrorSafe")(t))
              .tags("non-sad")
              .sendLogs("voip-deferred-boot-wasm-idle-warm-gate-failed");
          },
        );
        return;
      }
      t &&
        Promise.resolve()
          .then(function () {
            return r("JSResourceForInteraction")("WAWebVoipWasmIdleWarm")
              .__setRef("WAWebVoipBackendLoadable")
              .load();
          })
          .then(function (t) {
            var n = t.scheduleVoipWasmIdleWarm;
            return n(e);
          })
          .catch(function (t) {
            o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
              function () {
                o("WALogger")
                  .WARN(
                    v ||
                      (v = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [deferred-boot] wasm_idle_warm trigger_failed source=",
                        "",
                      ])),
                    e,
                  )
                  .catching(r("getErrorSafe")(t));
              },
            );
          });
    }
    ((l.requireVoipJsBackend = I),
      (l.requireVoipJsBackendForCall = T),
      (l.requireVoipJsBackendFailFast = D),
      (l.prefetchVoipJsBackendAtBoot = x),
      (l.initializeVoipFromBootGate = $),
      (l.isVoipJsBackendRequired = w));
  },
  98,
);
