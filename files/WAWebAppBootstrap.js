__d(
  "WAWebAppBootstrap",
  [
    "WAGetUrlSpoofChecksWasm",
    "WAJids",
    "WALogger",
    "WAWap",
    "WAWebABPropsCache",
    "WAWebAppSwInitializer",
    "WAWebBackendWorkerInitState",
    "WAWebBrLastUsedPaymentMethodCache",
    "WAWebBrokerBackendInterface",
    "WAWebBuildConstants",
    "WAWebCacheStoreGatingUtil",
    "WAWebClientFeatureFlags",
    "WAWebConfigureWindowEvents",
    "WAWebConsoleLogLevelSharing",
    "WAWebCrashAnnotations",
    "WAWebDebugSetup",
    "WAWebDeleteGuestSessionOnWebLoad",
    "WAWebDesktopUpsellUtils",
    "WAWebEmojiKeywordToUnicode",
    "WAWebEnvironment",
    "WAWebEventSamplingCache",
    "WAWebFrontendL10nHelpers",
    "WAWebGlobals",
    "WAWebHandlePreviousLogout",
    "WAWebHatchChatListActivityText",
    "WAWebIdbQplImpl",
    "WAWebImagineActionMediaInputLogging",
    "WAWebInfraErrorLogger",
    "WAWebInvocationInterface",
    "WAWebKeyboardShortcuts",
    "WAWebLocalWipeRecord",
    "WAWebLoggerOnError",
    "WAWebLoginBounceGuard",
    "WAWebLoomStuckTraceEviction",
    "WAWebMainThreadLogger",
    "WAWebMetricsAttributionObservers",
    "WAWebNetworkCrashAnnotations",
    "WAWebODS",
    "WAWebPageLoadLoggingImpl",
    "WAWebPrefetchHatchDetailsOnLogin",
    "WAWebRunInTransaction",
    "WAWebStorageErrorHandlingUtils",
    "WAWebSupportChatAuthRefresh",
    "WAWebSuspiciousLinkCacheRefresh",
    "WAWebSuspiciousLinkMetrics",
    "WAWebSuspiciousLinkWam",
    "WAWebSyncdUploadFatalErrorMetric",
    "WAWebUim",
    "WAWebUserPrefsBase",
    "WAWebUserPrefsKeys",
    "WAWebUserPrefsMeUser",
    "WAWebUserUtils",
    "WAWebVCCssBgScanChildrenFirst",
    "WAWebWam",
    "WAWebWamPageLoadReporter",
    "WAWebWamWorkerSpecificEvents",
    "WAWebWidToJid",
    "WAWebWindowsHybridBridgeInitiator",
    "WDSShortcutResolver",
    "cr:13019",
    "cr:17219",
    "cr:17677",
    "cr:34988",
    "cr:35326",
    "cr:37781",
    "cr:5203",
    "getErrorSafe",
    "gkx",
    "initWAWebPlatformWebPage",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m = (e = n("cr:13019")) != null ? e : {},
      p = m.reportPotentialWebDataLoss,
      _ = null;
    async function f() {
      return (
        _ != null ||
          (o("WAWebMainThreadLogger").initializeWAWebMainThreadLogger(),
          o("WAWebSuspiciousLinkMetrics").configureSuspiciousLinkMetrics(
            "main",
            o("WAWebSuspiciousLinkWam").commitSuspiciousLinkMetric,
          ),
          r("justknobx")._("7345") &&
            (o(
              "WAWebSuspiciousLinkCacheRefresh",
            ).initSuspiciousLinkCacheRefresh(),
            o("WAGetUrlSpoofChecksWasm")
              .preloadSuspiciousHostChecks()
              .then(
                o("WAWebBackendWorkerInitState")
                  .recordInitSuspiciousHostChecksModule,
              )
              .catch(function (e) {
                (o("WAWebSuspiciousLinkMetrics").recordSuspiciousLinkMetric(
                  "init-exception",
                ),
                  o("WALogger")
                    .ERROR(
                      s ||
                        (s = babelHelpers.taggedTemplateLiteralLoose([
                          "Host-check initialization failed",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e))
                    .sendLogs("suspicious-host-checks-init-failed"));
              })),
          (_ = g())),
        _
      );
    }
    async function g() {
      var e, t, a, i, l, s;
      (o("WAWebIdbQplImpl").setIdbQplImpl(),
        r("WAWebODS").incr("web.app.bootstrap"),
        o("WAWebLocalWipeRecord").countRecordedLocalWipe(),
        n("cr:5203") == null || n("cr:5203")(),
        o("WDSShortcutResolver").registerWDSShortcutResolver(
          o("WAWebKeyboardShortcuts").getWDSShortcuts,
        ),
        o("WAWebInfraErrorLogger").addListenerToErrorPubSub(),
        (window.onerror = o("WAWebLoggerOnError").onErrorHandler),
        (window.onunhandledrejection =
          o("WAWebLoggerOnError").onUnhandledPromiseRejection),
        r("initWAWebPlatformWebPage")(),
        o(
          "WAWebSyncdUploadFatalErrorMetric",
        ).initialiseFatalErrorMetricUploading(),
        o("WAWebCrashAnnotations").annotateCrashWithRecentLoads(),
        o("WAWebCrashAnnotations").annotateCrashWithPlatform(),
        o("WAWebCrashAnnotations").annotateCrashWithSavedQeGroup(),
        o("WAWebCrashAnnotations").annotateCrashWithSavedCrashArms(),
        o("WAWebNetworkCrashAnnotations").annotateCrashWithNetworkState(),
        await o(
          "WAWebDeleteGuestSessionOnWebLoad",
        ).maybeDeleteGuestSessionOnWebLoad(),
        await o("WAWebHandlePreviousLogout").handlePreviousLogoutFailures(),
        o("WAWebLoginBounceGuard").resetLoginBounceCount(),
        o("WAWebPageLoadLoggingImpl").setPageLoadLoggingImpl(),
        o("WAWebABPropsCache").initializeABPropsCache(),
        o("WAWebClientFeatureFlags").overwriteDebugFeatures());
      var m =
          (e = n("cr:17219")) == null
            ? void 0
            : e.getWindowsBridge(
                r("WAWebWindowsHybridBridgeInitiator").WAWebAppBootstrap,
              ),
        _ = (t = n("cr:34988")) != null ? t : {},
        f = _.initializeWindowsSettingChangeHandlers;
      (f == null || f(),
        r("WAWebEnvironment").isWindows &&
          o("WAWebUserPrefsBase").userPreferencesStoreBase.set(
            o("WAWebUserPrefsKeys").UserPrefs.WindowsIsAdaptiveLayoutEnabled,
            !0,
          ),
        m == null || (a = m.abProps) == null || a.initialize(),
        o("WAWebEventSamplingCache").initializeEventSamplingCache(),
        o("WAWebWam").initWamRuntime(),
        m == null || (i = m.wam) == null || i.initialize());
      var g = (l = n("cr:35326")) != null ? l : {},
        h = g.startWamProcessingInWindowsBackgroundRun;
      (h == null || h(),
        o(
          "WAWebMetricsAttributionObservers",
        ).initializeMetricsAttributionObservers(),
        (s = n("cr:37781")) == null || s.startAeaPageLoadProbe(),
        o("WAWebLoomStuckTraceEviction").initWebLoomStuckTraceEviction(),
        o("WAWebVCCssBgScanChildrenFirst").initVCCssBgScanChildrenFirst(),
        o("WAWebConsoleLogLevelSharing").initConsoleLogLevelSharing(),
        n("WAWebWamWorkerSpecificEvents"),
        o("WAWebWamPageLoadReporter").exeTimer.start(),
        o("WAWebInvocationInterface").set(r("WAWebBrokerBackendInterface")),
        o("WAWebDebugSetup").setupDebugGlobal(),
        o("WAWebConfigureWindowEvents").configureWindowEvents());
      try {
        o("WAWebEmojiKeywordToUnicode").updateEmojiTrie();
      } catch (e) {
        var y = r("getErrorSafe")(e);
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[emoji-trie] EmojiKeywordToUnicode setup failed: ",
                ", stack: ",
                "",
              ])),
            e,
            y.stack,
          )
          .sendLogs(
            "[emoji-trie] EmojiKeywordToUnicode setup failed: " + y.message,
          );
      }
      (o("WAWebFrontendL10nHelpers").extendWAWebLocalePrefCookieTtl(),
        o(
          "WAWebFrontendL10nHelpers",
        ).mungeWAWebLocaleOverrideFromUrlIfNecessary(),
        o("WAWebWamPageLoadReporter").exeTimer.end(),
        r("gkx")("16539") && o("WAWap").enableXMLFormat(),
        o(
          "WAWebDesktopUpsellUtils",
        ).isWebUserOnSupportedWindowsOSForUWPAsync());
      var C = o("WAWebUserPrefsMeUser").getMaybeMeDevicePn(),
        b = o("WAWebUserPrefsMeUser").getMaybeMeDeviceLid(!1),
        v = o("WAWebWidToJid").widToMyJids(C);
      (o("WAWebGlobals").setGlobals({
        jidUtils: o("WAJids").createJidUtils({ platform: "whatsapp" }),
        myJids: v,
        lidDeviceJid: b == null ? void 0 : b.toString(),
        runInTransaction: o("WAWebRunInTransaction").runInTransaction,
      }),
        (v != null || b != null) &&
          o("WAWebBackendWorkerInitState").resolveJidsReady(),
        o("WAWebCacheStoreGatingUtil").initStorageOptimizationFlags(),
        o("WAWebAppSwInitializer").initializeSw({
          swScriptPath: "/sw.js",
          swScope: "/",
        }),
        o("WAWebStorageErrorHandlingUtils").persistAppReloadMarker(),
        r("WAWebEnvironment").isWindows &&
          !o("WAWebUserUtils").hasLoggedIn() &&
          (p == null || p()),
        o("WAWebUim").setupUimListeners(),
        o("WAWebPrefetchHatchDetailsOnLogin").initHatchDetailsPrefetchOnLogin(),
        o("WAWebHatchChatListActivityText").registerHatchChatListActivityText(),
        o(
          "WAWebBrLastUsedPaymentMethodCache",
        ).initLastUsedBrPaymentMethodCacheLifecycle(),
        o(
          "WAWebImagineActionMediaInputLogging",
        ).initImagineActionMediaInputLogging(),
        o("WAWebSupportChatAuthRefresh").initSupportChatAuthRefresh(),
        n("cr:17677") == null || n("cr:17677").init(),
        o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "[app] bootstrap done",
            ])),
        ),
        o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "[app] version: ",
              "",
            ])),
          o("WAWebBuildConstants").VERSION_STR,
        ));
    }
    l.bootstrapApp = f;
  },
  98,
);
