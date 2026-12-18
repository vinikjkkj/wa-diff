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
      v = null,
      S = 1e3,
      R = 6e4 * 3,
      L = 5e3;
    async function E() {
      o("WALogger")
        .LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[history sync][initial bootstrap] timeout fired",
            ])),
        )
        .tags("history-sync");
      var t = k();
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
      (await Promise.race([t, o("WAPromiseDelays").delayMs(L)]),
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
    function k() {
      return I().then(function (e) {
        return e == null
          ? void 0
          : e.commitCriticalSyncTimeoutFailure(
              o("WAWebWamEnumMdBootstrapSource").MD_BOOTSTRAP_SOURCE.HISTORY,
              "history_critical_timeout",
            );
      });
    }
    function I() {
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
    function T() {
      var e = o("WAWebPairedOnLoginMark").takePairedOnLogin();
      return C || !(y || e) ? !1 : ((C = !0), !0);
    }
    function D() {
      ((y = !1),
        (b = !1),
        (v = null),
        (C = !1),
        o("WAWebPairedOnLoginMark").clearPairedOnLogin(),
        o("WAWebLabyrinthLogout").stopLabyrinthCompanionOnboardingIfEnabled());
    }
    async function x() {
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
    async function $(e, t) {
      if (!(y || b)) {
        b = !0;
        var n = v != null ? v : { wipePath: e, reason: t },
          a = o("WAWebLocalWipeRecord").startLocalWipeRecord(n.wipePath);
        (o("WAWebLabyrinthLogout").stopLabyrinthCompanionOnboardingIfEnabled(),
          o("WAWebMdSessionIdCache").clearMdSessionId(),
          await o("WAWebAdvSignatureApi").clearADVSecretKey());
        var i = await r("WAWebClearCredentials")(),
          l = i || (await P());
        (await a(), o("WAWebReloadAfterLogout").reloadAfterLogout(l, n.reason));
      }
    }
    async function P() {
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
    function N() {
      new (o("WAShiftTimer").ShiftTimer)(function () {
        $("start_logout.adv_validation_failure");
      }).onOrAfter(S);
    }
    function M() {
      ((v = {
        wipePath: "start_logout.pairing_host_mismatch",
        reason: o("WAWebLogoutReasonConstants").LogoutReason
          .PairingHostMismatch,
      }),
        new (o("WAShiftTimer").ShiftTimer)(function () {
          $(
            "start_logout.pairing_host_mismatch",
            o("WAWebLogoutReasonConstants").LogoutReason.PairingHostMismatch,
          );
        }).onOrAfter(S));
    }
    var w;
    function A() {
      w == null &&
        ((w = self.setTimeout(E, R)),
        o("WALogger")
          .LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "[history sync][initial bootstrap] timeout armed for ",
                "ms",
              ])),
            R,
          )
          .tags("history-sync"),
        I(),
        o("WAWebBackendEventBus").BackendEventBus.onInitialChatHistorySynced(
          function () {
            (self.clearTimeout(w),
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
    function F() {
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
    ((l.takePairingForPushCount = T),
      (l.resetCompanionReg = D),
      (l.startLogin = x),
      (l.startLogout = $),
      (l.logoutAfterValidationFail = N),
      (l.logoutAfterPairingHostMismatch = M),
      (l.startInitialHistorySyncTimeout = A),
      (l.initDevicePairingLatencyMeasurement = F));
  },
  98,
);
