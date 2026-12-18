__d(
  "WAWebPostIncomingMessageDropMetric",
  [
    "WADeprecatedWapParser",
    "WALogger",
    "WAWebAck",
    "WAWebBackendJobs.flow",
    "WAWebBackendJobsCommon",
    "WAWebCoexV2WamClassification",
    "WAWebGetMetricE2eDestination",
    "WAWebHandleMsgCommon",
    "WAWebHandleMsgError",
    "WAWebHandleMsgTypes",
    "WAWebIncomingMessageDropWamEvent",
    "WAWebJidToWid",
    "WAWebMessageQueuePath",
    "WAWebSessionScopeWamUtils",
    "WAWebUserUtils",
    "WAWebWamBotProfile",
    "WAWebWamEnumAgentEngagementEnumType",
    "WAWebWamEnumBotType",
    "WAWebWamEnumEncryptionTypeCode",
    "WAWebWamEnumMessageDecryptPhaseType",
    "WAWebWamEnumMessageDropReasonType",
    "WAWebWamEnumMessageQueuePathType",
    "WAWebWamEnumRevokeType",
    "WAWebWamMsgUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e) {
      return e.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.CHAT
        ? e.author
        : e.chat;
    }
    var u = new (r("WADeprecatedWapParser"))(
      "incomingMsgParserForMetric",
      function (e) {
        var t = {};
        try {
          t.type = e.attrEnum(
            "type",
            o("WAWebHandleMsgCommon").STANZA_MSG_TYPES,
          );
        } catch (e) {}
        try {
          t.pollType =
            t.type === o("WAWebHandleMsgCommon").STANZA_MSG_TYPES.poll
              ? e
                  .child("meta")
                  .attrEnumOrNullIfUnknown(
                    "polltype",
                    o("WAWebHandleMsgCommon").POLL_TYPES,
                  )
              : null;
        } catch (e) {}
        try {
          var n, r;
          ((t.from = o("WAWebJidToWid").jidWithTypeToWid(
            e.attrJidWithType("from"),
          )),
            (n = t.from) != null && n.isUser()
              ? (t.author = t.from)
              : (r = t.from) != null &&
                r.isGroup() &&
                (t.author = e.hasAttr("participant")
                  ? o("WAWebJidToWid").deviceJidToDeviceWid(
                      e.attrDeviceJid("participant"),
                    )
                  : null));
        } catch (e) {}
        try {
          var a = e.maybeChild("meta");
          a != null &&
            a.hasAttr("from") &&
            (t.metaFrom = o("WAWebJidToWid").jidWithTypeToWid(
              a.attrJidWithType("from"),
            ));
        } catch (e) {
          t.metaFrom = null;
        }
        try {
          t.offline = e.attrInt("offline");
        } catch (e) {}
        try {
          t.edit = e.attrInt("edit");
        } catch (e) {}
        try {
          var i = e.attrString("category"),
            l = o("WAWebWamMsgUtils").getWamInvisibleMessageCategoryType(i);
          l != null && (t.invisibleMessageCategoryType = l);
        } catch (e) {}
        var s = e.maybeChild("enc");
        if (s != null) {
          try {
            t.e2eType = s.attrEnumValues(
              "type",
              o("WAWebBackendJobs.flow").CiphertextType.members(),
            );
          } catch (e) {}
          try {
            t.encMediaType = o("WAWebBackendJobs.flow").EncMediaType.cast(
              s.maybeAttrString("mediatype"),
            );
          } catch (e) {}
          try {
            t.sessionType = s.maybeAttrString("session_type");
          } catch (e) {
            t.sessionType = null;
          }
          try {
            t.retryCount = s.attrInt("count");
          } catch (e) {}
        }
        try {
          var u, c;
          t.botType = o("WAWebWamEnumBotType").BOT_TYPE.UNKNOWN;
          var d =
            (u = e.maybeChild("bot")) == null
              ? void 0
              : u.maybeAttrString("biz_bot");
          (d === "1"
            ? (t.relayBotType = o("WAWebWamEnumBotType").BOT_TYPE.BOT_1P_BIZ)
            : d === "3" &&
              (t.relayBotType = o("WAWebWamEnumBotType").BOT_TYPE.BOT_3P_BIZ),
            (c = t.author) != null && c.isBot()
              ? (t.botType = o("WAWebWamEnumBotType").BOT_TYPE.METABOT)
              : t.relayBotType != null && (t.botType = t.relayBotType));
        } catch (e) {}
        return t;
      },
    );
    function c(e) {
      var t,
        n,
        r,
        a,
        i,
        l,
        s,
        c,
        d,
        m,
        p,
        _,
        f,
        g,
        h,
        y,
        C,
        b = e.messageDropReason,
        v = e.stanza,
        S = null;
      try {
        S = u.parse(v).success;
      } catch (e) {}
      var R = new (o(
        "WAWebIncomingMessageDropWamEvent",
      ).IncomingMessageDropWamEvent)({
        messageDropReason: b,
        isPq:
          ((t = S) == null ? void 0 : t.sessionType) != null
            ? S.sessionType === "pq"
            : void 0,
        offline: ((n = S) == null ? void 0 : n.offline) != null,
        offlineCount: (r = S) == null ? void 0 : r.offline,
        messageMediaType: o("WAWebBackendJobsCommon").getMetricMediaType({
          encMediaType: (a = S) == null ? void 0 : a.encMediaType,
          msgType: (i = S) == null ? void 0 : i.type,
          msgPollType: (l = S) == null ? void 0 : l.pollType,
        }),
      });
      if (((s = S) == null ? void 0 : s.from) != null) {
        var L = o("WAWebGetMetricE2eDestination").getMetricE2eDestination(
          S.from,
        );
        L != null && (R.e2eDestination = L);
      }
      var E = (c = S) == null ? void 0 : c.author;
      o("WAWebWamMsgUtils").setWamSimpleSignal(R, E);
      var k = o("WAWebCoexV2WamClassification").getCoexV2DropWamClassification(
          E,
          (d = S) == null ? void 0 : d.metaFrom,
        ),
        I =
          b ===
            o("WAWebWamEnumMessageDropReasonType").MESSAGE_DROP_REASON_TYPE
              .COEX_V2_RECV_UNSUPPORTED ||
          b ===
            o("WAWebWamEnumMessageDropReasonType").MESSAGE_DROP_REASON_TYPE
              .COEX_V2_INVALID_SENDER;
      if (k != null)
        ((R.e2eSenderType = k.e2eSenderType),
          (R.encryptionType = k.encryptionType));
      else if (E != null) {
        var T = o("WAWebWamMsgUtils").getWamE2eSenderType(E);
        (T != null && (R.e2eSenderType = T),
          E.isHosted() &&
            (R.encryptionType = o(
              "WAWebWamEnumEncryptionTypeCode",
            ).ENCRYPTION_TYPE_CODE.COEX));
      }
      if (
        (((m = S) == null ? void 0 : m.e2eType) != null &&
          (R.e2eCiphertextType = o(
            "WAWebBackendJobsCommon",
          ).getMetricE2eCiphertextType(S.e2eType)),
        ((p = S) == null ? void 0 : p.retryCount) != null &&
          (R.retryCount = S.retryCount),
        ((_ = S) == null ? void 0 : _.edit) ===
        o("WAWebAck").EDIT_ATTR.ADMIN_REVOKE
          ? (R.revokeType = o("WAWebWamEnumRevokeType").REVOKE_TYPE.ADMIN)
          : ((f = S) == null ? void 0 : f.edit) ===
              o("WAWebAck").EDIT_ATTR.SENDER_REVOKE &&
            (R.revokeType = o("WAWebWamEnumRevokeType").REVOKE_TYPE.SENDER),
        !I &&
          k == null &&
          ((g = S) == null ? void 0 : g.from) != null &&
          ((h = S) == null ? void 0 : h.author) != null)
      ) {
        var D;
        if (
          ((D = S) == null || (D = D.author) == null ? void 0 : D.isBot()) ===
          !0
        ) {
          var x;
          ((x = S) == null || (x = x.from) == null ? void 0 : x.isBot()) === !0
            ? (R.agentEngagementType = o(
                "WAWebWamEnumAgentEngagementEnumType",
              ).AGENT_ENGAGEMENT_ENUM_TYPE.DIRECT_CHAT)
            : (R.agentEngagementType = o(
                "WAWebWamEnumAgentEngagementEnumType",
              ).AGENT_ENGAGEMENT_ENUM_TYPE.INVOKED);
        }
      }
      if (I) R.botType = o("WAWebWamEnumBotType").BOT_TYPE.UNKNOWN;
      else if (k != null) {
        var $, P;
        R.botType =
          ($ = (P = S) == null ? void 0 : P.relayBotType) != null
            ? $
            : o("WAWebWamEnumBotType").BOT_TYPE.UNKNOWN;
      } else if (((y = S) == null ? void 0 : y.botType) != null) {
        var N;
        R.botType = (N = S) == null ? void 0 : N.botType;
      }
      (((C = S) == null ? void 0 : C.invisibleMessageCategoryType) != null &&
        (R.invisibleMessageCategory = S.invisibleMessageCategoryType),
        R.commit());
    }
    function d(e) {
      c({
        messageDropReason: o("WAWebWamEnumMessageDropReasonType")
          .MESSAGE_DROP_REASON_TYPE.INVALID_STANZA,
        stanza: e,
      });
    }
    function m(e) {
      c({
        messageDropReason: o("WAWebWamEnumMessageDropReasonType")
          .MESSAGE_DROP_REASON_TYPE.UNKNOWN_MESSAGE_TYPE,
        stanza: e,
      });
    }
    function p(e) {
      c({
        messageDropReason: o("WAWebWamEnumMessageDropReasonType")
          .MESSAGE_DROP_REASON_TYPE.INTERNAL_ERROR,
        stanza: e,
      });
    }
    function _(e) {
      c({
        messageDropReason: o("WAWebWamEnumMessageDropReasonType")
          .MESSAGE_DROP_REASON_TYPE.DB_OPERATION_FAILED,
        stanza: e,
      });
    }
    function f(e, t) {
      var n;
      c({
        messageDropReason:
          (n = o("WAWebCoexV2WamClassification").getCoexV2ReceiveDropReason(
            t,
          )) != null
            ? n
            : o("WAWebWamEnumMessageDropReasonType").MESSAGE_DROP_REASON_TYPE
                .INVALID_HOSTED_COMPANION_STANZA,
        stanza: e,
      });
    }
    function g(e, t) {
      var n = e.msgInfo,
        r = n.author,
        a = n.chat,
        i = o("WAWebWamMsgUtils").getWamBotTypeWid(a, r);
      if (!i.isFbidBot()) {
        h(e, t, null);
        return;
      }
      o("WAWebWamBotProfile")
        .getWamBotProfile(i)
        .then(function (n) {
          return h(e, t, n);
        })
        .catch(C);
    }
    function h(e, t, n) {
      var r,
        a = e.duplicateLookup,
        i = e.duplicateOriginalState,
        l = e.enc,
        u = e.error,
        c = e.msgBotInfo,
        d = e.msgInfo,
        m = e.msgMeta,
        p = o("WAWebMessageQueuePath").getMessageReceiveContext(d),
        _ = new (o(
          "WAWebIncomingMessageDropWamEvent",
        ).IncomingMessageDropWamEvent)({
          messageDropReason: t,
          isPq:
            (l == null ? void 0 : l.sessionType) != null
              ? l.sessionType === "pq"
              : void 0,
          e2eCiphertextType:
            l != null
              ? o("WAWebBackendJobsCommon").getMetricE2eCiphertextType(
                  l.e2eType,
                )
              : void 0,
          messageMediaType: o("WAWebBackendJobsCommon").getMetricMediaType({
            encMediaType: l == null ? void 0 : l.encMediaType,
            msgType: m.type,
            msgPollType: m.pollType,
          }),
          retryCount: l == null ? void 0 : l.retryCount,
          offline: d.offline != null,
          messageQueuePath: y(p == null ? void 0 : p.path),
          messageDecryptPhase:
            (r = p == null ? void 0 : p.phase) != null
              ? r
              : o("WAWebWamEnumMessageDecryptPhaseType")
                  .MESSAGE_DECRYPT_PHASE_TYPE.UNKNOWN,
          duplicateLookupResult: a,
          duplicateOriginalState: i,
          e2eFailureReason: u == null ? void 0 : u.e2eFailureReason,
          sessionScope: o("WAWebSessionScopeWamUtils").sessionScopeToWamType(
            o("WAWebSessionScopeWamUtils").getIncomingSkdmSessionScope({
              from: s(d),
              isGroupStatus: m.isGroupStatus,
              isSkdm: m.isSkdm,
              metaSessionScope: m.metaSessionScope,
            }),
          ),
        }),
        f = s(d),
        g = o("WAWebGetMetricE2eDestination").getMetricE2eDestination(f);
      (g != null && (_.e2eDestination = g),
        o("WAWebWamMsgUtils").setWamSimpleSignal(_, d.author));
      var h = d.metaFrom,
        C = o("WAWebCoexV2WamClassification").getCoexV2DropWamClassification(
          d.author,
          h,
        );
      if (C != null)
        ((_.e2eSenderType = C.e2eSenderType),
          (_.encryptionType = C.encryptionType),
          (_.botType = o("WAWebWamMsgUtils").getWamBotType({
            chatId: d.chat,
            bizBotType: c == null ? void 0 : c.bizBotType,
            botProfile: n,
          })));
      else if ((b(_, { botProfile: n, msgBotInfo: c, msgInfo: d }), f)) {
        var v = o("WAWebWamMsgUtils").getWamE2eSenderType(f);
        (v != null && (_.e2eSenderType = v),
          f.isHosted() &&
            (_.encryptionType = o(
              "WAWebWamEnumEncryptionTypeCode",
            ).ENCRYPTION_TYPE_CODE.COEX));
      }
      d.edit === o("WAWebAck").EDIT_ATTR.ADMIN_REVOKE
        ? (_.revokeType = o("WAWebWamEnumRevokeType").REVOKE_TYPE.ADMIN)
        : d.edit === o("WAWebAck").EDIT_ATTR.SENDER_REVOKE &&
          (_.revokeType = o("WAWebWamEnumRevokeType").REVOKE_TYPE.SENDER);
      var S = o("WAWebWamMsgUtils").getWamInvisibleMessageCategoryType(
        d.category,
      );
      if ((S != null && (_.invisibleMessageCategory = S), d.offline != null)) {
        var R = parseInt(d.offline, 10);
        Number.isNaN(R) || (_.offlineCount = R);
      }
      _.commit();
    }
    function y(e) {
      return e === "legacy"
        ? o("WAWebWamEnumMessageQueuePathType").MESSAGE_QUEUE_PATH_TYPE.LEGACY
        : e === "one_queue"
          ? o("WAWebWamEnumMessageQueuePathType").MESSAGE_QUEUE_PATH_TYPE
              .ONE_QUEUE
          : e === "persisted_intake"
            ? o("WAWebWamEnumMessageQueuePathType").MESSAGE_QUEUE_PATH_TYPE
                .PERSISTED_INTAKE
            : e == null
              ? o("WAWebWamEnumMessageQueuePathType").MESSAGE_QUEUE_PATH_TYPE
                  .UNKNOWN
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function C(t) {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "postIncomingMessageDrop: failed to post the message drop",
            ])),
        )
        .catching(r("getErrorSafe")(t))
        .sendLogs("message-drop-metric-failed");
    }
    function b(e, t) {
      var n = t.botProfile,
        r = t.msgBotInfo,
        a = t.msgInfo,
        i = a.author,
        l = a.chat;
      if (!o("WAWebUserUtils").isMeAccount(i)) {
        var s = o("WAWebWamMsgUtils").getWamBotType({
          chatId: o("WAWebWamMsgUtils").getWamBotTypeWid(l, i),
          bizBotType: r == null ? void 0 : r.bizBotType,
          botProfile: n,
        });
        (s !== o("WAWebWamEnumBotType").BOT_TYPE.UNKNOWN && (e.botType = s),
          i.isBot() &&
            (e.agentEngagementType = l.isBot()
              ? o("WAWebWamEnumAgentEngagementEnumType")
                  .AGENT_ENGAGEMENT_ENUM_TYPE.DIRECT_CHAT
              : o("WAWebWamEnumAgentEngagementEnumType")
                  .AGENT_ENGAGEMENT_ENUM_TYPE.INVOKED));
      }
    }
    function v(e) {
      g(
        e,
        o("WAWebWamEnumMessageDropReasonType").MESSAGE_DROP_REASON_TYPE
          .RECEIVED_WITH_OLD_COUNTER,
      );
    }
    function S(e) {
      g(
        e,
        o("WAWebWamEnumMessageDropReasonType").MESSAGE_DROP_REASON_TYPE
          .DUPLICATE_MESSAGE,
      );
    }
    function R(e) {
      g(
        e,
        o("WAWebWamEnumMessageDropReasonType").MESSAGE_DROP_REASON_TYPE
          .APPDATA_MISMATCH,
      );
    }
    function L(e) {
      var t;
      g(
        e,
        o("WAWebHandleMsgError").MessageProtobufMismatchErrorCode.cast(
          (t = e.error) == null ? void 0 : t.code,
        ) ===
          o("WAWebHandleMsgError").MessageProtobufMismatchErrorCode
            .INVALID_APPDATA_STANZA
          ? o("WAWebWamEnumMessageDropReasonType").MESSAGE_DROP_REASON_TYPE
              .APPDATA_MISMATCH
          : o("WAWebWamEnumMessageDropReasonType").MESSAGE_DROP_REASON_TYPE
              .INVALID_PROTOBUF,
      );
    }
    function E(e) {
      g(
        e,
        o("WAWebWamEnumMessageDropReasonType").MESSAGE_DROP_REASON_TYPE
          .INVALID_STANZA,
      );
    }
    function k(e) {
      g(
        e,
        o("WAWebWamEnumMessageDropReasonType").MESSAGE_DROP_REASON_TYPE
          .MESSAGE_SECRET_ERROR,
      );
    }
    function I(e) {
      g(
        e,
        o("WAWebWamEnumMessageDropReasonType").MESSAGE_DROP_REASON_TYPE.EXPIRED,
      );
    }
    ((l.postIncomingMessageDropInvalidStanza = d),
      (l.postIncomingMessageDropUnknownMessageType = m),
      (l.postIncomingMessageDropInternalError = p),
      (l.postIncomingMessageDropDBOperationFailed = _),
      (l.postIncomingMessageDropForCoexV2RelayOrHostedCompanion = f),
      (l.postIncomingMessageDropFromDecryptedMessageInfo = g),
      (l.postIncomingMessageDropOldCounter = v),
      (l.postIncomingMessageDropDuplicateMessage = S),
      (l.postIncomingMessageDropAppdataMismatch = R),
      (l.postIncomingMessageDropInvalidProtobuf = L),
      (l.postIncomingMessageDropInvalidStanzaFromDecryptedMessageInfo = E),
      (l.postIncomingMessageDropMessageSecretError = k),
      (l.postIncomingMessageDropExpired = I));
  },
  98,
);
