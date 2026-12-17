__d(
  "WAWebMsgProcessingApiUtils",
  [
    "WAJids",
    "WALogger",
    "WAWebAck",
    "WAWebBackendJobs.flow",
    "WAWebBatchedStatusIdUtils",
    "WAWebBotGroupGatingUtils",
    "WAWebCTWAGatingUtils",
    "WAWebCoexV2SyncdBotPeerMessage",
    "WAWebDBGroupsGroupMetadata",
    "WAWebDBMessageSerialization",
    "WAWebDeviceSentMessageProtoUtils",
    "WAWebDisappearingModeGroupsProtoUtils",
    "WAWebE2EProtoParser",
    "WAWebE2EProtoUtils",
    "WAWebEphemeralDecodeBroadcastSetting",
    "WAWebGroupRootKeyProtocolMsgDetection",
    "WAWebHandleMsgCommon",
    "WAWebHandleMsgError",
    "WAWebHandleMsgMetaUtils",
    "WAWebHandleMsgTypes",
    "WAWebLidMigrationUtils",
    "WAWebMessagingGatingUtils",
    "WAWebMsgAGMProcessing",
    "WAWebMsgKey",
    "WAWebMsgKeyUtils",
    "WAWebMsgType",
    "WAWebMsmsgMsgSecretCache",
    "WAWebSchemaMessage",
    "WAWebSimpleSignalDowngradeStore",
    "WAWebUserUtils",
    "WAWebViewMode.flow",
    "WAWebWamEnumDeviceType",
    "WAWebWamEnumDsmError",
    "WAWebWamMsgUtils",
    "WAWebWid",
    "WAWebWidFactory",
    "err",
    "getErrorSafe",
    "justknobx",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["msgProtobuf"],
      s = ["msgProtobuf"],
      u = ["msgProtobuf"],
      c = [
        "decrypted",
        "isGroupRootKeySenderKeyPart",
        "reparsing",
        "signalSaveFollows",
      ],
      d = ["senderTcToken"],
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b;
    async function v(e) {
      var t = e.chatWid,
        n = e.msg,
        a = e.msgBotInfo;
      if (
        !(
          a == null ||
          t == null ||
          !r("WAWebWid").isGroup(t) ||
          !(n.ephemeralDuration == null || n.ephemeralDuration === 0)
        )
      )
        try {
          var i = await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(t);
          i != null &&
            i.ephemeralDuration > 0 &&
            ((n.ephemeralDuration = i.ephemeralDuration),
            o("WALogger")
              .LOG(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "[bot group] Applied group ephemeral duration ",
                    " to bot message",
                  ])),
                String(i.ephemeralDuration),
              )
              .sendLogs("bot-group-ephemeral-fallback"));
        } catch (e) {
          o("WALogger")
            .ERROR(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[bot group] ephemeral fallback failed: ",
                  "",
                ])),
              e,
            )
            .sendLogs("bot-group-ephemeral-fallback-error");
        }
    }
    function S(e) {
      var t,
        n,
        r,
        a,
        i,
        l,
        s,
        u = "";
      (((t = e.protocolMessage) == null ? void 0 : t.historySyncNotification) !=
      null
        ? (u = "historySyncNotification")
        : ((n = e.protocolMessage) == null
              ? void 0
              : n.initialSecurityNotificationSettingSync) != null
          ? (u = "initialSecurityNotificationSettingSync")
          : ((r = e.protocolMessage) == null
                ? void 0
                : r.appStateSyncKeyRequest) != null
            ? (u = "appStateSyncKeyRequest")
            : ((a = e.protocolMessage) == null
                  ? void 0
                  : a.appStateSyncKeyShare) != null
              ? (u = "appStateSyncKeyShare")
              : ((i = e.protocolMessage) == null
                    ? void 0
                    : i.peerDataOperationRequestResponseMessage) != null
                ? (u = "peerDataOperationRequestResponseMessage")
                : ((l = e.protocolMessage) == null
                      ? void 0
                      : l.peerDataOperationRequestMessage) != null
                  ? (u = "peerDataOperationRequestMessage")
                  : ((s = e.protocolMessage) == null
                      ? void 0
                      : s.cloudApiThreadControlNotification) != null &&
                    (u = "cloudApiThreadControlNotification"),
        o("WALogger")
          .ERROR(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "protocol message: wid error in type ",
                "",
              ])),
            u,
          )
          .sendLogs("wid error"));
    }
    function R(e) {
      var t,
        n,
        a,
        i,
        l,
        s,
        u,
        c = e.bizInfo,
        d = e.info,
        m = e.msgBotInfo,
        p = e.msgProtobuf,
        _ = e.paymentInfo,
        f,
        g = H(d);
      if (!o("WAWebUserUtils").isMeAccount(g)) return L(d, p);
      if (
        ((t = p.protocolMessage) == null
          ? void 0
          : t.historySyncNotification) != null
      ) {
        var h = o("WAWebE2EProtoParser").parseMsgProto({
          messageProtobuf: p,
          message: O(d),
          msgContext: "relay",
          paymentInfo: _,
          bizInfo: c,
        });
        (B(h, m), (f = { history: r("nullthrows")(h.historySyncMetaData) }));
      } else if (
        ((n = p.protocolMessage) == null
          ? void 0
          : n.initialSecurityNotificationSettingSync) != null
      ) {
        var y;
        f = {
          securityNotificationEnabled: {
            isEnabled:
              (y =
                p.protocolMessage.initialSecurityNotificationSettingSync
                  .securityNotificationEnabled) != null
                ? y
                : !0,
          },
        };
      } else if (
        ((a = p.protocolMessage) == null ? void 0 : a.appStateSyncKeyShare) !=
        null
      )
        f = { appStateSyncKeyShare: p.protocolMessage.appStateSyncKeyShare };
      else if (
        ((i = p.protocolMessage) == null ? void 0 : i.appStateSyncKeyRequest) !=
        null
      )
        f = {
          appStateSyncKeyRequest: p.protocolMessage.appStateSyncKeyRequest,
        };
      else if (
        ((l = p.protocolMessage) == null
          ? void 0
          : l.peerDataOperationRequestResponseMessage) != null
      ) {
        var C;
        f = {
          peerDataOperationRequestResponseMessage:
            (C = p.protocolMessage) == null
              ? void 0
              : C.peerDataOperationRequestResponseMessage,
        };
      } else if (
        ((s = p.protocolMessage) == null
          ? void 0
          : s.peerDataOperationRequestMessage) != null
      ) {
        var b;
        f = {
          peerDataOperationRequestMessage:
            (b = p.protocolMessage) == null
              ? void 0
              : b.peerDataOperationRequestMessage,
        };
      } else if (
        ((u = p.protocolMessage) == null
          ? void 0
          : u.cloudApiThreadControlNotification) != null
      ) {
        var v;
        f = {
          cloudApiThreadControlNotification:
            (v = p.protocolMessage) == null
              ? void 0
              : v.cloudApiThreadControlNotification,
        };
      }
      return f;
    }
    function L(e, t) {
      var n = o("WAWebCoexV2SyncdBotPeerMessage").getCoexV2BotKeyRequest(e, t);
      if (n == null) {
        S(t);
        return;
      }
      return { appStateSyncKeyRequest: n };
    }
    async function E(e) {
      return o("WAWebCoexV2SyncdBotPeerMessage").isCoexV2BotPeerMessage(e.info)
        ? o("WAWebCoexV2SyncdBotPeerMessage").parseCoexV2BotPeerMessage(
            e.info,
            e.msgProtobuf,
          )
        : k(e);
    }
    async function k(e) {
      var t,
        n,
        a,
        i,
        l,
        s,
        u,
        c,
        d = e.info,
        m = e.msgProtobuf;
      if (
        ((t = m.protocolMessage) == null
          ? void 0
          : t.historySyncNotification) != null ||
        ((n = m.protocolMessage) == null
          ? void 0
          : n.initialSecurityNotificationSettingSync) != null ||
        ((a = m.protocolMessage) == null ? void 0 : a.appStateSyncKeyShare) !=
          null ||
        ((i = m.protocolMessage) == null ? void 0 : i.appStateSyncKeyRequest) !=
          null ||
        ((l = m.protocolMessage) == null
          ? void 0
          : l.peerDataOperationRequestResponseMessage) != null ||
        ((s = m.protocolMessage) == null
          ? void 0
          : s.peerDataOperationRequestMessage) != null ||
        ((u = m.protocolMessage) == null
          ? void 0
          : u.cloudApiThreadControlNotification) != null
      )
        return R({
          info: d,
          msgProtobuf: m,
          paymentInfo: e.paymentInfo,
          bizInfo: e.bizInfo,
          hsmInfo: e.hsmInfo,
        });
      if (
        ((c = m.protocolMessage) == null
          ? void 0
          : c.lidMigrationMappingSyncMessage) != null
      )
        return {
          lidMigrationSyncMessage:
            m.protocolMessage.lidMigrationMappingSyncMessage,
        };
      switch (d.type) {
        case o("WAWebHandleMsgTypes").MESSAGE_TYPE.CHAT:
          return o("WAWebUserUtils").isMeAccount(d.author) ? T(e) : x(e);
        case o("WAWebHandleMsgTypes").MESSAGE_TYPE.GROUP:
          return d.isDirect &&
            o("WAWebUserUtils").isMeAccount(d.author) &&
            !G(e) &&
            !(o("WAWebHandleMsgMetaUtils").shouldValidateGroupRootKeyAppdata(
              e.meta,
            )
              ? (
                  await o(
                    "WAWebGroupRootKeyProtocolMsgDetection",
                  ).groupRootKeyAppdataValidation.load()
                ).isGroupRootKeyAppdataProtocolMessage(e.msgProtobuf)
              : o(
                  "WAWebGroupRootKeyProtocolMsgDetection",
                ).isGroupRootKeyProtocolMsg(e.msgProtobuf))
            ? T(e)
            : x(e);
        case o("WAWebHandleMsgTypes").MESSAGE_TYPE.PEER_BROADCAST: {
          if (
            e.ciphertextType === o("WAWebBackendJobs.flow").CiphertextType.Skmsg
          ) {
            if (!d.bclHashValidated)
              throw r("err")(
                "parseMessage: participants for peer broadcast message is not validated",
              );
            return x(e);
          }
          return e.isMessageRetry === !0 &&
            e.msgProtobuf.deviceSentMessage == null
            ? x(e)
            : D(e);
        }
        case o("WAWebHandleMsgTypes").MESSAGE_TYPE.OTHER_BROADCAST:
          return x(e);
        case o("WAWebHandleMsgTypes").MESSAGE_TYPE.DIRECT_PEER_STATUS:
          return d.isDirect === !0 ? I(e) : D(e);
        case o("WAWebHandleMsgTypes").MESSAGE_TYPE.OTHER_STATUS:
          return x(e);
        default:
          throw r("err")("Unrecognized MESSAGE_TYPE");
      }
    }
    async function I(e) {
      try {
        return await T(e);
      } catch (n) {
        if (n instanceof o("WAWebHandleMsgError").DeviceSentMessageError) {
          var t = Object.keys(e.msgProtobuf).filter(function (e) {
            return e !== "$$unknownFieldCount" && e !== "messageContextInfo";
          });
          if (t.length === 1 && t[0] === "senderKeyDistributionMessage")
            return x(e);
        }
        throw n;
      }
    }
    async function T(t) {
      var n = t.msgProtobuf,
        r = babelHelpers.objectWithoutPropertiesLoose(t, e),
        a = n.deviceSentMessage;
      if (a == null)
        throw new (o("WAWebHandleMsgError").DeviceSentMessageError)(
          V(r.info.author),
          o("WAWebWamEnumDsmError").DSM_ERROR.MISSING_DSM,
        );
      if (a.destinationJid == null)
        throw new (o("WAWebHandleMsgError").DeviceSentMessageError)(
          V(r.info.author),
          o("WAWebWamEnumDsmError").DSM_ERROR.INVALID_DSM,
        );
      var i = a.destinationJid,
        l = await $(
          o("WAWebDeviceSentMessageProtoUtils").unwrapDeviceSentMessage(n),
          r,
        );
      return babelHelpers.extends(
        { deviceSent: { destination: o("WAWebWidFactory").createWid(i) } },
        l,
      );
    }
    async function D(e) {
      var t = e.msgProtobuf,
        n = babelHelpers.objectWithoutPropertiesLoose(e, s),
        r = n.info,
        a = t.deviceSentMessage;
      if (a == null)
        throw new (o("WAWebHandleMsgError").DeviceSentMessageError)(
          V(r.author),
          o("WAWebWamEnumDsmError").DSM_ERROR.MISSING_DSM,
        );
      if (a.phash == null)
        throw new (o("WAWebHandleMsgError").DeviceSentMessageError)(
          V(r.author),
          o("WAWebWamEnumDsmError").DSM_ERROR.INVALID_DSM,
        );
      var i = a.phash,
        l = await $(
          o("WAWebDeviceSentMessageProtoUtils").unwrapDeviceSentMessage(t),
          n,
        );
      return babelHelpers.extends({ deviceSent: { phash: i, info: r } }, l);
    }
    async function x(e) {
      var t = e.msgProtobuf,
        n = babelHelpers.objectWithoutPropertiesLoose(e, u);
      if (t.deviceSentMessage != null)
        throw new (o("WAWebHandleMsgError").DeviceSentMessageError)(
          V(n.info.author),
          o("WAWebWamEnumDsmError").DSM_ERROR.INVALID_SENDER,
        );
      var r = await $(t, n);
      return babelHelpers.extends({ deviceSent: null }, r);
    }
    async function $(e, t) {
      var n,
        a,
        i,
        l,
        s,
        u,
        m,
        p,
        _,
        h,
        y = t.bizInfo,
        C = t.hidePlaceholder,
        b = t.hsmInfo,
        S = t.info,
        R = t.isMessageRetry,
        L = t.isOffline,
        E = t.msgBotInfo,
        k = t.paymentInfo,
        I = t.processDecryptedProtoParams,
        T = t.protobufBytes,
        D = t.reportingTokenInfo;
      if (e == null)
        return {
          senderKey: null,
          rootSecretDistribute: null,
          groupRootKeyMsg: null,
          storeMsg: null,
          renderableMsgs: [],
        };
      if (o("WAWebDeviceSentMessageProtoUtils").containsDeviceSentMessage(e))
        throw new (o("WAWebHandleMsgError").DeviceSentMessageError)(
          V(S.author),
          o("WAWebWamEnumDsmError").DSM_ERROR.INVALID_DSM,
        );
      var x = babelHelpers.extends(
          {},
          o("WAWebE2EProtoParser").parseMsgProto({
            messageProtobuf: e,
            message: O(S),
            msgContext: "relay",
            paymentInfo: k,
            bizInfo: y,
            editAttr: S.edit,
            rcat: I == null ? void 0 : I.rcat,
            bizSource:
              I == null || (n = I.msgMeta) == null ? void 0 : n.bizSource,
            msgMeta: I == null ? void 0 : I.msgMeta,
            msgBotInfo: E,
          }),
        ),
        $ = I == null || (a = I.msgMeta) == null ? void 0 : a.isReadByPeer;
      $ === !0 && ((x.read = !0), (x.ack = o("WAWebAck").ACK.READ));
      var M = x,
        w = M.disappearingModeTrigger,
        A = (i = x.id.remote) != null ? i : x.from;
      if (A != null && r("WAWebWid").isGroup(A) && w != null) {
        var F = await o(
          "WAWebDisappearingModeGroupsProtoUtils",
        ).updateDisappearingModeForGroups(w, A);
        F != null && (x = babelHelpers.extends({}, x, F));
      }
      if (
        (B(
          x,
          E,
          I == null || (l = I.msgMeta) == null ? void 0 : l.targetSenderJid,
          I == null || (s = I.msgMeta) == null ? void 0 : s.targetId,
        ),
        (I == null || (u = I.msgMeta) == null ? void 0 : u.targetId) != null &&
          A != null &&
          r("WAWebWid").isGroup(A))
      )
        try {
          var U, H;
          await W(
            x,
            A,
            I == null || (U = I.msgMeta) == null ? void 0 : U.targetSenderJid,
            I == null || (H = I.msgMeta) == null ? void 0 : H.targetId,
          );
        } catch (e) {
          o("WALogger")
            .ERROR(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "[bot group] processBotGroupGossip failed with error: ",
                  "",
                ])),
              e,
            )
            .sendLogs("failed-to-process-bot-group-gossip");
        }
      if ((await v({ chatWid: A, msg: x, msgBotInfo: E }), b != null)) {
        var G = b.category,
          z = b.tag;
        ((x.hsmTag = z), (x.hsmCategory = G));
      }
      if (
        (I == null || (m = I.msgMeta) == null ? void 0 : m.bizSource) != null
      ) {
        var j;
        x.bizSource =
          I == null || (j = I.msgMeta) == null ? void 0 : j.bizSource;
      }
      (I == null || (p = I.msgMeta) == null ? void 0 : p.isSmbAutomated) ===
        !0 && (x.isSmbAutomated = !0);
      var K =
        (_ = S.metaFrom) != null
          ? _
          : I == null || (h = I.msgMeta) == null
            ? void 0
            : h.from;
      K != null && (x.metaFrom = K);
      var Q =
          e.senderKeyDistributionMessage != null
            ? P(S, e.senderKeyDistributionMessage)
            : null,
        X =
          e.rootSecretDistributeMessage != null
            ? N(e.rootSecretDistributeMessage, e, x.id.id)
            : null,
        Y =
          S.chat.isGroup() &&
          (o("WAWebHandleMsgMetaUtils").shouldValidateGroupRootKeyAppdata(
            I == null ? void 0 : I.msgMeta,
          )
            ? (
                await o(
                  "WAWebGroupRootKeyProtocolMsgDetection",
                ).groupRootKeyAppdataValidation.load()
              ).isGroupRootKeyAppdataProtocolMessage(e)
            : o(
                "WAWebGroupRootKeyProtocolMsgDetection",
              ).isGroupRootKeyProtocolMsg(e))
            ? e
            : null,
        J =
          x.type === o("WAWebMsgType").MSG_TYPE.UNKNOWN &&
          Q == null &&
          X == null &&
          Y == null,
        Z = x.type === o("WAWebMsgType").MSG_TYPE.UNKNOWN && Q != null,
        ee = x.type === o("WAWebMsgType").MSG_TYPE.UNKNOWN && X != null,
        te = x.type === o("WAWebMsgType").MSG_TYPE.UNKNOWN && Y != null,
        ne = null;
      if (J && I != null) {
        var re = I.decrypted,
          oe = I.isGroupRootKeySenderKeyPart,
          ae = I.reparsing,
          ie = I.signalSaveFollows,
          le = babelHelpers.objectWithoutPropertiesLoose(I, c);
        if (le.msgMeta != null) {
          var se = le.msgMeta,
            ue = se.senderTcToken,
            ce = babelHelpers.objectWithoutPropertiesLoose(se, d);
          le.msgMeta = ce;
        }
        ((x.futureproofParams = le), (x.futureproofBuffer = re));
      }
      if (
        (S.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.OTHER_STATUS &&
          ((x.campaignId = S.campaignId),
          (x.campaignDuration = S.campaignDuration)),
        S.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.PEER_BROADCAST &&
          ((x.broadcastId = S.chat),
          (x.bclParticipants = S.bclParticipants),
          (ne = x)),
        S.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.OTHER_BROADCAST)
      ) {
        var de;
        x.broadcastId = S.chat;
        var me = o("WAWebWidFactory").asUserWidOrThrow(
            (de = S.preMatChat) != null ? de : S.author,
          ),
          pe = S.ephSetting,
          _e = x.ephemeralSharedSecret;
        if (pe != null && _e != null) {
          var fe = await o(
              "WAWebEphemeralDecodeBroadcastSetting",
            ).decodeBroadcastEphemeralSetting({
              broadcastJid: S.chat,
              recipient: o("WAWebUserUtils").getMeLidUserOrThrow(),
              sender: me,
              ephSetting: pe,
              sharedSecret: _e,
            }),
            ge = fe.ephemeralDuration,
            he = fe.ephemeralSettingTimestamp;
          ((x.ephemeralDuration = ge),
            (x.ephemeralSettingTimestamp = he),
            o("WALogger")
              .LOG(
                g ||
                  (g = babelHelpers.taggedTemplateLiteralLoose([
                    "[broadcast:retry] decoded eph_setting sender=",
                    " dur=",
                    " ts=",
                    "",
                  ])),
                me.toString(),
                ge,
                he,
              )
              .tags("messaging"));
        }
      }
      var ye = [],
        Ce = x.type === o("WAWebMsgType").MSG_TYPE.UNKNOWN,
        be = Z || ee || te || (Ce && C === !0 && x.futureproofType == null);
      return (
        be ||
          (S.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.PEER_BROADCAST
            ? (ye = await q(x, S.bclParticipants))
            : ((x.subtype === "payment_transaction_request_cancelled" ||
                x.subtype === "payment_action_request_declined") &&
                x.paymentRequestMessageKey == null) ||
              ((x.reportingTokenInfo = D),
              (x.plainProtobufBytes = T),
              (x.preMatChat = S.preMatChat),
              (x.isRetry = R),
              (x.isOffline = L),
              (S.author !== x.from || S.author !== x.author) &&
                (x.senderWithDevice = S.author),
              o("WAWebCTWAGatingUtils").shouldGenerateAGMMsgs(
                x.ctwaContext,
                x.id.fromMe,
                S.chat,
              )
                ? (ye = await o(
                    "WAWebMsgAGMProcessing",
                  ).generateAutomatedGreetingMsgs(x, S))
                : (ye = [x]))),
        {
          senderKey: Q,
          rootSecretDistribute: X,
          groupRootKeyMsg: Y,
          storeMsg: ne,
          renderableMsgs: ye,
        }
      );
    }
    function P(e, t) {
      if (!e.chat.isGroup() && !e.chat.isBroadcast())
        throw r("err")("should not have senderkey");
      var n = t.axolotlSenderKeyDistributionMessage,
        a = t.groupId;
      if (a == null || e.chat.toString({ legacy: !0 }) !== a)
        throw (
          o("WALogger").ERROR(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                "parseSenderKeyDistribution: expected: ",
                ", got: ",
                "",
              ])),
            e.chat.toString(),
            a != null ? a : "null",
          ),
          r("err")(
            "parseSenderKeyDistribution: stanza group id mismatched with protobuf",
          )
        );
      if (!n)
        throw r("err")(
          "senderKeyDistributionMessage: from " +
            e.author.toString() +
            " has no content",
        );
      return { groupId: a, key: n };
    }
    function N(e, t, n) {
      var a,
        i = e.chatJid;
      if (i == null || i === "")
        throw r("err")("parseRootSecretDistribute: missing chatJid");
      var l = (a = t.messageContextInfo) == null ? void 0 : a.messageSecret;
      if (l == null)
        throw r("err")(
          "parseRootSecretDistribute: missing messageContextInfo.messageSecret",
        );
      return {
        chatJid: o("WAWebWidFactory").createWid(i),
        stanzaId: n,
        rootSecret: new Uint8Array(l),
      };
    }
    function M(e) {
      return !(
        (e.edit === o("WAWebAck").EDIT_ATTR.SENDER_REVOKE &&
          e.type !== o("WAWebHandleMsgTypes").MESSAGE_TYPE.PEER_BROADCAST) ||
        e.edit === o("WAWebAck").EDIT_ATTR.ADMIN_REVOKE
      );
    }
    function w(e) {
      var t = e.msgInfo,
        n = e.msgMeta,
        r = e.placeholderAddReason,
        a = e.placeholderType;
      if (!M(t)) return null;
      var i =
          a === o("WAWebHandleMsgTypes").PlaceholderType.E2E
            ? void 0
            : a ===
                o("WAWebHandleMsgTypes").PlaceholderType.BOT_UNAVAILABLE_FANOUT
              ? "bot_unavailable_fanout"
              : a ===
                  o("WAWebHandleMsgTypes").PlaceholderType
                    .HOSTED_UNAVAILABLE_FANOUT
                ? "hosted_unavailable_fanout"
                : a ===
                    o("WAWebHandleMsgTypes").PlaceholderType
                      .VIEW_ONCE_UNAVAILABLE_FANOUT
                  ? "view_once_unavailable_fanout"
                  : a ===
                      o("WAWebHandleMsgTypes").PlaceholderType
                        .ACP_UNAVAILABLE_FANOUT
                    ? "acp_unavailable_fanout"
                    : a ===
                        o("WAWebHandleMsgTypes").PlaceholderType
                          .REPORTING_TOKEN_DROP
                      ? "reporting_token_drop"
                      : a === o("WAWebHandleMsgTypes").PlaceholderType.FANOUT
                        ? "fanout"
                        : (function () {
                            throw Error(
                              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                a,
                            );
                          })(),
        l = n.isReadByPeer === !0,
        s = n.isGroupStatus === !0 ? !0 : void 0,
        u = babelHelpers.extends({}, O(t), {
          type: o("WAWebMsgType").MSG_TYPE.CIPHERTEXT,
          kind: o("WAWebMsgType").MsgKind.Ciphertext,
          subtype: i,
          e2eSenderType: o("WAWebWamMsgUtils").getWamE2eSenderType(t.author),
          placeholderAddReason: r,
          bclParticipants:
            t.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.PEER_BROADCAST
              ? t.bclParticipants
              : void 0,
          read: l ? !0 : void 0,
          isGroupStatus: s,
        });
      l && (u.ack = o("WAWebAck").ACK.READ);
      var c = o("WAWebHandleMsgMetaUtils").getMsgTypeFromMsgMeta(n);
      return c != null
        ? babelHelpers.extends({}, u, {
            parentMsgKey: o("WAWebE2EProtoUtils").createMsgKeyFromThreadInfo({
              info: t,
              msgMeta: n,
              realType: c,
            }),
            kind: o("WAWebMsgType").MsgKind.PlaceholderAddon,
            realType: c,
          })
        : babelHelpers.extends({}, u, {
            kind: o("WAWebMsgType").MsgKind.PlaceholderMessage,
          });
    }
    function A(e, t) {
      var n = babelHelpers.extends({}, O(e), {
        type: o("WAWebMsgType").MSG_TYPE.DEBUG_PLACEHOLDER,
        kind: o("WAWebMsgType").MsgKind.DebugPlaceholder,
        body: t.toString(),
      });
      return n;
    }
    function F(e, t) {
      if (t.botParticipant != null) return t.botParticipant;
      if (
        (!e.fromMe && r("WAWebWid").isGroup(e.remote)) ||
        r("WAWebWid").isStatus(e.remote)
      )
        return e.participant;
      if (
        !o("WAWebUserUtils").isMeDevice(t.author) &&
        o("WAWebUserUtils").isMeAccount(t.author)
      )
        return t.author;
    }
    function O(e) {
      var t,
        n,
        a,
        i = U(e),
        l = o("WAWebUserUtils").getMeLidUserOrThrow(),
        s = o("WAWebUserUtils").getMePnLessOrFallback_DO_NOT_USE(),
        u;
      i.fromMe &&
      r("WAWebWid").isGroup(i.remote) &&
      e.author.isLid() &&
      l != null
        ? (u = l)
        : (u = s);
      var c = i.fromMe ? u : i.remote,
        d = babelHelpers.extends(
          {
            id: i,
            from: c,
            to: i.fromMe ? i.remote : s,
            type: o("WAWebMsgType").MSG_TYPE.UNKNOWN,
            viewMode: o("WAWebViewMode.flow").ViewModeType.VISIBLE,
            t: e.ts || 0,
            ack: o("WAWebMsgKeyUtils").isNoteToSelf(i)
              ? o("WAWebAck").ACK.READ
              : o("WAWebAck").ACK.SENT,
            author: F(i, e),
            notifyName: e.pushname || "",
            invis: !1,
            count: e.count,
            clientReceivedTsMillis: e.clientReceivedTsMillis,
          },
          e.serverStoreTimeMicros != null
            ? { serverStoreTimeMicros: e.serverStoreTimeMicros }
            : null,
        );
      return (
        e.hostedBizEncStateMismatch === !0 &&
          (t = d.id) != null &&
          (t = t.remote) != null &&
          t.isUser() &&
          (d.hostedBizEncStateMismatch = !0),
        e.senderOrRecipientAccountTypeHosted === !0 &&
          (n = d.id) != null &&
          (n = n.remote) != null &&
          n.isUser() &&
          (d.senderOrRecipientAccountTypeHosted = !0),
        e.placeholderCreatedWhenAccountIsHosted != null &&
          (a = d.id) != null &&
          (a = a.remote) != null &&
          a.isUser() &&
          (d.placeholderCreatedWhenAccountIsHosted =
            e.placeholderCreatedWhenAccountIsHosted),
        d
      );
    }
    function B(e, t, n, r) {
      if (t != null) {
        var o = e;
        Object.assign(o, {
          botEditTargetId: t.botEditTargetId,
          botEditType: t.botEditType,
          bizBotType: t.bizBotType,
          botTargetSenderJid: n,
          botMsgBodyType: t.botMsgBodyType,
          botResponseTargetId: r,
        });
      }
    }
    async function W(e, t, n, a) {
      var i, l;
      if (!(n == null || a == null)) {
        var s = n ? o("WAWebUserUtils").isMeAccount(n) : !0,
          u = { fromMe: s, remote: t, id: a },
          c = o(
            "WAWebMsmsgMsgSecretCache",
          ).msmsgBotGroupGossipDataCache.getMsmsgBotGroupGossipDataFromCache({
            fromMe: s,
            id: a,
            participant: n,
            remote: t,
          });
        u.participant =
          (i = o("WAWebLidMigrationUtils").toPn(n)) != null ? i : n;
        var d = new (r("WAWebMsgKey"))(u).toString();
        if (c == null) {
          var m = await o("WAWebSchemaMessage").getMessageTable().get(d);
          if (m != null) {
            var p = o("WAWebDBMessageSerialization").messageFromDbRow(m);
            c = o("WAWebMsmsgMsgSecretCache").createBotGroupGossipData(
              p == null ? void 0 : p.botGroupParticipants,
              p == null ? void 0 : p.botGroupParticipant,
            );
          }
        } else
          c.isLegacySingular &&
            o(
              "WAWebMsmsgMsgSecretCache",
            ).msmsgBotGroupGossipDataCache.deleteMsmsgBotGroupGossipDataFromCache(
              d,
            );
        var _ = e.id.participant,
          f = _ == null ? void 0 : _.user,
          g =
            ((l = c) == null ? void 0 : l.isLegacySingular) === !1 &&
            _ != null &&
            _.isFbidBot() &&
            f != null &&
            c.participants.some(function (e) {
              return e.user === f;
            }),
          h =
            g &&
            t.isGroup() &&
            o("WAWebBotGroupGatingUtils").isGroupBotParticipantEnabled(_),
          y = o("WAWebMsmsgMsgSecretCache").getBotGroupParticipantForResponse(
            c,
            _,
            h,
          );
        if (
          t.isGroup() &&
          o("WAWebBotGroupGatingUtils").isGroupBotParticipantEnabled(y)
        ) {
          var C,
            b = e;
          Object.assign(b, {
            botGroupParticipant: y,
            botGroupParticipants:
              ((C = c) == null ? void 0 : C.isLegacySingular) === !1
                ? [].concat(c.participants)
                : null,
          });
        }
      }
    }
    async function q(e, t) {
      var n = await Promise.all(
        t.map(async function (t) {
          var n = t.ephSetting,
            a = t.preMatWid,
            i = t.wid,
            l = a != null ? a : r("nullthrows")(i),
            s;
          try {
            s = new (r("WAWebMsgKey"))({ remote: i, fromMe: !0, id: e.id.id });
          } catch (e) {
            return (
              o("WALogger").WARN(
                y ||
                  (y = babelHelpers.taggedTemplateLiteralLoose([
                    "drop: cannot create MsgKey: ",
                    "",
                  ])),
                r("getErrorSafe")(e).stack,
              ),
              null
            );
          }
          var u,
            c,
            d = e.ephemeralSharedSecret,
            m = e.broadcastId;
          if (m != null && n != null && d != null) {
            var p = await o(
              "WAWebEphemeralDecodeBroadcastSetting",
            ).decodeBroadcastEphemeralSetting({
              broadcastJid: m,
              recipient: l,
              sender: l.isLid()
                ? o("WAWebUserUtils").getMeLidUserOrThrow()
                : o("WAWebUserUtils").getMePnUserOrThrow_DO_NOT_USE(),
              ephSetting: n,
              sharedSecret: d,
            });
            ((u = p.ephemeralDuration), (c = p.ephemeralSettingTimestamp));
          }
          l.isLid() ||
            (o("WALogger").LOG(
              C ||
                (C = babelHelpers.taggedTemplateLiteralLoose([
                  "[generateBclMsgs] eph_setting=",
                  " recipient=",
                  "",
                ])),
              n,
              l.server,
            ),
            o("WALogger")
              .LOG(
                b ||
                  (b = babelHelpers.taggedTemplateLiteralLoose([
                    "[generateBclMsgs] non-LID recipient found",
                  ])),
              )
              .sendLogs("gen-bcl-msgs-non-lid-recipient"));
          var _ = babelHelpers.extends({}, e, {
            id: s,
            from: o("WAWebUserUtils").getMePnLessOrFallback_DO_NOT_USE(),
            to: l,
            broadcast: !0,
            ephemeralDuration: u,
            ephemeralSettingTimestamp: c,
            protocolMessageKey:
              e.protocolMessageKey == null
                ? void 0
                : new (r("WAWebMsgKey"))({
                    remote: l,
                    fromMe: !0,
                    id: e.protocolMessageKey.id,
                  }),
          });
          return _;
        }),
      );
      return n.filter(Boolean);
    }
    function U(e) {
      if (e.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.OTHER_BROADCAST)
        return new (r("WAWebMsgKey"))({
          remote: o("WAWebWidFactory").asUserWidOrThrow(e.author),
          fromMe: !1,
          id: e.externalId,
        });
      if (e.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.CHAT) {
        var t =
          e.metaFrom != null
            ? o("WAWebUserUtils").isMeAccount(e.metaFrom)
            : o("WAWebUserUtils").isMeAccount(e.author);
        return e.botParticipant != null
          ? new (r("WAWebMsgKey"))({
              remote: e.chat,
              fromMe: t,
              id: e.externalId,
              participant: o("WAWebWidFactory").asUserWidOrThrow(
                r("nullthrows")(e.botParticipant),
              ),
            })
          : new (r("WAWebMsgKey"))({
              remote: e.chat,
              fromMe: t,
              id: e.externalId,
            });
      }
      return new (r("WAWebMsgKey"))({
        remote: e.chat,
        fromMe: o("WAWebUserUtils").isMeAccount(e.author),
        participant: o("WAWebWidFactory").asUserWidOrThrow(e.author),
        id: e.chat.isStatus()
          ? o("WAWebBatchedStatusIdUtils").normalizeStatusStanzaId(e.externalId)
          : e.externalId,
      });
    }
    function V(e) {
      return e.device == null || e.device === o("WAJids").DEFAULT_DEVICE_ID
        ? o("WAWebWamEnumDeviceType").DEVICE_TYPE.PRIMARY
        : o("WAWebWamEnumDeviceType").DEVICE_TYPE.COMPANION;
    }
    function H(e) {
      return e.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.CHAT
        ? e.author
        : e.chat;
    }
    function G(e) {
      var t;
      return (
        ((t = e.meta) == null ? void 0 : t.appdata) ===
          o("WAWebHandleMsgCommon").APPDATA.default &&
        e.msgProtobuf.senderKeyDistributionMessage != null
      );
    }
    function z(e, t, n, a) {
      if (a.isBot() && r("justknobx")._("4101")) return !0;
      if (e === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg) {
        var i = t.msgMeta.capi === !0,
          l = t.msgInfo.chat.isGroup();
        if (l && i) return !0;
        if (i && o("WAWebMessagingGatingUtils").isSimpleSignalEnabled()) {
          if (n.isStateless === !0) return !0;
          o(
            "WAWebSimpleSignalDowngradeStore",
          ).markCoexUserDowngradedFromSimpleSignal(t.msgInfo.chat);
        }
      }
      return !1;
    }
    ((l.parseProtocolMessage = R),
      (l.parseMessage = E),
      (l.isRevokeInfo = M),
      (l.generatePlaceholder = w),
      (l.genDebugPlaceholderMsg = A),
      (l.generateBaseMsg = O),
      (l.generateBclMsgs = q),
      (l.messageInfoToKey = U),
      (l.getDeviceType = V),
      (l.getFrom = H),
      (l.shouldOmitSessionPersistence = z));
  },
  98,
);
