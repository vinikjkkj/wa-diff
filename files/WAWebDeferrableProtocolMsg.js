__d(
  "WAWebDeferrableProtocolMsg",
  [
    "WALogger",
    "WAPromiseDelays",
    "WATimeUtils",
    "WAWebApiDeferredMessagesStorage",
    "WAWebGroupRootKeyEntryPoints",
    "WAWebGroupRootKeyGatingUtils",
    "WAWebParsedProtocolMsgType",
    "WAWebProtobufsE2E.pb",
    "WAWebRuntimeEnvironmentUtils",
    "WAWebWorkerSafeBackendApi",
    "encodeProtobuf",
    "getErrorSafe",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = [1e3, 1e4, o("WATimeUtils").MINUTE_MILLISECONDS];
    function d(e) {
      return (
        e.history != null ||
        e.appStateSyncKeyShare != null ||
        e.appStateSyncKeyRequest != null ||
        e.peerDataOperationRequestResponseMessage != null ||
        e.peerDataOperationRequestMessage != null
      );
    }
    function m(e) {
      var t = e.bizInfo,
        n = e.from,
        r = e.info,
        a = e.parsed,
        i = e.paymentInfo,
        l = e.plaintext,
        s = g(a);
      return o("WAWebRuntimeEnvironmentUtils").isWorker()
        ? o("WAWebApiDeferredMessagesStorage").updateDeferredMessages([
            {
              id: r.externalId,
              type: s,
              plaintext: l,
              info: r,
              paymentInfo: i,
              bizInfo: t,
            },
          ])
        : h(s, a, n, r);
    }
    async function p(t) {
      var n,
        a = t.bizInfo,
        i = t.groupRootKeyMsg,
        l = t.info,
        s = t.paymentInfo;
      if (
        !(
          i == null ||
          !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled()
        )
      ) {
        var u = {
          id: l.externalId,
          type: o("WAWebParsedProtocolMsgType").PARSED_PROTOCOL_MESSAGE_TYPE
            .GROUP_ROOT_KEY,
          plaintext: o("encodeProtobuf")
            .encodeProtobuf(o("WAWebProtobufsE2E.pb").MessageSpec, i)
            .readByteArrayView(),
          info: babelHelpers.extends({}, l, {
            clientReceivedTsMillis:
              (n = l.clientReceivedTsMillis) != null ? n : Date.now(),
          }),
          paymentInfo: s,
          bizInfo: a,
        };
        try {
          await o("WAWebGroupRootKeyEntryPoints").deferGroupRootKeyMsg(u);
        } catch (t) {
          var c;
          if (
            ((c = i.protocolMessage) == null ? void 0 : c.type) ===
            o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
              .MEMBERSHIP_FORM_KEY_FINGERPRINT_VERIFICATION
          )
            throw t;
          (o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to store a root key message, trying again",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
            _(u));
          return;
        }
        f(u);
      }
    }
    async function _(e, t) {
      var n = t === void 0 ? c : t,
        a = n[0],
        i = babelHelpers.arrayLikeToArray(n).slice(1);
      await o("WAPromiseDelays").delayMs(a);
      try {
        await o("WAWebGroupRootKeyEntryPoints").deferGroupRootKeyMsg(e);
      } catch (t) {
        if (i.length > 0) return _(e, i);
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] failed to store a root key message, dropped it",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("group-root-key-msg-store-failed", { sampling: 0.01 });
        return;
      }
      f(e);
    }
    function f(e) {
      o("WAWebRuntimeEnvironmentUtils").isWorker() ||
        o("WAWebGroupRootKeyEntryPoints")
          .replayStoredGroupRootKeyMsgs([e])
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] failed to hand a stored root key message to the replay",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("group-root-key-msg-replay-failed", { sampling: 0.01 });
          });
    }
    function g(e) {
      return ((typeof e == "object" && e !== null) || typeof e == "function") &&
        "history" in e
        ? o("WAWebParsedProtocolMsgType").PARSED_PROTOCOL_MESSAGE_TYPE.HISTORY
        : ((typeof e == "object" && e !== null) || typeof e == "function") &&
            "appStateSyncKeyShare" in e
          ? o("WAWebParsedProtocolMsgType").PARSED_PROTOCOL_MESSAGE_TYPE
              .APP_STATE_SYNC_KEY_SHARE
          : ((typeof e == "object" && e !== null) || typeof e == "function") &&
              "appStateSyncKeyRequest" in e
            ? o("WAWebParsedProtocolMsgType").PARSED_PROTOCOL_MESSAGE_TYPE
                .APP_STATE_SYNC_KEY_REQUEST
            : ((typeof e == "object" && e !== null) ||
                  typeof e == "function") &&
                "peerDataOperationRequestResponseMessage" in e
              ? o("WAWebParsedProtocolMsgType").PARSED_PROTOCOL_MESSAGE_TYPE
                  .PEER_DATA_OPERATION_REQUEST_RESPONSE_MESSAGE
              : ((typeof e == "object" && e !== null) ||
                    typeof e == "function") &&
                  "peerDataOperationRequestMessage" in e
                ? o("WAWebParsedProtocolMsgType").PARSED_PROTOCOL_MESSAGE_TYPE
                    .PEER_DATA_OPERATION_REQUEST_MESSAGE
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        e,
                    );
                  })();
    }
    function h(e, t, n, a) {
      e: {
        if (
          e ===
          o("WAWebParsedProtocolMsgType").PARSED_PROTOCOL_MESSAGE_TYPE.HISTORY
        ) {
          return (
            o("WAWebWorkerSafeBackendApi").workerSafeSendAndReceive(
              "handleHistorySyncNotification",
              {
                historySyncMetaData: r("nullthrows")(t.history),
                from: n,
                externalId: a.externalId,
              },
            ),
            null
          );
          break e;
        }
        if (
          e ===
          o("WAWebParsedProtocolMsgType").PARSED_PROTOCOL_MESSAGE_TYPE
            .APP_STATE_SYNC_KEY_SHARE
        )
          return o("WAWebWorkerSafeBackendApi").workerSafeSendAndReceive(
            "handleAppStateSyncKeyShare",
            { keyShare: r("nullthrows")(t.appStateSyncKeyShare), from: n },
          );
        if (
          e ===
          o("WAWebParsedProtocolMsgType").PARSED_PROTOCOL_MESSAGE_TYPE
            .APP_STATE_SYNC_KEY_REQUEST
        ) {
          return (
            o("WAWebWorkerSafeBackendApi").workerSafeSendAndReceive(
              "handleAppStateSyncKeyRequest",
              {
                keyRequest: r("nullthrows")(t.appStateSyncKeyRequest),
                from: n,
              },
            ),
            null
          );
          break e;
        }
        if (
          e ===
          o("WAWebParsedProtocolMsgType").PARSED_PROTOCOL_MESSAGE_TYPE
            .PEER_DATA_OPERATION_REQUEST_RESPONSE_MESSAGE
        ) {
          return (
            o("WAWebWorkerSafeBackendApi").workerSafeSendAndReceive(
              "handlePeerDataOperationRequestResponse",
              {
                stanzaId: a.externalId,
                response: r("nullthrows")(
                  t.peerDataOperationRequestResponseMessage,
                ),
              },
            ),
            null
          );
          break e;
        }
        if (
          e ===
          o("WAWebParsedProtocolMsgType").PARSED_PROTOCOL_MESSAGE_TYPE
            .PEER_DATA_OPERATION_REQUEST_MESSAGE
        ) {
          return (
            o("WAWebWorkerSafeBackendApi").workerSafeSendAndReceive(
              "handlePeerDataOperationRequest",
              {
                stanzaId: a.externalId,
                request: r("nullthrows")(t.peerDataOperationRequestMessage),
              },
            ),
            null
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    ((l.isDeferrableProtocolMsg = d),
      (l.handleDeferrableProtocolMsg = m),
      (l.handleOrDeferGroupRootKeyMsg = p));
  },
  98,
);
