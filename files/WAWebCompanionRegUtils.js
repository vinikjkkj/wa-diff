__d(
  "WAWebCompanionRegUtils",
  [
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
    "WAWebWamEnumMdLinkDeviceCompanionStage",
    "WAWebWorkerStorage",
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
      g = !1,
      h = !1,
      y = !1,
      C = 1e3,
      b = 6e4 * 3;
    async function v() {
      o("WALogger")
        .LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[history sync][initial bootstrap] timeout fired",
            ])),
        )
        .tags("history-sync");
      try {
        var t = o("WAWebUserPrefsHistorySync").getHistorySyncStatus();
        (o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[history-sync] historySyncStatus before logout: ",
              "",
            ])),
          JSON.stringify(t),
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
      (o("WAWebCoreActionsODS").isPageLoadComplete() ||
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
    function S() {
      var e = o("WAWebPairedOnLoginMark").takePairedOnLogin();
      return h || !(g || e) ? !1 : ((h = !0), !0);
    }
    function R() {
      ((g = !1),
        (y = !1),
        (h = !1),
        o("WAWebPairedOnLoginMark").clearPairedOnLogin(),
        o("WAWebLabyrinthLogout").stopLabyrinthCompanionOnboardingIfEnabled());
    }
    async function L() {
      g ||
        y ||
        (await o("WAWebWamDeviceLinkReporter").setDeviceLinkPairStage(
          o("WAWebWamEnumMdLinkDeviceCompanionStage")
            .MD_LINK_DEVICE_COMPANION_STAGE.FIRST_CONNECT,
        ),
        (g = !0),
        await o("WAWebAdvSignatureApi").clearADVSecretKey(),
        await o("WAWebUserPrefsGeneral").resetLoginCounter(),
        o("WAWebUserPrefsIsLoggedIn").setIsConnectedAsRegistered());
    }
    async function E(e, t) {
      if (!(g || y)) {
        y = !0;
        var n = o("WAWebLocalWipeRecord").startLocalWipeRecord(e);
        (o("WAWebLabyrinthLogout").stopLabyrinthCompanionOnboardingIfEnabled(),
          o("WAWebMdSessionIdCache").clearMdSessionId(),
          await o("WAWebAdvSignatureApi").clearADVSecretKey());
        var a = await r("WAWebClearCredentials")(),
          i = a || (await k());
        (await n(), o("WAWebReloadAfterLogout").reloadAfterLogout(i, t));
      }
    }
    async function k() {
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
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "[storage] destroyPreLoginStorage failed",
                    ])),
                )
                .catching(e)
            : o("WALogger").WARN(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "[storage] destroyPreLoginStorage failed",
                  ])),
              ),
          !0
        );
      }
      return !1;
    }
    function I() {
      new (o("WAShiftTimer").ShiftTimer)(function () {
        E("start_logout.adv_validation_failure");
      }).onOrAfter(C);
    }
    var T;
    function D() {
      T == null &&
        ((T = self.setTimeout(v, b)),
        o("WALogger")
          .LOG(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[history sync][initial bootstrap] timeout armed for ",
                "ms",
              ])),
            b,
          )
          .tags("history-sync"),
        o("WAWebBackendEventBus").BackendEventBus.onInitialChatHistorySynced(
          function () {
            (self.clearTimeout(T),
              o("WALogger")
                .LOG(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync][initial bootstrap] timeout cleared",
                    ])),
                )
                .tags("history-sync"));
          },
        ));
    }
    function x() {
      var e = o("WATimeUtils").unixTimeMs();
      (o("WALogger").LOG(
        _ ||
          (_ = babelHelpers.taggedTemplateLiteralLoose([
            "[history sync][reg] begin device pairing latency measurement",
          ])),
      ),
        o("WAWebBackendEventBus").BackendEventBus.onCriticalSyncDone(
          function () {
            o("WALogger").LOG(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "[history sync][reg] main screen unblocked in ",
                  "ms",
                ])),
              o("WATimeUtils").unixTimeMs() - e,
            );
          },
        ));
    }
    ((l.takePairingForPushCount = S),
      (l.resetCompanionReg = R),
      (l.startLogin = L),
      (l.startLogout = E),
      (l.logoutAfterValidationFail = I),
      (l.startInitialHistorySyncTimeout = D),
      (l.initDevicePairingLatencyMeasurement = x));
  },
  98,
);
