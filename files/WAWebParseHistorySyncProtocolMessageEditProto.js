__d(
  "WAWebParseHistorySyncProtocolMessageEditProto",
  [
    "WALogger",
    "WALongInt",
    "WAWebE2EProtoParser",
    "WAWebMessageEditValidationError",
    "WAWebProtobufMsgKeyUtils",
    "WAWebProtobufsE2E.pb",
    "WAWebWamEnumE2eFailureReason",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t) {
      var n = t.baseMessage,
        a = t.isUntrustedHistoryBundle,
        i = t.messageProtobuf,
        l = t.msgContext,
        s = i.protocolMessage;
      if (
        !(
          s == null ||
          (s == null ? void 0 : s.type) !==
            o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type.MESSAGE_EDIT
        ) &&
        !(l !== "history" && l !== "history_quoted")
      )
        try {
          var u,
            c,
            d,
            m = babelHelpers.extends({}, n, {
              latestEditSenderTimestampMs: o(
                "WALongInt",
              ).maybeNumberOrThrowIfTooLarge(s.timestampMs),
              latestEditMsgKey: n.id,
            }),
            p = s.editedMessage;
          if (p == null)
            throw new (o(
              "WAWebMessageEditValidationError",
            ).MessageEditValidationError)(
              o("WAWebMessageEditValidationError")
                .MessageEditValidationErrorCode.MISSING_EDITED_MESSAGE,
              o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
                .INVALID_MESSAGE,
            );
          var _ = s.key;
          if (_ == null)
            throw new (o(
              "WAWebMessageEditValidationError",
            ).MessageEditValidationError)(
              o("WAWebMessageEditValidationError")
                .MessageEditValidationErrorCode.MISSING_PROTOCOL_KEY,
              o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
                .INVALID_MESSAGE,
            );
          var f =
              (u = i.messageContextInfo) == null
                ? void 0
                : u.messageAssociation,
            g = p.messageContextInfo,
            h =
              f == null
                ? p
                : babelHelpers.extends({}, p, {
                    messageContextInfo: babelHelpers.extends({}, g, {
                      messageAssociation:
                        (c = g == null ? void 0 : g.messageAssociation) != null
                          ? c
                          : f,
                      threadId:
                        (d = g == null ? void 0 : g.threadId) != null ? d : [],
                    }),
                  });
          return (
            Object.assign(
              m,
              o("WAWebE2EProtoParser").parseMsgProto({
                messageProtobuf: h,
                message: m,
                msgContext: l,
                isUntrustedHistoryBundle: a,
              }),
            ),
            (m.id = o("WAWebProtobufMsgKeyUtils").protobufToMsgKey(
              _,
              m.author,
            )),
            { msgData: m, contextInfo: null }
          );
        } catch (t) {
          var y = r("getErrorSafe")(t);
          throw (
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[parseHistorySyncEditedMessageProto] err=",
                    " msg=",
                    " stack=",
                    "",
                  ])),
                y.name,
                y.message,
                y.stack,
              )
              .tags("messaging")
              .sendLogs("parseHistorySyncEditedMessageProto: EditParseError"),
            y
          );
        }
    }
    l.default = s;
  },
  98,
);
