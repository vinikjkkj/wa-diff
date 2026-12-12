__d(
  "WAWebParseWebMessageInfoApi",
  [
    "WABase64",
    "WACryptoUtils",
    "WALogger",
    "WATimeUtils",
    "WAWebABPropsSaga",
    "WAWebAfterReadUtils",
    "WAWebBotTypes",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebDecodeJid",
    "WAWebE2EProtoParser",
    "WAWebEphemeralKeepInChat",
    "WAWebEphemeralityTypes",
    "WAWebGroupHistoryProtoUtils",
    "WAWebGroupHistoryStoredHint",
    "WAWebHistorySyncScheduledMsgInnerProtoBuilder",
    "WAWebLimitSharingGatingUtils",
    "WAWebLoggerUtils",
    "WAWebMessagingGatingUtils",
    "WAWebMsgHistorySyncExtensions",
    "WAWebMsgType",
    "WAWebODS",
    "WAWebParseLimitSharingHistorySyncProto",
    "WAWebParseWebMessageInfoUtils",
    "WAWebProtobufsE2E.pb",
    "WAWebProtobufsWeb.pb",
    "WAWebReportingTokenConstants",
    "WAWebScheduledMessagesGatingUtils",
    "WAWebScheduledMsgCrypto",
    "WAWebScheduledMsgOutgoingMsgKey",
    "WAWebScheduledMsgRevealKeyStore",
    "WAWebScheduledMsgStore",
    "WAWebUserUtils",
    "WAWebViewMode.flow",
    "WAWebWid",
    "WAWebWidToJid",
    "encodeProtobuf",
    "err",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = 32,
      m = 0.01;
    function p(t, n, a) {
      var i,
        l,
        u,
        c,
        d,
        m,
        p,
        y,
        b = a === void 0 ? {} : a,
        R = b.fromOwnHistorySync,
        L = R === void 0 ? !1 : R,
        E = b.isUntrustedHistoryBundle,
        k = E === void 0 ? !1 : E,
        I = t.key,
        T = o("WAWebDecodeJid").decodeJidAndValidate(I.remoteJid, "remoteJid"),
        D = o("WAWebParseWebMessageInfoUtils").getMeJid(t),
        x = I.fromMe === !0 ? T : D,
        $ = I.fromMe === !0 ? D : T,
        P = o("WAWebParseWebMessageInfoUtils").buildMsgKey(t, I);
      if (P != null) {
        var N = P.author,
          M = P.msgKey;
        if (x === "broadcast") {
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "drop: broadcast",
              ])),
          );
          return;
        }
        var w = !1;
        w = t.reactions.some(function (e) {
          return e.text != null;
        });
        var A = babelHelpers.extends(
          {
            id: M,
            from: $,
            to: x,
            participant: M.participant,
            type: o("WAWebMsgType").MSG_TYPE.UNKNOWN,
            viewMode: o("WAWebViewMode.flow").ViewModeType.VISIBLE,
            kind: o("WAWebMsgType").MsgKind.Unknown,
            t: (i = t.messageTimestamp) != null ? i : 0,
            ack: t.status - 1,
            author: N,
            invis: !!t.ignore,
            star: !!t.starred,
            broadcast: I.fromMe === !0 && t.broadcast,
            notifyName: t.pushName || "",
            encFilehash: t.mediaCiphertextSha256
              ? o("WABase64").encodeB64(t.mediaCiphertextSha256)
              : void 0,
            shareDuration: t.duration,
            labels: t.labels,
            ephemeralStartTimestamp: t.ephemeralStartTimestamp,
            expiredTimestamp: o("WAWebAfterReadUtils").isAfterReadEnabled()
              ? t.ephemeralExpirationTimestamp
              : null,
            ephemeralOutOfSync: t.ephemeralOutOfSync,
            bizPrivacyStatus: t.bizPrivacyStatus,
            verifiedBizName: t.verifiedBizName,
            reactions: t.reactions,
            hasReaction: w,
            agentId: t.agentId,
            revokeTimestamp: t.revokeMessageTimestamp,
            kicKey: void 0,
            kicState: void 0,
            pollInvalidated:
              ((l = t.pollAdditionalMetadata) == null
                ? void 0
                : l.pollInvalidated) === !0,
          },
          o("WAWebMsgHistorySyncExtensions").parseHistorySyncMsgExtensions(t),
          {
            eventInvalidated:
              ((u = t.eventAdditionalMetadata) == null ? void 0 : u.isStale) ===
              !0,
            replyCount: (c = t.commentMetadata) == null ? void 0 : c.replyCount,
            originalSelfAuthor: o("WAWebDecodeJid").decodeJidAndValidate(
              t.originalSelfAuthorUserJidString,
              "originalSelfAuthorUserJidString",
            ),
            kicTimestampMs: void 0,
            pinInChat: t.pinInChat,
            pmCampaignId:
              (d = t.premiumMessageInfo) == null ? void 0 : d.serverCampaignId,
            galaxyFlowDisabled:
              t.interactiveMessageAdditionalMetadata != null
                ? t.interactiveMessageAdditionalMetadata
                    .isGalaxyFlowCompleted === !0
                : void 0,
            bizSource:
              ((m = t.premiumMessageInfo) == null
                ? void 0
                : m.serverCampaignId) != null
                ? "smb_promo"
                : void 0,
            bizBotType:
              t.is1PBizBotMessage === !0
                ? o("WAWebBotTypes").BizBotType.BIZ_1P
                : null,
            botTargetSenderJid:
              t.botMessageInvokerJid != null
                ? o("WAWebDecodeJid").decodeJidAndValidate(
                    t.botMessageInvokerJid,
                    "botMessageInvokerJid",
                  )
                : null,
            groupHistoryBundleInfo: t.groupHistoryBundleInfo,
            hsmTag: (p = t.hsmTag) != null ? p : void 0,
            decisionId: (y = t.decisionId) != null ? y : void 0,
          },
        );
        if (
          (r("WAWebWid").isCAPISupportAccount(M.remote) &&
            (t.isSupportAiMessage != null &&
              o("WAWebABPropsSaga").getIsSagaProtobufAIStardustEnabled() &&
              (A.isSupportAIMessage = t.isSupportAiMessage),
            t.supportAiCitations != null &&
              t.supportAiCitations.length > 0 &&
              (A.supportCitations = t.supportAiCitations)),
          o("WAWebMessagingGatingUtils").isReportingTagSyncingEnabled())
        ) {
          var F;
          A.reportingTokenInfo =
            t.reportingTokenInfo != null
              ? {
                  reportingTag:
                    (F = t.reportingTokenInfo) == null
                      ? void 0
                      : F.reportingTag,
                  version: o("WAWebReportingTokenConstants")
                    .REPORTING_TOKEN_VERSION.HISTORY_SYNC,
                }
              : null;
        }
        if (t.keepInChat != null)
          try {
            var O = o(
              "WAWebEphemeralKeepInChat",
            ).parseKeepInChatHistorySyncMessage(t);
            O != null && (A = babelHelpers.extends({}, A, O));
          } catch (e) {
            o("WALogger").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "parseWebMessageInfo: KIC fields are malformed",
                ])),
            );
          }
        var B = o(
          "WAWebGroupHistoryProtoUtils",
        ).getGroupHistoryIndividualMessageInfoMetadataFromProto(
          t.groupHistoryIndividualMessageInfo,
        );
        B != null && (A.groupHistoryIndividualMessageInfo = B);
        var W = h(A, t);
        if (t.message) {
          var q = o("WAWebE2EProtoParser").parseMsgProto({
            messageProtobuf: t.message,
            message: A,
            msgContext: "history",
            paymentInfo: t.paymentInfo,
            finalLocation: t.finalLiveLocation,
            quotedPaymentInfo: t.quotedPaymentInfo,
            bizSource: A.bizSource,
            historyLidPnMappings: n,
            isUntrustedHistoryBundle: k,
          });
          return (v(t, q), S(t, q), C(t, q, W), q);
        }
        if (
          (f(t, A, k),
          t.messageStubType ===
            o("WAWebProtobufsWeb.pb").WebMessageInfo$StubType
              .SCHEDULED_MESSAGE_DELETED)
        )
          return g(t, A, L);
        var U = o("WAWebParseWebMessageInfoUtils").parseMsgStubProto(t, A);
        return (
          _(t, U, k),
          o("WAWebGroupHistoryStoredHint").maybeRestoreGroupHistoryStoredHint(
            U,
            t,
          )
        );
      }
    }
    function _(e, t, n) {
      n &&
        e.messageStubType ===
          o("WAWebProtobufsWeb.pb").WebMessageInfo$StubType
            .CHANGE_ACP2_SETTING &&
        t != null &&
        o(
          "WAWebLimitSharingGatingUtils",
        ).isLimitSharingGroupProtoUpdateEnabled() &&
        ((t.viewMode = o("WAWebViewMode.flow").ViewModeType.HIDDEN),
        (t.acp2Setting = void 0));
    }
    function f(e, t, n) {
      (n &&
        o(
          "WAWebLimitSharingGatingUtils",
        ).isLimitSharingGroupProtoUpdateEnabled()) ||
        o(
          "WAWebParseLimitSharingHistorySyncProto",
        ).parseLimitSharingFromProtocolHistorySyncMessage(e, t);
    }
    function g(e, t, n) {
      return !n ||
        e.key.fromMe !== !1 ||
        e.key.participant != null ||
        e.participant != null ||
        e.messageStubParameters.length !== 0 ||
        !o(
          "WAWebScheduledMessagesGatingUtils",
        ).isScheduledMessagesDeleteSystemMessageEnabled()
        ? null
        : {
            id: t.id,
            from: t.from,
            to: t.to,
            t: t.t,
            type: o("WAWebMsgType").MSG_TYPE.NOTIFICATION,
            kind: o("WAWebMsgType").MsgKind.Notification,
            subtype: o("WAWebCommonMsgSubtypeTypes").MsgSubtype
              .ScheduledMessageDeleted,
            viewMode: o("WAWebViewMode.flow").ViewModeType.VISIBLE,
          };
    }
    function h(e, t) {
      var n = t.message != null ? y(t) : null;
      return (n != null && (e.messageSecret = n), n);
    }
    function y(e) {
      var t = e.messageSecret;
      if (!(t == null || !r("justknobx")._("7525"))) {
        if (t.byteLength !== d) {
          b("invalid_length");
          return;
        }
        return new Uint8Array(t);
      }
    }
    function C(e, t, n) {
      var r,
        a,
        i,
        l =
          (r =
            (a = e.message) == null || (a = a.protocolMessage) == null
              ? void 0
              : a.editedMessage) != null
            ? r
            : e.message;
      n != null &&
        t.messageSecret != null &&
        (l == null || (i = l.messageContextInfo) == null
          ? void 0
          : i.messageSecret) == null &&
        o("WACryptoUtils").uint8ArraysEqual(t.messageSecret, n) &&
        b("fallback_used");
    }
    function b(e) {
      o("WAWebLoggerUtils").passesSampling(m) &&
        r("WAWebODS").incr("web.history_sync.wmi_message_secret." + e, 1 / m);
    }
    function v(e, t) {
      var n,
        a,
        i,
        l,
        s,
        c = e.scheduledMessageMetadata;
      if (
        !(c == null || t == null) &&
        ((n = e.key) == null ? void 0 : n.fromMe) === !0
      ) {
        var d = c.revealKey,
          m = c.revealKeyId,
          p = c.scheduledTime;
        if (!(d == null || m == null || p == null)) {
          var _ = (a = t.id) == null ? void 0 : a.remote,
            f =
              ((i = t.id) == null ? void 0 : i.id) != null
                ? t.id.toString()
                : null;
          if (!(_ == null || f == null)) {
            var g = o("WAWebWidToJid").widToChatJid(_),
              h = typeof t.body == "string" ? t.body : null,
              y = o("WATimeUtils").castToUnixTime(Number(p)),
              C = new Uint8Array(d),
              b = {
                ephemeralDuration:
                  typeof t.ephemeralDuration == "number"
                    ? t.ephemeralDuration
                    : null,
                ephemeralSettingTimestamp:
                  typeof t.ephemeralSettingTimestamp == "number"
                    ? t.ephemeralSettingTimestamp
                    : null,
                afterReadDuration:
                  typeof t.afterReadDuration == "number"
                    ? t.afterReadDuration
                    : null,
                disappearingModeInitiator:
                  typeof t.disappearingModeInitiator == "string" &&
                  (l = o(
                    "WAWebEphemeralityTypes",
                  ).DisappearingModeInitiator.cast(
                    t.disappearingModeInitiator,
                  )) != null
                    ? l
                    : null,
                disappearingModeTrigger:
                  typeof t.disappearingModeTrigger == "string" &&
                  (s = o("WAWebEphemeralityTypes").DisappearingModeTrigger.cast(
                    t.disappearingModeTrigger,
                  )) != null
                    ? s
                    : null,
                disappearingModeInitiatedByMe:
                  typeof t.disappearingModeInitiatedByMe == "boolean"
                    ? t.disappearingModeInitiatedByMe
                    : null,
              };
            (L({
              msgId: f,
              chatId: g,
              revealKeyId: m,
              revealKey: C,
              scheduledTimestampS: y,
              body: h,
              ephemeral: b,
              sourceProto: e.message,
            }).catch(function (e) {
              o("WALogger")
                .ERROR(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[scheduled_msg][history_sync] persist failed msg=",
                      "",
                    ])),
                  f,
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("scheduled-msg-history-sync-persist-failed");
            }),
              (t.viewMode =
                o("WAWebViewMode.flow").ViewModeType.SCHEDULED_MESSAGE));
          }
        }
      }
    }
    function S(e, t) {
      var n;
      if (e.scheduledMessageMetadata == null) {
        var a = (n = e.message) == null ? void 0 : n.conditionalRevealMessage;
        if (a != null) {
          var i = e.key;
          if (!(i == null || i.fromMe === !0)) {
            var l = o("WAWebParseWebMessageInfoUtils").buildMsgKey(e, i);
            if (l != null) {
              var s = l.msgKey,
                u = o("WAWebScheduledMsgCrypto").parseConditionalRevealMessage(
                  a,
                );
              if (u != null) {
                var d = s.remote,
                  m = s.id;
                if (!(d == null || m == null)) {
                  var p = R(d, s.participant),
                    _ = o("WAWebScheduledMsgOutgoingMsgKey")
                      .buildScheduledMsgIncomingMsgKey(m, d, p)
                      .toString();
                  (o("WAWebScheduledMsgRevealKeyStore")
                    .storeRevealKey({
                      msgId: _,
                      chatId: o("WAWebWidToJid").widToChatJid(d),
                      revealKeyId: u.revealKeyId,
                      revealKey: new Uint8Array(0),
                      encPayload: new Uint8Array(u.encPayload),
                      encIv: new Uint8Array(u.encIv),
                      scheduledTimestampS: o("WATimeUtils").castToUnixTime(0),
                      status: "PENDING",
                      createdAt: o("WATimeUtils").unixTime(),
                      senderJid: p,
                    })
                    .catch(function (e) {
                      o("WALogger")
                        .ERROR(
                          c ||
                            (c = babelHelpers.taggedTemplateLiteralLoose([
                              "[scheduled_msg][history_sync] recv CR park failed msg=",
                              "",
                            ])),
                          m,
                        )
                        .catching(r("getErrorSafe")(e))
                        .sendLogs("scheduled-msg-history-sync-cr-park-failed");
                    }),
                    t != null &&
                      (t.viewMode =
                        o(
                          "WAWebViewMode.flow",
                        ).ViewModeType.SCHEDULED_MESSAGE));
                }
              }
            }
          }
        }
      }
    }
    function R(e, t) {
      return e.isGroup()
        ? t != null && !o("WAWebUserUtils").isMeAccount(t)
          ? t.toString()
          : null
        : e.toString();
    }
    async function L(e) {
      var t = o(
          "WAWebHistorySyncScheduledMsgInnerProtoBuilder",
        ).buildHistorySyncInnerProto({
          body: e.body,
          ephemeral: e.ephemeral,
          sourceProto: e.sourceProto,
        }),
        n = o("encodeProtobuf")
          .encodeProtobuf(o("WAWebProtobufsE2E.pb").MessageSpec, t)
          .readByteArrayView(),
        a = await o("WAWebScheduledMsgCrypto").encryptWithRevealKey(
          n,
          e.revealKey,
        ),
        i = a.encIv,
        l = a.encPayload,
        s = await o("WAWebScheduledMsgStore").storeScheduledMessage({
          msgId: e.msgId,
          chatId: e.chatId,
          revealKeyId: e.revealKeyId,
          revealKey: e.revealKey,
          scheduledTimestampS: e.scheduledTimestampS,
          encPayload: new Uint8Array(l),
          encIv: new Uint8Array(i),
        });
      if (!s) throw r("err")("per-chat scheduled message limit reached");
    }
    ((l.parseWebMessageInfo = p),
      (l.getWebMessageInfoSecret = y),
      (l.maybeCountWebMessageInfoSecretFallback = C));
  },
  98,
);
