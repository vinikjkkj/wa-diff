__d(
  "WAWebHandleSuccess",
  [
    "WABase64",
    "WACustomError",
    "WADeprecatedWapParser",
    "WALogger",
    "WAPromiseTimeout",
    "WASmaxParseUtils",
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
    "WAWebGroupMetaConfigEmergencyPush",
    "WAWebGroupMetaConfigGating",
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
      d,
      m =
        n("cr:17219") == null
          ? void 0
          : n("cr:17219").getWindowsBridge(
              r("WAWebWindowsHybridBridgeInitiator").WAWebHandleSuccess,
            ),
      p = new (r("WADeprecatedWapParser"))("successParser", function (e) {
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
    async function _(t) {
      var a, i, l;
      (o("WAWebPageLoadLogging").addPageLoadQplPoint("success_received"),
        o("WAWebOfflineSyncQplSession").OfflineSyncQpl.mark(
          o("WAWebOfflineSyncQplSession").OfflineSyncPoint.SuccessReceived,
        ));
      var s = p.parse(t);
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
        f(),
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
        r("WAWebEnvironment").isWindows && r("justknobx")._("5257") && h(c),
        m == null || (a = m.contacts) == null || a.initialize());
      var d = (i = u.abpropsRefreshId) != null ? i : 0,
        _ = o("WAWebABPropsLocalStorage").getRefreshId(),
        C = r("justknobx")._("2086"),
        b = o("WAWebABPropsLocalStorage").getWebRefreshId();
      if (
        (b !== C && o("WAWebABPropsLocalStorage").setWebRefreshId(C),
        (d !== 0 && _ !== d) || (C !== 0 && b !== C))
      ) {
        var v = o("WAWebABPropsLocalStorage").isABPropsAfterFirstSync();
        v &&
          (await o("WAWebAbPropsSyncJob").syncABPropsTask({
            localRefreshId: _ !== d ? _ : b,
            shouldSendHash: !1,
          }));
      }
      var S = (l = u.groupAbpropsRefreshId) != null ? l : 0,
        R = o("WAWebABPropsLocalStorage").getGroupAbPropsRefreshId();
      (S !== 0 &&
        S !== R &&
        o("WAWebABPropsLocalStorage").setGroupAbPropsEmergencyPushTimestamp(
          u.ts,
        ),
        o("WAWebGroupMetaConfigGating").isGroupMetaConfigEnabled() && g(t),
        await y(1e3));
    }
    function f() {
      !o("WAWebWamDeviceLinkReporter").hasPendingDeviceLinkEvent() ||
        !r("justknobx")._("8929") ||
        (o("WAWebWamPageLoadReporter").startWamProcessing() &&
          o("WAWebForceFlushWamBuffers").forceFlushAllWamAndQplBuffers(!1));
    }
    function g(e) {
      var t = o("WASmaxParseUtils").optional(
        o("WASmaxParseUtils").attrIntRange,
        e,
        "mc_ep_version",
        0,
        void 0,
      );
      if (!t.success) {
        o("WALogger").WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[group-mc] could not read mc_ep_version from success: ",
              "",
            ])),
          t.error,
        );
        return;
      }
      o("WAWebGroupMetaConfigEmergencyPush").noteGroupMetaConfigEpVersion(
        t.value,
      );
    }
    async function h(e) {
      var t = m == null ? void 0 : m.serverEncKeySaltBridge;
      if (t == null) {
        o("WALogger").ERROR(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[saveServerEncKeySalt] bridge unavailable",
            ])),
        );
        return;
      }
      var n = new TextEncoder(),
        r = o("WABase64").encodeB64(n.encode(e));
      await t.setServerEncKeySalt(r);
    }
    async function y(e) {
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
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "fetching mms4 hosts on startup exceeded timeout",
                  ])),
              )
              .sendLogs("mms4-fetch-host-timeout", { sampling: 0 })
          : o("WALogger")
              .ERROR(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "fetching mms4 hosts on startup failed: ",
                    "",
                  ])),
                e,
              )
              .sendLogs("mms4-fetch-host-failed");
      }
    }
    l.default = _;
  },
  98,
);
