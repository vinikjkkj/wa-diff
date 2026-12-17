__d(
  "WAWebHandleDeferredMessages",
  [
    "WALogger",
    "WAPromiseEach",
    "WAProtoEntryLimitError",
    "WAWebApiDeferredMessagesStorage",
    "WAWebApiHydrateWidsUtil",
    "WAWebGroupRootKeyEntryPoints",
    "WAWebHandleHistorySyncNotification",
    "WAWebKeyManagementHandleKeyRequestApi",
    "WAWebKeyManagementHandleKeyShareApi",
    "WAWebMsgProcessingApiUtils",
    "WAWebNonMessageDataRequestHandler",
    "WAWebParsedProtocolMsgType",
    "WAWebProtobufsE2E.pb",
    "decodeProtobuf",
    "justknobx",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u() {
      var t = await o("WAWebApiDeferredMessagesStorage").getDeferredMessages(),
        n = function (t) {
          return (
            (t == null ? void 0 : t.type) ===
            o("WAWebParsedProtocolMsgType").PARSED_PROTOCOL_MESSAGE_TYPE
              .GROUP_ROOT_KEY
          );
        },
        a = async function (n, a) {
          if (n) {
            var t = n.bizInfo,
              i = n.info,
              l = n.paymentInfo,
              u = n.plaintext,
              c = n.type;
            if (
              c !==
              o("WAWebParsedProtocolMsgType").PARSED_PROTOCOL_MESSAGE_TYPE
                .GROUP_ROOT_KEY
            ) {
              var d = o("WAWebApiHydrateWidsUtil").hydrateWids(i),
                m;
              try {
                m = o("decodeProtobuf").decodeProtobuf(
                  o("WAWebProtobufsE2E.pb").MessageSpec,
                  u,
                );
              } catch (t) {
                if (
                  t instanceof
                    o("WAProtoEntryLimitError").ProtobufEntryLimitError &&
                  r("justknobx")._("7544")
                ) {
                  o("WALogger").ERROR(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[deferred-message] message over protobuf entry limit: ",
                        "",
                      ])),
                    t.code,
                  );
                  return;
                }
                throw t;
              }
              var p = o("WAWebMsgProcessingApiUtils").getFrom(d),
                _ = await o("WAWebMsgProcessingApiUtils").parseProtocolMessage({
                  info: d,
                  msgProtobuf: m,
                  paymentInfo: l,
                  bizInfo: t,
                  hsmInfo: null,
                });
              if (_ == null) {
                o("WALogger").ERROR(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[push-notification] deferred: parseProtocolMessage failed",
                    ])),
                );
                return;
              }
              e: {
                if (
                  c ===
                  o("WAWebParsedProtocolMsgType").PARSED_PROTOCOL_MESSAGE_TYPE
                    .HISTORY
                ) {
                  await o(
                    "WAWebHandleHistorySyncNotification",
                  ).handleHistorySyncNotification(
                    r("nullthrows")(_ == null ? void 0 : _.history),
                    p,
                    d.externalId,
                  );
                  break e;
                }
                if (
                  c ===
                  o("WAWebParsedProtocolMsgType").PARSED_PROTOCOL_MESSAGE_TYPE
                    .APP_STATE_SYNC_KEY_SHARE
                ) {
                  await o(
                    "WAWebKeyManagementHandleKeyShareApi",
                  ).handleAppStateSyncKeyShare(
                    r("nullthrows")(
                      _ == null ? void 0 : _.appStateSyncKeyShare,
                    ),
                    p,
                  );
                  break e;
                }
                if (
                  c ===
                  o("WAWebParsedProtocolMsgType").PARSED_PROTOCOL_MESSAGE_TYPE
                    .APP_STATE_SYNC_KEY_REQUEST
                ) {
                  await o(
                    "WAWebKeyManagementHandleKeyRequestApi",
                  ).handleAppStateSyncKeyRequest(
                    r("nullthrows")(
                      _ == null ? void 0 : _.appStateSyncKeyRequest,
                    ),
                    p,
                  );
                  break e;
                }
                if (
                  c ===
                  o("WAWebParsedProtocolMsgType").PARSED_PROTOCOL_MESSAGE_TYPE
                    .PEER_DATA_OPERATION_REQUEST_RESPONSE_MESSAGE
                ) {
                  await o(
                    "WAWebNonMessageDataRequestHandler",
                  ).handlePeerDataOperationRequestResponse(
                    d.externalId,
                    r("nullthrows")(
                      _ == null
                        ? void 0
                        : _.peerDataOperationRequestResponseMessage,
                    ),
                  );
                  break e;
                }
                if (
                  c ===
                  o("WAWebParsedProtocolMsgType").PARSED_PROTOCOL_MESSAGE_TYPE
                    .PEER_DATA_OPERATION_REQUEST_MESSAGE
                ) {
                  await o(
                    "WAWebNonMessageDataRequestHandler",
                  ).handlePeerDataOperationRequest(
                    d.externalId,
                    r("nullthrows")(
                      _ == null ? void 0 : _.peerDataOperationRequestMessage,
                    ),
                  );
                  break e;
                }
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    c,
                );
              }
              await o("WAWebApiDeferredMessagesStorage").deleteDeferredMessage(
                n.id,
              );
            }
          }
        };
      try {
        await o("WAPromiseEach").promiseEach(
          t.filter(function (e) {
            return !n(e);
          }),
          a,
        );
      } finally {
        await o("WAWebGroupRootKeyEntryPoints")
          .replayStoredGroupRootKeyMsgs(
            t.flatMap(function (e) {
              return e != null && n(e) ? [e] : [];
            }),
          )
          .finally(function () {
            o("WAWebGroupRootKeyEntryPoints").catchUpGroupRootKeyTelemetry();
          });
      }
    }
    l.default = u;
  },
  98,
);
