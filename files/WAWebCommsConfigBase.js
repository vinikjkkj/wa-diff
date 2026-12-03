__d(
  "WAWebCommsConfigBase",
  [
    "WALogger",
    "WASmaxUnifiedSessionShareRPC",
    "WAWapJid",
    "WAWebABProps",
    "WAWebBackendEventBusWorkerCompatible",
    "WAWebCommsProcessAck",
    "WAWebCommsSendPing",
    "WAWebCommsUnifiedSessionId",
    "WAWebEnvironment",
    "WAWebNoop",
    "WAWebOfflineResumePreAckHandler",
    "WAWebOpenChatSocket",
    "WAWebSocketConstants",
    "WAWebStanzaValidation",
    "cr:17672",
    "getErrorSafe",
    "gkx",
    "justknobx",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 9e5;
    function d(e, t) {
      !r("gkx")("16539") ||
        n("cr:17672") == null ||
        (o("WAWebABProps").getABPropConfigValue("web_memlab_fixes_4") &&
          !n("cr:17672").hasDevToolHandler()) ||
        n("cr:17672").sendNewStanzaToDevTool(e, t);
    }
    function m() {
      return {
        jitter: 0.1,
        max: c,
        algo: { type: "fibonacci", first: 1e3, second: 1e3 },
        relativeDelay: !1,
      };
    }
    function p(t) {
      var n = o(
        "WAWebOfflineResumePreAckHandler",
      ).createParseAndSerializeOfflinePreAck(t.isRegistered);
      return function (a) {
        var i,
          l = a || { passive: !1, pull: !1 };
        return {
          maxRetries: Number.MAX_SAFE_INTEGER,
          openChatSocket: function (n, a) {
            return (
              o("WAWebABProps").getABPropConfigValue(
                "web_comms_socket_reconnect_enabled",
              )
                ? (l.signal = r("nullthrows")(a))
                : (l.signal = new AbortController().signal),
              o("WAWebOpenChatSocket")
                .openChatSocket(l, t.isRegistered(), t.getRoutingInfo)
                .then(function (e) {
                  return (n(), (l.passive = !1), e);
                })
            );
          },
          healthCheckInterval: 15,
          deadSocketTime: 2e4,
          maxSocketLoopWaitTime: c,
          shouldCloseStaleSocket: !0,
          socketReconnectBackoffAlgo: m(),
          shouldBlockReceivingUntilSuccess: !0,
          handlers: {
            onConnect: function () {
              t.isRegistered() &&
                (_(),
                o("WAWebBackendEventBusWorkerCompatible")
                  .getBackendEventBus()
                  .triggerSetSocketState(
                    o("WAWebSocketConstants").SOCKET_STATE.CONNECTED,
                  ),
                l.openStreamAfterLogin !== !0 &&
                  o("WAWebBackendEventBusWorkerCompatible")
                    .getBackendEventBus()
                    .triggerOpenSocketStream());
            },
            onDisconnect: function (t) {
              o("WAWebBackendEventBusWorkerCompatible")
                .getBackendEventBus()
                .triggerSocketStreamDisconnected(t);
            },
            onSocketOpen: function () {
              o("WAWebBackendEventBusWorkerCompatible")
                .getBackendEventBus()
                .triggerSetSocketState(
                  o("WAWebSocketConstants").SOCKET_STATE.PAIRING,
                );
            },
            onSocketLoopIteration: function (t) {
              o("WAWebBackendEventBusWorkerCompatible")
                .getBackendEventBus()
                .triggerSetSocketState(
                  o("WAWebSocketConstants").SOCKET_STATE.OPENING,
                );
            },
            onConnectionChange: r("WAWebNoop"),
            onOptimisticConnectionChange: r("WAWebNoop"),
            onBeforeCastStanza: function (r, a) {
              r.tag === "ack" &&
                !(a != null && a.preAck) &&
                !o("WAWebBackendEventBusWorkerCompatible").getBackendEventBus()
                  .isOfflineDeliveryEnd &&
                t.storageReady.then(function () {
                  return n(r);
                }, g);
            },
            onCastStanza: function (n) {
              (r("gkx")("26259") &&
                n.tag === "ack" &&
                !(n.attrs.to instanceof o("WAWapJid").WapJid) &&
                o("WALogger")
                  .ERROR(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "ack.to is a ",
                        " not a WapJid: ",
                        "",
                      ])),
                    typeof n.attrs.to,
                    n,
                  )
                  .sendLogs("send-string-jid"),
                d(n, !0),
                o("WAWebStanzaValidation").validateSentStanza(n));
            },
            onHandleAck: function (n) {
              t.storageReady.then(function () {
                return r("WAWebCommsProcessAck")(n);
              }, g);
            },
            onHandleStanza: function (t) {
              d(t, !1);
            },
            onSendIq: o("WAWebStanzaValidation").validateSentStanza,
            onClockSkewUpdate:
              (i = t.onClockSkewUpdate) != null
                ? i
                : o("WAWebCommsSendPing").updateClockSkew,
          },
          isPauseEnabled: r("WAWebEnvironment").isWindows,
        };
      };
    }
    function _() {
      try {
        var e = o("WAWebCommsUnifiedSessionId").getCommsUnifiedSessionId();
        if (e == null || !r("justknobx")._("5513")) return;
        o("WASmaxUnifiedSessionShareRPC")
          .sendShareRPC({ unifiedSessionId: e })
          .catch(f);
      } catch (e) {
        f(e);
      }
    }
    function f(e) {
      o("WALogger")
        .ERROR(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[comms] unified session share failed",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .sendLogs("unified-session-share-failed");
    }
    function g(e) {
      o("WALogger")
        .ERROR(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[comms] storage failed to initialize, dropping ack storage work",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .sendLogs("comms-storage-unavailable", { sampling: 0.01 });
    }
    ((l.createGetCommsConfig = p), (l.shareUnifiedSessionId = _));
  },
  98,
);
