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
      var e, t, a, i, l;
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
      var s =
          (e = n("cr:17219")) == null
            ? void 0
            : e.getWindowsBridge(
                r("WAWebWindowsHybridBridgeInitiator").WAWebAppBootstrap,
              ),
        m = (t = n("cr:34988")) != null ? t : {},
        _ = m.initializeWindowsSettingChangeHandlers;
      (_ == null || _(),
        r("WAWebEnvironment").isWindows &&
          o("WAWebUserPrefsBase").userPreferencesStoreBase.set(
            o("WAWebUserPrefsKeys").UserPrefs.WindowsIsAdaptiveLayoutEnabled,
            !0,
          ),
        s == null || (a = s.abProps) == null || a.initialize(),
        o("WAWebEventSamplingCache").initializeEventSamplingCache(),
        o("WAWebWam").initWamRuntime(),
        s == null || (i = s.wam) == null || i.initialize());
      var f = (l = n("cr:35326")) != null ? l : {},
        g = f.startWamProcessingInWindowsBackgroundRun;
      (g == null || g(),
        o(
          "WAWebMetricsAttributionObservers",
        ).initializeMetricsAttributionObservers(),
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
        var h = r("getErrorSafe")(e);
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[emoji-trie] EmojiKeywordToUnicode setup failed: ",
                ", stack: ",
                "",
              ])),
            e,
            h.stack,
          )
          .sendLogs(
            "[emoji-trie] EmojiKeywordToUnicode setup failed: " + h.message,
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
      var y = o("WAWebUserPrefsMeUser").getMaybeMeDevicePn(),
        C = o("WAWebUserPrefsMeUser").getMaybeMeDeviceLid(!1),
        b = o("WAWebWidToJid").widToMyJids(y);
      (o("WAWebGlobals").setGlobals({
        jidUtils: o("WAJids").createJidUtils({ platform: "whatsapp" }),
        myJids: b,
        lidDeviceJid: C == null ? void 0 : C.toString(),
        runInTransaction: o("WAWebRunInTransaction").runInTransaction,
      }),
        (b != null || C != null) &&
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
