__d(
  "WAWebHandleIdentityChange",
  [
    "WADeprecatedWapParser",
    "WAJids",
    "WALogger",
    "WASemaphore",
    "WAWap",
    "WAWebAeaModuleLoadObserver",
    "WAWebAeaRollout",
    "WAWebBackendApi",
    "WAWebCommsWapMd",
    "WAWebCreateOrReplaceDisplayNamesAndLidPnMappingsJob",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebIdentityChangeApiWorkerCompatible",
    "WAWebJidToWid",
    "WAWebManageE2ESessionsJob",
    "WAWebMarkBroadcastSenderKeyRotateForUser",
    "WAWebMessageQueue",
    "WAWebMessageQueueTimeout",
    "WAWebOfflineHandler",
    "WAWebReleaseToEventLoop",
    "WAWebSecurityCodeApi",
    "WAWebSendTcTokenWhenDeviceIdentityChange",
    "WAWebSessionScope",
    "WAWebSignal",
    "WAWebSignalCommonUtils",
    "WAWebSignalProtocolStore",
    "WAWebUserPrefsStatus",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "cr:17732",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = o("WAWebAeaModuleLoadObserver").lazyAeaModule(
        "IdentityChangeBaseline",
        function () {
          return n("cr:17732");
        },
      ),
      p = new (r("WADeprecatedWapParser"))("identityChange", function (e) {
        return (
          e.assertTag("notification"),
          e.assertAttr("type", "encrypt"),
          e.child("identity"),
          {
            wid: o("WAWebJidToWid").deviceJidToDeviceWid(
              e.attrDeviceJid("from"),
            ),
            stanzaId: e.attrString("id"),
            displayName: e.maybeAttrString("display_name"),
            lid: e.hasAttr("lid")
              ? o("WAWebJidToWid").deviceJidToDeviceWid(e.attrDeviceJid("lid"))
              : null,
            offline: e.maybeAttrString("offline"),
          }
        );
      });
    function _(t) {
      var n = p.parse(t);
      if (n.error)
        return (
          o("WALogger").ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "Parsing Error: ",
                "",
              ])),
            n.error.toString(),
          ),
          Promise.reject(n.error)
        );
      var a = n.success,
        i = a.displayName,
        l = a.lid,
        _ = a.offline,
        f = a.stanzaId,
        g = a.wid,
        y = o("WAWap").wap("ack", {
          to: o("WAWebCommsWapMd").DEVICE_JID(g),
          id: o("WAWap").CUSTOM_STRING(f),
          class: "notification",
        });
      if (g.device != null && g.device !== o("WAJids").DEFAULT_DEVICE_ID)
        return (
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "handleNewIdentity: ignore from companion device",
              ])),
          ),
          Promise.resolve(y)
        );
      if (o("WAWebUserUtils").isMePrimary(g))
        return (
          o("WAWebBackendApi").frontendFireAndForget(
            "handleSelfPrimaryIdentityChange",
            {},
          ),
          Promise.resolve(y)
        );
      var C =
        !r("isStringNullOrEmpty")(_) &&
        !o(
          "WAWebOfflineHandler",
        ).OfflineMessageHandler.isResumeFromRestartComplete();
      return o("WAWebMessageQueue")
        .onMessageQueue({
          chatWid: g,
          isOffline: C,
          msgCategory: null,
          dropOnDisconnect: !0,
          waitForAllChatsDrain: !0,
          action: async function () {
            var e = l ? o("WAWebWidFactory").asUserLidOrThrow(l) : null;
            await o(
              "WAWebIdentityChangeApiWorkerCompatible",
            ).clearDeviceRecordForIdentityChange({
              wid: g,
              stanzaLid: e,
              offline: C,
            });
            var t = await o("WAWebSignalProtocolStore")
              .getSignalProtocolStore()
              .loadIdentityKey(
                o("WAWebSignalCommonUtils").createSignalAddress(g).toString(),
              );
            if (!r("isStringNullOrEmpty")(t)) {
              var n;
              o("WALogger").LOG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[handleE2eIdentityChange] ",
                    " old identity, new session",
                  ])),
                g.toString(),
              );
              var a = o("WAWebWidFactory").asUserWidOrThrow(g);
              (await ((n = m()) == null
                ? void 0
                : n.saveAeaIdentityChangeBaseline(a, C)),
                await o("WAWebSignal").Session.deleteRemoteInfo(g),
                o("WAWebSecurityCodeApi")
                  .addSecurityCodeChangedNotifications({
                    user: a,
                    stanzaLid: e,
                    offline: C,
                  })
                  .catch(function (e) {
                    o("WALogger").WARN(
                      c ||
                        (c = babelHelpers.taggedTemplateLiteralLoose([
                          "addSecurityCodeChangedNotifications failed: ",
                          "",
                        ])),
                      String(e),
                    );
                  }),
                o(
                  "WAWebSendTcTokenWhenDeviceIdentityChange",
                ).sendTcTokenWhenDeviceIdentityChange(a),
                o("WAWebUserPrefsStatus").markStatusSenderKeyRotate([g]),
                o(
                  "WAWebMarkBroadcastSenderKeyRotateForUser",
                ).markBroadcastSenderKeyRotateForUser(g),
                (!C || o("WAWebAeaRollout").isAeaMonitoringEnabled()) &&
                  h(g, C).catch(function (e) {
                    o("WALogger").WARN(
                      d ||
                        (d = babelHelpers.taggedTemplateLiteralLoose([
                          "handleE2eIdentityChange: ensureE2ESessions failed with: ",
                          "",
                        ])),
                      String(e),
                    );
                  }),
                await o(
                  "WAWebCreateOrReplaceDisplayNamesAndLidPnMappingsJob",
                ).createOrReplaceDisplayNamesAndLidPnMappings(
                  [{ id: a, lid: e, displayName: i }],
                  !_,
                ));
            }
            return y;
          },
        })
        .catch(function (e) {
          return o("WAWebMessageQueueTimeout").handleMessageQueueTimeout(
            e,
            "identity_change",
          );
        });
    }
    var f = 16,
      g = new (o("WASemaphore").Semaphore)(f);
    async function h(e, t) {
      var n = function () {
        return o("WAWebManageE2ESessionsJob").ensureE2ESessions({
          identityChanged: !0,
          sessionScope: o("WAWebSessionScope").SessionScope.DEFAULT,
          wids: [e],
        });
      };
      if (!t) {
        await n();
        return;
      }
      await o(
        "WAWebEventsWaitForOfflineDeliveryEnd",
      ).waitForOfflineDeliveryEnd();
      var r = await g.acquire();
      try {
        await n();
      } finally {
        try {
          await o("WAWebReleaseToEventLoop").releaseToEventLoop();
        } finally {
          r.release();
        }
      }
    }
    l.handleE2eIdentityChange = _;
  },
  98,
);
