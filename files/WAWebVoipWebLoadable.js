__d(
  "WAWebVoipWebLoadable",
  [
    "JSResourceForInteraction",
    "WACustomError",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebABProps",
    "WAWebAppTracker",
    "WAWebBoolFunc",
    "WAWebCoreActionsODS",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebLazyLoadedRetriable",
    "WAWebNoop",
    "WAWebReleaseToEventLoop",
    "WAWebVoipBootInitDecision",
    "WAWebVoipGatingUtils",
    "WAWebVoipInitReliabilityGates",
    "WAWebVoipInitReloadRecovery",
    "WAWebVoipMainThreadLockFixes",
    "WAWebVoipPthreadGlueFailureTracker",
    "WAWebVoipPthreadHardening",
    "WAWebVoipQplHelpers",
    "WAWebVoipThreadPoolManager",
    "WAWebVoipThreadPoolManagerRegistry",
    "WAWebVoipWasmArtifactGating",
    "WAWebVoipWasmArtifactRecovery",
    "WAWebVoipWasmArtifactSkewErrors",
    "WAWebVoipWasmHeapMonitor",
    "WAWebVoipWasmLoadProgress",
    "WAWebVoipWasmResourceTiming",
    "WAWebVoipWebTransportPthreadPrewarm",
    "WAWebVoipWebWasmMemory",
    "WAWebVoipWebWasmVariantLoader",
    "WAWebVoipWorkerDemandLoader",
    "WAWebVoipWorkerPolicy",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p = "WAWebVoipWebWasmLoader_ContentAddressed_internal",
      _ = "WAWebVoipWebWasmLoader",
      f = 0,
      g = 20,
      h = 5e3,
      y = null,
      C = !1,
      b = null,
      v = !1,
      S = !1,
      R = !1,
      L = null;
    function E() {
      var e = b;
      if (e != null) return e;
      var t = o("WAWebVoipWasmArtifactGating").selectVoipWasmArtifacts();
      return (
        (b = t),
        t.then(
          function (e) {
            v = e.useContentAddressedWasm;
          },
          function () {
            v = !1;
          },
        ),
        t
      );
    }
    async function k() {
      var e = await E();
      return e.useContentAddressedWasm;
    }
    function I(t) {
      return !t.pinWorkerGlue ||
        !o(
          "WAWebVoipPthreadGlueFailureTracker",
        ).isPinnedWorkerGlueUnpinnedForPage()
        ? t
        : (R ||
            ((R = !0),
            o(
              "WAWebCoreActionsODS",
            ).logCallVoipInitWasmArtifactWorkerGlueUnpinnedFallback()),
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: pinned worker glue unavailable; retrying with the unpinned worker bundle",
              ])),
          ),
          babelHelpers.extends({}, t, { pinWorkerGlue: !1 }));
    }
    async function T() {
      var e = await k();
      if (e) {
        await r("JSResourceForInteraction")(
          "WAWebVoipWebWasmLoader_ContentAddressed_internal",
        )
          .__setRef("WAWebVoipWebLoadable")
          .load();
        return;
      }
      await r("JSResourceForInteraction")("WAWebVoipWebWasmLoader")
        .__setRef("WAWebVoipWebLoadable")
        .load();
    }
    function D(e) {
      var t = e.name + ": " + e.message;
      return t.includes(
        o("WAWebVoipWasmArtifactSkewErrors").WORKER_GLUE_BUILD_MISMATCH_TOKEN,
      )
        ? !0
        : v
          ? t.toLowerCase().includes("unknown file path")
          : !1;
    }
    function x(e) {
      return (e.name + ": " + e.message).includes(
        o("WAWebVoipWasmArtifactSkewErrors")
          .PINNED_WORKER_GLUE_LOAD_FAILED_TOKEN,
      );
    }
    function $(e) {
      if (C || navigator.onLine === !1) return !0;
      var t = (e.name + ": " + e.message).toLowerCase();
      return (
        t.includes("bootload") ||
        t.includes("failed to load") ||
        t.includes("failed to fetch") ||
        t.includes("networkerror") ||
        t.includes("load timeout") ||
        t.includes("loadable:voipwebwasmloader")
      );
    }
    function P(e) {
      return (
        !C &&
        navigator.onLine !== !1 &&
        (e.name + ": " + e.message).toLowerCase().includes("bootload")
      );
    }
    var N = r("WAWebLazyLoadedRetriable")(
      async function () {
        (o("WAWebVoipWasmLoadProgress").markVoipWasmLoadAttemptStarted(),
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "voip: Loading VoIP WASM with AB prop-based variant selection",
              ])),
          ));
        var e = I(await E());
        return ((S = e.pinWorkerGlue), F(e));
      },
      "voipWebWasmLoader",
      {
        isTerminalError: D,
        onAttemptFailure: function (t, n) {
          (o("WAWebVoipWasmLoadProgress").markVoipWasmLoadStage("retrying", t),
            navigator.onLine === !1 && (C = !0),
            x(t) &&
              (o(
                "WAWebCoreActionsODS",
              ).logCallVoipInitWasmArtifactWorkerGluePinnedLoadFailed(),
              o(
                "WAWebVoipPthreadGlueFailureTracker",
              ).markPinnedWorkerGlueUnpinnedForPage()));
        },
        onFinalFailure: function (t, n) {
          o("WAWebVoipWasmLoadProgress").markVoipWasmLoadStage("failed", t);
          var e = $(t),
            r = P(t),
            a = D(t),
            i = { error: t, isContentAddressed: v, pinWorkerGlue: S };
          if (
            ((C = !1),
            (b = null),
            (v = !1),
            (S = !1),
            (L = null),
            a &&
              (o(
                "WAWebVoipInitReloadRecovery",
              ).markVoipWasmArtifactUnavailable(),
              o("WAWebVoipWasmArtifactRecovery").armVoipWasmArtifactRecovery(
                i,
              )),
            r &&
              o("WAWebVoipInitReliabilityGates").isVoipInitChunkFixEnabled() &&
              o("WAWebVoipInitReloadRecovery").markVoipChunkUnavailable(),
            e)
          ) {
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: WASM module download abandoned after ",
                  " attempts (network/load failure): ",
                  "",
                ])),
              n,
              t.message,
            );
            return;
          }
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: WASM module failed to load after ",
                  " attempts",
                ])),
              n,
            )
            .catching(t)
            .sendLogs("voip-wasm-load-exhausted");
        },
      },
    );
    function M(e, t) {
      return t
        ? {
            initialPthreadPoolSize: g,
            targetPoolSize: g,
            isDynamicPoolEnabled: !1,
          }
        : typeof e == "number" && e > 0
          ? {
              initialPthreadPoolSize: f,
              targetPoolSize: e,
              isDynamicPoolEnabled: !0,
            }
          : {
              initialPthreadPoolSize: g,
              targetPoolSize: g,
              isDynamicPoolEnabled: !1,
            };
    }
    async function w() {
      var e;
      (e = o("WAWebVoipQplHelpers")).voipInitQplAddPoint(
        e.VoipInitQplPoint.WAIT_OFFLINE_DELIVER_START,
      );
      var t = { callWaited: !1, isRunning: !0 },
        n = !1,
        r = !1;
      try {
        r = await o("WAPromiseTimeout").promiseTimeout(
          Promise.race([
            o("WAWebEventsWaitForOfflineDeliveryEnd")
              .waitForOfflineDeliveryEnd({ ignoreInit: !0 })
              .then(o("WAWebBoolFunc").returnFalse),
            A(t).then(o("WAWebBoolFunc").returnTrue),
          ]),
          h,
        );
      } catch (e) {
        n = e instanceof o("WACustomError").TimeoutError;
      }
      ((t.isRunning = !1),
        o("WAWebVoipQplHelpers").voipInitQplAddPoint(
          o("WAWebVoipQplHelpers").VoipInitQplPoint.WAIT_OFFLINE_DELIVER_END,
          {
            bool: {
              offline_delivery_wait_call_waited: t.callWaited,
              offline_delivery_wait_skipped_for_call: r,
              offline_delivery_wait_timed_out: n,
            },
          },
        ));
    }
    async function A(e) {
      if (o("WAWebEventsWaitForOfflineDeliveryEnd").isOfflineDeliveryEnd())
        return new Promise(r("WAWebNoop"));
      if (
        (await o("WAWebVoipInitReloadRecovery").whenCallWaitsOnVoipInit(),
        !e.isRunning ||
          o("WAWebEventsWaitForOfflineDeliveryEnd").isOfflineDeliveryEnd())
      )
        return new Promise(r("WAWebNoop"));
      if (
        ((e.callWaited = !0),
        !o("WAWebVoipBootInitDecision").isDeferredVoipBootInitEnabled() ||
          o("WAWebABProps").getABPropConfigValue(
            "web_voip_skip_offline_wait_on_call_intent",
          ) !== !0)
      )
        return new Promise(r("WAWebNoop"));
    }
    async function F(e) {
      var t = o("WAWebVoipPthreadHardening").latchVoipPthreadHardeningLevel(
        function () {
          return o("WAWebABProps").getABPropConfigValue(
            "web_voip_pthread_hardening_level",
          );
        },
      );
      (o("WALogger").LOG(
        d ||
          (d = babelHelpers.taggedTemplateLiteralLoose([
            "voip: pthread hardening level ",
            "",
          ])),
        t,
      ),
        o("WAWebVoipQplHelpers").voipInitQplAnnotatePthreadHardening(t),
        o("WAWebVoipMainThreadLockFixes").readMainThreadLockFixAtBoot());
      var n = o("WAWebVoipGatingUtils").isWebKitBrowser();
      (o("WAWebVoipGatingUtils").isGuestViewer() ||
        (o("WAWebVoipWebWasmMemory").prepareVoipWasmMemoryOverride(n),
        await w()),
        o("WAWebVoipQplHelpers").voipInitQplAddPoint(
          o("WAWebVoipQplHelpers").VoipInitQplPoint.WASM_LOAD_START,
          {
            bool: {
              wasm_load_focused: document.hasFocus(),
              wasm_load_visible: !document.hidden,
            },
          },
        ),
        o("WAWebAppTracker").AppTracker.start(
          o("WAWebAppTracker").AppTrackerType.VoipWasmLoad,
        ));
      try {
        var a = o("WAWebVoipWorkerPolicy").latchVoipWorkerPolicy(
            t >= 1 &&
              !n &&
              o("WAWebABProps").getABPropConfigValue(
                "web_voip_dynamic_thread_preallocate_count",
              ) > 0,
            t,
            function () {
              return o("WAWebABProps").getABPropConfigValue(
                "web_voip_worker_policy",
              );
            },
          ),
          i = o("WAWebVoipWorkerDemandLoader").prepareVoipWorkerDemand(a);
        o("WAWebVoipQplHelpers").voipInitQplAnnotateWasmLoad({
          isContentAddressed: e.useContentAddressedWasm,
          isWebKit: n,
          pinWorkerGlue: e.pinWorkerGlue,
        });
        var l = self.performance.now(),
          s = W(l),
          u = O(e, n);
        o("WAWebVoipWasmLoadProgress").markVoipWasmFetchStarted(
          u,
          e.useContentAddressedWasm ? p : _,
        );
        var c = await o(
          "WAWebVoipInitReloadRecovery",
        ).observeVoipWasmLoaderPromise(
          o("WAWebVoipWebWasmVariantLoader").loadVoipWasmVariant(
            e.useContentAddressedWasm,
            e.pinWorkerGlue,
          ),
          u,
        );
        (o("WAWebVoipQplHelpers").voipInitQplAddPoint(
          o("WAWebVoipQplHelpers").VoipInitQplPoint.WASM_LOAD_END,
          o("WAWebVoipWasmResourceTiming").getVoipWasmDownloadAnnotations(l),
        ),
          o("WAWebVoipWasmLoadProgress").markVoipWasmLoadStage("thread_pool"),
          q(s),
          o("WAWebVoipWasmHeapMonitor").logWasmHeapSnapshot(c, "wasm_load"),
          o("WAWebVoipWebWasmMemory").observeVoipWasmMemoryLoad(c),
          o(
            "WAWebVoipPthreadGlueFailureTracker",
          ).attachPthreadGlueFailureModule(c),
          await o("WAWebReleaseToEventLoop").releaseToEventLoop());
        var f = o("WAWebABProps").getABPropConfigValue(
            "web_voip_dynamic_thread_preallocate_count",
          ),
          g = M(f, n),
          h = g.initialPthreadPoolSize,
          C = g.isDynamicPoolEnabled,
          b = g.targetPoolSize;
        (n &&
          typeof f == "number" &&
          f > 0 &&
          o("WALogger").LOG(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "voip: ThreadPoolManager: dynamic pool disabled (WebKit TLS)",
              ])),
          ),
          o("WAWebVoipQplHelpers").voipInitQplAddPoint(
            o("WAWebVoipQplHelpers").VoipInitQplPoint.THREAD_POOL_SETUP_START,
          ),
          o("WAWebAppTracker").AppTracker.mark(
            o("WAWebAppTracker").AppTrackerType.VoipThreadPoolSetup,
          ));
        var v = new (r("WAWebVoipThreadPoolManager"))(c, C, b);
        return (
          o("WAWebVoipWorkerPolicy").initializeVoipWorkerPolicy(
            C,
            a,
            v,
            function () {
              return o(
                "WAWebVoipWebTransportPthreadPrewarm",
              ).prewarmVoipWorkerOnIntent(c);
            },
            function () {
              return o(
                "WAWebVoipWebTransportPthreadPrewarm",
              ).scheduleWebTransportPthreadPrewarm(c);
            },
            i(),
          ),
          (y = v),
          o("WAWebVoipThreadPoolManagerRegistry").setVoipThreadPoolManager(v),
          o("WAWebVoipQplHelpers").voipInitQplAddPoint(
            o("WAWebVoipQplHelpers").VoipInitQplPoint.THREAD_POOL_SETUP_END,
          ),
          o("WAWebVoipWasmHeapMonitor").logWasmHeapSnapshot(
            c,
            "thread_pool_setup",
          ),
          o("WAWebVoipQplHelpers").voipInitQplAnnotateThreadPool(h, C, n),
          r("JSResourceForInteraction")("WAWebVoipSctpPrewarm")
            .__setRef("WAWebVoipWebLoadable")
            .preload(),
          o("WAWebVoipWasmLoadProgress").markVoipWasmLoadStage("ready"),
          c
        );
      } finally {
        o("WAWebAppTracker").AppTracker.stop(
          o("WAWebAppTracker").AppTrackerType.VoipWasmLoad,
        );
      }
    }
    function O(e, t) {
      var n = self.performance.now(),
        r = document.visibilityState;
      return function () {
        return {
          isContentAddressed: e.useContentAddressedWasm,
          isLoaderModuleLoaded: B(e.useContentAddressedWasm),
          isPinnedGlueUnpinned: o(
            "WAWebVoipPthreadGlueFailureTracker",
          ).isPinnedWorkerGlueUnpinnedForPage(),
          isWebKit: t,
          pinWorkerGlue: e.pinWorkerGlue,
          startVisibility: r,
          wasmFetchState: o(
            "WAWebVoipWasmResourceTiming",
          ).getVoipWasmFetchState(n),
        };
      };
    }
    function B(e) {
      return e
        ? r("JSResourceForInteraction")(
            "WAWebVoipWebWasmLoader_ContentAddressed_internal",
          )
            .__setRef("WAWebVoipWebLoadable")
            .getModuleIfRequired() != null
        : r("JSResourceForInteraction")("WAWebVoipWebWasmLoader")
            .__setRef("WAWebVoipWebLoadable")
            .getModuleIfRequired() != null;
    }
    function W(e) {
      var t = L != null ? L : e;
      return ((L = t), t);
    }
    function q(e) {
      var t = o("WAWebVoipQplHelpers").getVoipInitQplTriggeredAtMs();
      t != null &&
        o("WAWebVoipQplHelpers").voipInitQplAnnotateWasmPrefetch(
          o("WAWebVoipWasmResourceTiming").getVoipWasmPrefetchState(e, t),
        );
    }
    function U() {
      return y;
    }
    ((l.prefetchVoipWasmLoaderModule = T),
      (l.requireVoip = N),
      (l.getVoipThreadPoolManager = U));
  },
  98,
);
