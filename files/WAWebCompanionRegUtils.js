__d(
  "WAWebCompanionRegUtils",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAPromiseDelays",
    "WAShiftTimer",
    "WATimeUtils",
    "WAWebAdvSignatureApi",
    "WAWebAppTracker",
    "WAWebBackendEventBus",
    "WAWebClearCredentials",
    "WAWebCoreActionsODS",
    "WAWebForceFlushWamBuffers",
    "WAWebLabyrinthLogout",
    "WAWebLocalWipeRecord",
    "WAWebLogoutReasonConstants",
    "WAWebMdSessionIdCache",
    "WAWebModelStorage",
    "WAWebODS",
    "WAWebPairedOnLoginMark",
    "WAWebQplStorage",
    "WAWebReloadAfterLogout",
    "WAWebSocketLogoutJob",
    "WAWebUserPrefsGeneral",
    "WAWebUserPrefsHistorySync",
    "WAWebUserPrefsIsLoggedIn",
    "WAWebWamDeviceLinkReporter",
    "WAWebWamEnumMdBootstrapSource",
    "WAWebWamEnumMdLinkDeviceCompanionStage",
    "WAWebWorkerStorage",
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
      h = r("JSResourceForInteraction")("WAWebCriticalSyncTimeoutWam").__setRef(
        "WAWebCompanionRegUtils",
      ),
      y = !1,
      C = !1,
      b = !1,
      v = 1e3,
      S = 6e4 * 3,
      R = 5e3;
    async function L() {
      o("WALogger")
        .LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[history sync][initial bootstrap] timeout fired",
            ])),
        )
        .tags("history-sync");
      var t = E();
      try {
        var n = o("WAWebUserPrefsHistorySync").getHistorySyncStatus();
        (o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[history-sync] historySyncStatus before logout: ",
              "",
            ])),
          JSON.stringify(n),
        ),
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "logout due to initial history sync timeout",
                ])),
            )
            .tags("bootstrap", "history-sync", "logout")
            .sendLogs("companion-reg-history-sync-timeout-logout", {
              sampling: 0.1,
            }),
          await o("WAPromiseDelays").delayMs(5e3));
      } catch (e) {}
      (await Promise.race([t, o("WAPromiseDelays").delayMs(R)]),
        o("WAWebCoreActionsODS").isPageLoadComplete() ||
          (o("WAWebCoreActionsODS").logPageLoadError(),
          r("WAWebODS").incr("web.page_load.error.history_sync_incomplete")),
        o("WAWebAppTracker").AppTracker.stop(
          o("WAWebAppTracker").AppTrackerType.CriticalSync,
        ),
        o("WAWebForceFlushWamBuffers").forceFlushAllWamAndQplBuffers(),
        o("WAWebCoreActionsODS").logSessionForcedLogout(),
        o("WAWebSocketLogoutJob").socketLogout(
          o("WAWebLogoutReasonConstants").LogoutReason.HistorySyncTimeout,
        ));
    }
    function E() {
      return k().then(function (e) {
        return e == null
          ? void 0
          : e.commitCriticalSyncTimeoutFailure(
              o("WAWebWamEnumMdBootstrapSource").MD_BOOTSTRAP_SOURCE.HISTORY,
              "history_critical_timeout",
            );
      });
    }
    function k() {
      return h.load().catch(function (e) {
        return (
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[history sync][initial bootstrap] timeout WAM module failed to load",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      });
    }
    function I() {
      var e = o("WAWebPairedOnLoginMark").takePairedOnLogin();
      return C || !(y || e) ? !1 : ((C = !0), !0);
    }
    function T() {
      ((y = !1),
        (b = !1),
        (C = !1),
        o("WAWebPairedOnLoginMark").clearPairedOnLogin(),
        o("WAWebLabyrinthLogout").stopLabyrinthCompanionOnboardingIfEnabled());
    }
    async function D() {
      y ||
        b ||
        (await o("WAWebWamDeviceLinkReporter").setDeviceLinkPairStage(
          o("WAWebWamEnumMdLinkDeviceCompanionStage")
            .MD_LINK_DEVICE_COMPANION_STAGE.FIRST_CONNECT,
        ),
        (y = !0),
        await o("WAWebAdvSignatureApi").clearADVSecretKey(),
        await o("WAWebUserPrefsGeneral").resetLoginCounter(),
        o("WAWebUserPrefsIsLoggedIn").setIsConnectedAsRegistered());
    }
    async function x(e, t) {
      if (!(y || b)) {
        b = !0;
        var n = o("WAWebLocalWipeRecord").startLocalWipeRecord(e);
        (o("WAWebLabyrinthLogout").stopLabyrinthCompanionOnboardingIfEnabled(),
          o("WAWebMdSessionIdCache").clearMdSessionId(),
          await o("WAWebAdvSignatureApi").clearADVSecretKey());
        var a = await r("WAWebClearCredentials")(),
          i = a || (await $());
        (await n(), o("WAWebReloadAfterLogout").reloadAfterLogout(i, t));
      }
    }
    async function $() {
      try {
        await Promise.all([
          o("WAWebModelStorage").destroy(),
          o("WAWebQplStorage").destroy(),
          o("WAWebWorkerStorage").destroy(),
        ]);
      } catch (e) {
        return (
          e instanceof Error
            ? o("WALogger")
                .WARN(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "[storage] destroyPreLoginStorage failed",
                    ])),
                )
                .catching(e)
            : o("WALogger").WARN(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "[storage] destroyPreLoginStorage failed",
                  ])),
              ),
          !0
        );
      }
      return !1;
    }
    function P() {
      new (o("WAShiftTimer").ShiftTimer)(function () {
        x("start_logout.adv_validation_failure");
      }).onOrAfter(v);
    }
    var N;
    function M() {
      N == null &&
        ((N = self.setTimeout(L, S)),
        o("WALogger")
          .LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "[history sync][initial bootstrap] timeout armed for ",
                "ms",
              ])),
            S,
          )
          .tags("history-sync"),
        k(),
        o("WAWebBackendEventBus").BackendEventBus.onInitialChatHistorySynced(
          function () {
            (self.clearTimeout(N),
              o("WALogger")
                .LOG(
                  _ ||
                    (_ = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync][initial bootstrap] timeout cleared",
                    ])),
                )
                .tags("history-sync"));
          },
        ));
    }
    function w() {
      var e = o("WATimeUtils").unixTimeMs();
      (o("WALogger").LOG(
        f ||
          (f = babelHelpers.taggedTemplateLiteralLoose([
            "[history sync][reg] begin device pairing latency measurement",
          ])),
      ),
        o("WAWebBackendEventBus").BackendEventBus.onCriticalSyncDone(
          function () {
            o("WALogger").LOG(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "[history sync][reg] main screen unblocked in ",
                  "ms",
                ])),
              o("WATimeUtils").unixTimeMs() - e,
            );
          },
        ));
    }
    ((l.takePairingForPushCount = I),
      (l.resetCompanionReg = T),
      (l.startLogin = D),
      (l.startLogout = x),
      (l.logoutAfterValidationFail = P),
      (l.startInitialHistorySyncTimeout = M),
      (l.initDevicePairingLatencyMeasurement = w));
  },
  98,
);
