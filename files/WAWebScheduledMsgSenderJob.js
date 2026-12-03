__d(
  "WAWebScheduledMsgSenderJob",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebBackendJobsCommon",
    "WAWebE2EProtoUtils",
    "WAWebMessagingGatingUtils",
    "WAWebProtobufsE2E.pb",
    "WAWebReportingTokenUtils",
    "WAWebScheduledMsgCrypto",
    "WAWebScheduledMsgStore",
    "WAWebSendMsgTypes",
    "WAWebWidToJid",
    "encodeProtobuf",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    async function c(t) {
      var n,
        a,
        i = t.chatId,
        l = t.isLocalOnly,
        c = t.msgId,
        d = t.msgProtobuf,
        m = t.scheduledTimestampS;
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "[scheduled_msg] Preparing scheduled message ",
            " for chat ",
            "",
          ])),
        c,
        i,
      );
      var p = o("WAWebScheduledMsgCrypto").generateRevealKey(),
        _ = o("WAWebScheduledMsgCrypto").generateRevealKeyId(),
        f = (n = d.messageContextInfo) == null ? void 0 : n.messageSecret,
        g =
          f != null
            ? new Uint8Array(f)
            : self.crypto.getRandomValues(new Uint8Array(32)),
        h = babelHelpers.extends({}, d, {
          messageContextInfo: babelHelpers.extends({}, d.messageContextInfo, {
            messageSecret: g,
          }),
        }),
        y = o("encodeProtobuf")
          .encodeProtobuf(o("WAWebProtobufsE2E.pb").MessageSpec, h)
          .readByteArrayView(),
        C = await o("WAWebScheduledMsgCrypto").encryptWithRevealKey(y, p),
        b = C.encIv,
        v = C.encPayload,
        S = o("WAWebMessagingGatingUtils").getSenderReportingTokenVersion(),
        R =
          S > 0
            ? o(
                "WAWebReportingTokenUtils",
              ).calculateSenderReportingTokenContent(y, S)
            : null,
        L = {
          conditionalRevealMessage: {
            conditionalRevealMessageType: o("WAWebProtobufsE2E.pb")
              .Message$ConditionalRevealMessage$ConditionalRevealMessageType
              .SCHEDULED_MESSAGE,
            encIv: b,
            encPayload: v,
            revealKeyId: _,
          },
          messageContextInfo: { messageSecret: new Uint8Array(g) },
        },
        E = await o("WAWebScheduledMsgStore").storeScheduledMessage({
          chatId: i,
          isLocalOnly: l,
          msgId: c,
          revealKey: p,
          revealKeyId: _,
          scheduledTimestampS: m,
          encPayload: new Uint8Array(v),
          encIv: new Uint8Array(b),
          isAssociationChild:
            ((a = d.messageContextInfo) == null
              ? void 0
              : a.messageAssociation) != null,
        });
      if (!E)
        throw (
          o("WALogger").ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[scheduled_msg] per-chat limit reached for ",
                "",
              ])),
            i,
          ),
          r("err")("[scheduled_msg] Per-chat scheduled message limit reached")
        );
      return (
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[scheduled_msg] Scheduled message prepared: ",
              ", revealKeyId: ",
              "",
            ])),
          c,
          _,
        ),
        {
          innerMessageSecret: g,
          reportingTokenContentInfo: R,
          revealKey: p,
          revealKeyId: _,
          scheduledTimestampS: m,
          wrappedProtobuf: L,
        }
      );
    }
    async function d(e) {
      var t,
        n = e.msgProtobuf,
        r = e.msgRecord,
        a = e.remoteWid,
        i = e.scheduledMsgMetadata;
      if (
        r.type !== o("WAWebSendMsgTypes").SendMessageRecordType.Message ||
        r.data.isScheduledMsg !== !0 ||
        i != null
      )
        return { msgProtobuf: n, scheduledMsgMetadata: i };
      var l = r.data.scheduledTimestampS;
      if (l == null) return { msgProtobuf: n, scheduledMsgMetadata: i };
      var s = o("WAWebWidToJid").widToChatJid(a),
        u = o("WATimeUtils").castToUnixTime(l),
        d = o("WAWebE2EProtoUtils").typeAttributeFromProtobuf(n),
        m = o("WAWebBackendJobsCommon").mediaTypeFromProtobuf(n),
        p =
          (t = n.messageContextInfo) == null ||
          (t = t.messageAssociation) == null
            ? void 0
            : t.associationType,
        _ = await c({
          chatId: s,
          msgId: r.data.id.toString(),
          msgProtobuf: n,
          scheduledTimestampS: u,
        });
      return (
        (r.data.messageSecret = _.innerMessageSecret),
        _.reportingTokenContentInfo != null &&
          (r.data.reportingTokenContentInfo = _.reportingTokenContentInfo),
        {
          msgProtobuf: _.wrappedProtobuf,
          scheduledMsgMetadata: {
            kind: "schedule",
            scheduledTimestampS: _.scheduledTimestampS,
            revealKeyId: _.revealKeyId,
            revealKey: _.revealKey,
            originalStanzaType: d,
            originalMediaType: m,
            originalMessageAssociationType: p,
          },
        }
      );
    }
    ((l.prepareScheduledMessage = c), (l.maybeWrapScheduledMessageForSend = d));
  },
  98,
);
