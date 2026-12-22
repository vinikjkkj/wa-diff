__d(
  "WAWebHandleSuccess",
  [
    "WABase64",
    "WACustomError",
    "WADeprecatedWapParser",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebABPropsLocalStorage",
    "WAWebAbPropsSyncJob",
    "WAWebBackendEventBus",
    "WAWebChatdLoginIdentity",
    "WAWebChatdLoginOutcomeCounters",
    "WAWebCollectionHandlerActions",
    "WAWebCryptoEncKeyHelper",
    "WAWebDbEncryptionKey",
    "WAWebEnvironment",
    "WAWebForceFlushWamBuffers",
    "WAWebMediaHosts",
    "WAWebOfflineResumeUtils",
    "WAWebOfflineSyncQplSession",
    "WAWebPageLoadLogging",
    "WAWebPassiveModeManager",
    "WAWebSyncdGetActionHandler",
    "WAWebUpdateClockSkewUtils",
    "WAWebUpdateMeLidUtils",
    "WAWebUserPrefsGeneral",
    "WAWebUserPrefsMeUser",
    "WAWebWamDeviceLinkReporter",
    "WAWebWamPageLoadReporter",
    "WAWebWidFactory",
    "WAWebWindowsHybridBridgeInitiator",
    "cr:17219",
    "cr:22575",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d =
        n("cr:17219") == null
          ? void 0
          : n("cr:17219").getWindowsBridge(
              r("WAWebWindowsHybridBridgeInitiator").WAWebHandleSuccess,
            ),
      m = new (r("WADeprecatedWapParser"))("successParser", function (e) {
        return (
          e.assertTag("success"),
          {
            ts: e.attrTime("t"),
            companionEncStatic:
              e.maybeAttrString("companion_enc_static") || "NULL",
            lid: e.maybeAttrString("lid"),
            displayName: e.maybeAttrString("display_name"),
            abpropsRefreshId: e.maybeAttrInt("abprops"),
            groupAbpropsRefreshId: e.maybeAttrInt("group_abprops"),
          }
        );
      });
    async function p(t) {
      var a, i, l;
      (o("WAWebPageLoadLogging").addPageLoadQplPoint("success_received"),
        o("WAWebOfflineSyncQplSession").OfflineSyncQpl.mark(
          o("WAWebOfflineSyncQplSession").OfflineSyncPoint.SuccessReceived,
        ));
      var s = m.parse(t);
      if (s.error)
        return (
          o("WALogger").ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "handleSuccess: failed to parse ",
                "",
              ])),
            s.error,
          ),
          Promise.reject(s.error)
        );
      var u = s.success;
      (o("WAWebChatdLoginOutcomeCounters").countChatdLoginAccepted(),
        o("WAWebChatdLoginIdentity").onChatdLoginSucceeded(),
        _(),
        o("WAWebUpdateClockSkewUtils").updateClockSkew(u.ts),
        o("WAWebUpdateMeLidUtils").updateMeLid(
          u.lid != null ? o("WAWebWidFactory").createWid(u.lid) : null,
        ),
        n("cr:22575") == null ||
          n("cr:22575").recoverRcodResumeOnFirstLogin(u.ts),
        u.displayName != null &&
          o("WAWebUserPrefsMeUser").setMeDisplayName(u.displayName),
        o("WAWebSyncdGetActionHandler").setActionHandlers(
          o("WAWebCollectionHandlerActions").ActionHandlers,
        ),
        o("WAWebBackendEventBus").BackendEventBus.triggerTemporaryBan({
          banned: !1,
        }),
        o("WAWebPassiveModeManager").PassiveTaskManager.executePassiveTasks(),
        o("WAWebUserPrefsGeneral").setOfflinePushDisabled(!1));
      var c = u.companionEncStatic;
      (o(
        "WAWebDbEncryptionKey",
      ).DbEncKeyStore.generateFinalDbEncryptionAndFtsKey(c),
        o(
          "WAWebCryptoEncKeyHelper",
        ).generateFinalDbEncryptionAndFtsKeyForInvoker(c),
        o("WAWebOfflineResumeUtils").startGroupsAndContactsRestoreAtLogin(),
        r("WAWebEnvironment").isWindows && r("justknobx")._("5257") && f(c),
        d == null || (a = d.contacts) == null || a.initialize());
      var p = (i = u.abpropsRefreshId) != null ? i : 0,
        h = o("WAWebABPropsLocalStorage").getRefreshId(),
        y = r("justknobx")._("2086"),
        C = o("WAWebABPropsLocalStorage").getWebRefreshId();
      if (
        (C !== y && o("WAWebABPropsLocalStorage").setWebRefreshId(y),
        (p !== 0 && h !== p) || (y !== 0 && C !== y))
      ) {
        var b = o("WAWebABPropsLocalStorage").isABPropsAfterFirstSync();
        b &&
          (await o("WAWebAbPropsSyncJob").syncABPropsTask({
            localRefreshId: h !== p ? h : C,
            shouldSendHash: !1,
          }));
      }
      var v = (l = u.groupAbpropsRefreshId) != null ? l : 0,
        S = o("WAWebABPropsLocalStorage").getGroupAbPropsRefreshId();
      (v !== 0 &&
        v !== S &&
        o("WAWebABPropsLocalStorage").setGroupAbPropsEmergencyPushTimestamp(
          u.ts,
        ),
        await g(1e3));
    }
    function _() {
      !o("WAWebWamDeviceLinkReporter").hasPendingDeviceLinkEvent() ||
        !r("justknobx")._("8929") ||
        (o("WAWebWamPageLoadReporter").startWamProcessing() &&
          o("WAWebForceFlushWamBuffers").forceFlushAllWamAndQplBuffers(!1));
    }
    async function f(e) {
      var t = d == null ? void 0 : d.serverEncKeySaltBridge;
      if (t == null) {
        o("WALogger").ERROR(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[saveServerEncKeySalt] bridge unavailable",
            ])),
        );
        return;
      }
      var n = new TextEncoder(),
        r = o("WABase64").encodeB64(n.encode(e));
      await t.setServerEncKeySalt(r);
    }
    async function g(e) {
      try {
        await o("WAPromiseTimeout").promiseTimeout(
          o("WAWebMediaHosts").mediaHosts.forceRefresh(
            new AbortController().signal,
          ),
          e,
        );
      } catch (e) {
        e instanceof o("WACustomError").TimeoutError
          ? o("WALogger")
              .LOG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "fetching mms4 hosts on startup exceeded timeout",
                  ])),
              )
              .sendLogs("mms4-fetch-host-timeout", { sampling: 0 })
          : o("WALogger")
              .ERROR(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "fetching mms4 hosts on startup failed: ",
                    "",
                  ])),
                e,
              )
              .sendLogs("mms4-fetch-host-failed");
      }
    }
    l.default = p;
  },
  98,
);
