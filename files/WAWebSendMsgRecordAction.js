__d(
  "WAWebSendMsgRecordAction",
  [
    "WAErrors",
    "WAFilteredCatch",
    "WAJobOrchestratorTypes",
    "WALogger",
    "WATimeUtils",
    "WAWebAck",
    "WAWebAddOnsUpdateSendStatesAction",
    "WAWebAddonSendProcess",
    "WAWebAfterReadUtils",
    "WAWebBackendErrors",
    "WAWebBackendRuntime",
    "WAWebBlocklistCollection",
    "WAWebBotGating",
    "WAWebBotTypingIndicatorAfterSend",
    "WAWebChatTrust",
    "WAWebChatTrustReason",
    "WAWebCmd",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebContactBlockedErrorAction",
    "WAWebContactCollection",
    "WAWebDBProcessMessage",
    "WAWebDBUpdateMessageTable",
    "WAWebErrorType",
    "WAWebExternalCtxConfig",
    "WAWebExternalEntryPointPrefs",
    "WAWebFindChatAction",
    "WAWebGroupAgentNonInitiatorNux",
    "WAWebGroupMetadataCollection",
    "WAWebHandleMsgError",
    "WAWebIndividualNewChatMessageCappingLimitGatingUtils",
    "WAWebIndividualNewChatMessageCappingLimitUtils",
    "WAWebIsUserInitiatedOutgoingMsg",
    "WAWebLimitSharingGatingUtils",
    "WAWebMessageCappingWamEvent",
    "WAWebMessageStoreService",
    "WAWebMetaAiOpenGroupNux",
    "WAWebMsgCollection",
    "WAWebMsgDataFromModel",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebMsgUtilsBridge",
    "WAWebNoop",
    "WAWebOutgoingMessageTone",
    "WAWebProtobufsE2E.pb",
    "WAWebReactionsBEUtils",
    "WAWebSendFailureError",
    "WAWebSendMsgChatActionUtils",
    "WAWebSendMsgEvents",
    "WAWebSendMsgMetricReporter",
    "WAWebSendMsgResultAction",
    "WAWebSendMsgTypes",
    "WAWebSendNotSpamAction",
    "WAWebSilentPaymentMsg",
    "WAWebSilentProtocolMsg",
    "WAWebSingleEmojiDailyUtils",
    "WAWebThreadMsgUtils",
    "WAWebUpdateUnreadChatAction",
    "WAWebUpdateUtmAction",
    "WAWebUserMessageSendReporterFrontendDeps",
    "WAWebUserPrefsTypes",
    "WAWebUserUtils",
    "WAWebUtmBizUtils",
    "WAWebVoipInCallMessageSendLogger",
    "WAWebWamEnumMessageCappingActionType",
    "WAWebWamEnumMessageSendResultType",
    "WAWebWamMsgUtils",
    "WAWebWebcMessageSendWamEvent",
    "WAWebWid",
    "getErrorSafe",
    "nullthrows",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y = r("requireDeferred")("WAWebSendMsgJob").__setRef(
        "WAWebSendMsgRecordAction",
      ),
      C = new WeakSet(),
      b = new Map([
        ["AggregateError", "AggregateError"],
        ["Error", "Error"],
        ["EvalError", "EvalError"],
        ["RangeError", "RangeError"],
        ["ReferenceError", "ReferenceError"],
        ["SyntaxError", "SyntaxError"],
        ["TypeError", "TypeError"],
        ["URIError", "URIError"],
      ]);
    async function v(t) {
      (o("WALogger").LOG(
        e || (e = babelHelpers.taggedTemplateLiteralLoose(["sendMsgRecord"])),
      ),
        o("WAWebSendMsgEvents").SendMsgEvents.trigger("send_start", t));
      var n = { type: "message", data: t },
        r = await A(n, "unexpected_send_error", function () {
          return S({ msg: t, msgRecord: n });
        });
      if (
        r.messageSendResult !== o("WAWebSendMsgResultAction").SendMsgResult.OK
      ) {
        var a;
        F(n, (a = r.failureReason) != null ? a : "unknown_error");
      }
      return r;
    }
    async function S(e) {
      var t,
        n = e.msg,
        r = e.msgRecord,
        a = o("WAWebSendMsgMetricReporter").createMsgModelMetricReporter(
          n,
          o("WAWebUserMessageSendReporterFrontendDeps")
            .USER_MESSAGE_SEND_REPORTER_FRONTEND_DEPS,
        );
      a.sendReporter =
        (t = a.sendReporter) != null ? t : a.createSendReporter();
      var i = n.id.remote,
        l = await A(r, "find_chat_failure", function () {
          return o("WAWebFindChatAction").findExistingChat(i, "sendMsgRecord");
        });
      if (l.contact.isEnterprise && !o("WAWebMsgGetters").getIsGroupMsg(n)) {
        var s = o("WAWebUpdateUtmAction").getUtmForChat(i);
        s != null && o("WAWebUtmBizUtils").isUtmValid(l, s) && (n.utm = s);
      }
      return ((n.isNewMsg = !0), $(r, l, a));
    }
    async function R(e) {
      var t = o("WAWebSendMsgMetricReporter").createAddonMetricReporter(
          e,
          o("WAWebUserMessageSendReporterFrontendDeps")
            .USER_MESSAGE_SEND_REPORTER_FRONTEND_DEPS,
        ),
        n = await o("WAWebFindChatAction").findExistingChat(
          e.id.remote,
          "sendMsgRecord",
        );
      return $({ type: "addon", data: e }, n, t);
    }
    var L = new Set([
        (h = o("WAWebMsgType")).MSG_TYPE.POLL_UPDATE,
        h.MSG_TYPE.MESSAGE_EDIT_ENCRYPTED,
        h.MSG_TYPE.POLL_EDIT_ENCRYPTED,
        h.MSG_TYPE.EVENT_EDIT_ENCRYPTED,
        h.MSG_TYPE.EVENT_RESPONSE,
      ]),
      E = new Set([h.MSG_TYPE.POLL_UPDATE, h.MSG_TYPE.EVENT_RESPONSE]);
    function k(e, t) {
      return r("WAWebWid").isGroup(t)
        ? e.type === o("WAWebSendMsgTypes").SendMessageRecordType.Message
          ? D(e.data)
          : x(e.data)
        : !1;
    }
    function I(e) {
      return e.type === o("WAWebSendMsgTypes").SendMessageRecordType.Message
        ? e.data.subtype !==
            o("WAWebCommonMsgSubtypeTypes").MsgSubtype.MessageEdit
        : T(e.data);
    }
    function T(e) {
      return e.kind === o("WAWebMsgType").MsgKind.PollVoteDecrypted
        ? e.selectedOptionLocalIds.length > 0
        : E.has(e.type);
    }
    function D(e) {
      return e.forwardedFromWeb === !0
        ? !1
        : e.subtype ===
            o("WAWebCommonMsgSubtypeTypes").MsgSubtype.MessageEdit ||
            (e.type !== o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
              e.type !== o("WAWebMsgType").MSG_TYPE.KEEP_IN_CHAT);
    }
    function x(e) {
      return e.type === o("WAWebMsgType").MSG_TYPE.REACTION
        ? e.reactionText !== o("WAWebReactionsBEUtils").REVOKED_REACTION_TEXT
        : e.kind === o("WAWebMsgType").MsgKind.PollVoteDecrypted
          ? e.selectedOptionLocalIds.length > 0
          : e.kind === o("WAWebMsgType").MsgKind.PinInChat
            ? e.pinMessageType ===
              o("WAWebProtobufsE2E.pb").Message$PinInChatMessage$Type
                .PIN_FOR_ALL
            : L.has(e.type);
    }
    async function $(e, t, n) {
      var a = e.data,
        i = r("nullthrows")(a.to),
        l = a.id,
        p = l.remote;
      r("WAWebWid").isGroup(p) &&
        (await A(e, "group_metadata_failure", function () {
          return r("WAWebGroupMetadataCollection").find(p, {
            queryPriority: o("WAJobOrchestratorTypes").JobPriority.UI_ACTION,
          });
        }));
      var _ =
          a.type === o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
          ["sender_revoke", "admin_revoke"].includes(a.subtype),
        f = O(a),
        g =
          a.type === o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
          a.subtype ===
            o("WAWebCommonMsgSubtypeTypes").MsgSubtype.EphemeralSetting,
        h =
          o("WAWebMsgGetters").getIsReaction(a) &&
          a.reactionText === o("WAWebReactionsBEUtils").REVOKED_REACTION_TEXT;
      if (
        !o("WAWebMsgGetters").getIsGroupMsg(a) &&
        !_ &&
        !h &&
        o("WAWebBlocklistCollection").BlocklistCollection.get(i)
      )
        return (
          F(e, "contact_blocked"),
          Promise.reject(
            new (r("WAWebContactBlockedErrorAction"))(
              "Contact is blocked",
              o("WAWebContactCollection").ContactCollection.assertGet(i),
            ),
          )
        );
      if (
        o("WAWebLimitSharingGatingUtils").isChatAcp2Restricted(t) &&
        a.subtype !== "sender_revoke"
      ) {
        var y;
        if (
          (o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "model:msg:createRecord blocked send in ACP2-restricted chat: ",
                "",
              ])),
            a.id.toString(),
          ),
          (y = n.sendReporter) == null ||
            y.postFailure({
              result: o("WAWebWamEnumMessageSendResultType")
                .MESSAGE_SEND_RESULT_TYPE.ERROR_SEND_PRECONDITION_FAILED,
              isTerminal: !0,
              qplFailReason: "acp2_send_blocked",
            }),
          (n.sendReporter = null),
          e.type === "message")
        ) {
          var C = {
            isSendFailure: !0,
            ack: o("WAWebAck").ACK.FAILED,
            errorCode: o("WAWebErrorType").SendFailureErrorCode.Acp2Restricted,
          };
          ((o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebMessageStoreService").MessageStoreService,
              ).updateMessageTable
            : o("WAWebDBUpdateMessageTable").updateMessageTable)(l, C),
            e.data.set(C),
            o(
              "WAWebAddOnsUpdateSendStatesAction",
            ).updateAddOnSendStatesForMsgAction(e.data, C));
        } else await o("WAWebAddonSendProcess").markAddonSendFailed(e.data);
        return {
          messageSendResult: o("WAWebSendMsgResultAction").SendMsgResult
            .ERROR_UNKNOWN,
          failureReason: "acp2_send_blocked",
        };
      }
      var b;
      (_ ||
        (b = new (o("WAWebWebcMessageSendWamEvent").WebcMessageSendWamEvent)({
          messageType: o("WAWebWamMsgUtils").getWamMessageType(a),
          messageMediaType: o("WAWebWamMsgUtils").getWamMediaType(a),
          messageIsForward: !!a.isForwarded,
        })),
        f ||
          (N(t, e),
          o("WAWebUpdateUnreadChatAction")
            .sendSeen({
              chat: t,
              threadId: o("WAWebBotGating").isAiChatThreadsEnabled()
                ? o("WAWebThreadMsgUtils").getMsgAiThread(a)
                : void 0,
            })
            .catch(function (e) {
              o("WALogger")
                .WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "Outgoing message read failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("outgoing-message-send-seen-failed");
            })),
        k(e, p) &&
          (I(e)
            ? o("WAWebMetaAiOpenGroupNux").maybeShowGroupAgentNuxes(t)
            : o(
                "WAWebGroupAgentNonInitiatorNux",
              ).maybeShowGroupAgentNonInitiatorNux(t)));
      var v;
      if (
        r("WAWebWid").isGroup(p) &&
        a.messageSecret == null &&
        o("WAWebSendMsgChatActionUtils").hasGroupAgentParticipant(t)
      ) {
        var S = self.crypto.getRandomValues(new Uint8Array(32));
        if (e.type === o("WAWebSendMsgTypes").SendMessageRecordType.Message) {
          e.data.set({ messageSecret: S });
          var R = e.data;
          await A(e, "group_agent_secret_failure", function () {
            return o("WAWebDBProcessMessage").updateExistingMessages(
              [o("WAWebMsgDataFromModel").msgDataFromMsgModel(R)],
              p,
            );
          });
        } else v = babelHelpers.extends({}, e.data, { messageSecret: S });
      }
      return (
        e.type !== "addon" &&
          a.type !== o("WAWebMsgType").MSG_TYPE.KEEP_IN_CHAT &&
          !f &&
          !_ &&
          (o("WAWebMsgCollection").MsgCollection.trigger("new_msg_sent"),
          P(e.data)),
        Promise.resolve()
          .then(function () {
            return e.type === "message"
              ? B(e.data, n)
              : o("WAWebAddonSendProcess").sendAddonProcess(
                  v != null ? v : e.data,
                  n,
                );
          })
          .then(async function (n) {
            var r =
              l.fromMe && o("WAWebUserUtils").isMePrimary(p)
                ? o("WAWebAck").ACK.READ
                : o("WAWebAck").ACK.SENT;
            return (
              e.type === "message" &&
                (e.data.updateAck(r),
                o(
                  "WAWebAddOnsUpdateSendStatesAction",
                ).maybeUpdateAddOnAckForMsgAction(e.data, r)),
              o(
                "WAWebBotTypingIndicatorAfterSend",
              ).maybeGenBotTypingIndicatorMessage(t, a),
              b && (b.markMessageSendT(), b.commit()),
              _ ||
                o(
                  "WAWebSingleEmojiDailyUtils",
                ).maybeIncrementSingleEmojiDailyStatsCount(a),
              a.utm != null &&
                o("WAWebUpdateUtmAction").clearUtmAfterMessageSent(p),
              f ||
                o(
                  "WAWebVoipInCallMessageSendLogger",
                ).logInCallMessageSendIfNeeded(t),
              await o("WAWebMsgUtilsBridge").logMessageSendForChatThreadLogging(
                a,
              ),
              [
                o("WAWebMsgType").MSG_TYPE.PROTOCOL,
                o("WAWebMsgType").MSG_TYPE.REACTION,
                o("WAWebMsgType").MSG_TYPE.KEEP_IN_CHAT,
              ].includes(a.type) || (t.lastReceivedKey = l),
              !_ &&
                !f &&
                o("WAWebOutgoingMessageTone").playOutgoingMessageTone(),
              o("WAWebExternalCtxConfig").isCtxLoggingEnabled() &&
                o("WAWebExternalEntryPointPrefs").deleteExternalEntryPoint(p),
              {
                messageSendResult: o("WAWebSendMsgResultAction").SendMsgResult
                  .OK,
                t: n.t,
                count: n.count,
              }
            );
          })
          .then(function (t) {
            if (
              t.messageSendResult ===
                o("WAWebSendMsgResultAction").SendMsgResult.OK &&
              e.type === "message"
            ) {
              var n = e.data.afterReadDuration;
              if (
                n != null &&
                n > 0 &&
                o("WAWebAfterReadUtils").isAfterReadEnabled() &&
                !g
              ) {
                var r = o("WATimeUtils").unixTime() + n;
                ((o("WAWebBackendRuntime").isWebDiBackendEnabled()
                  ? o("WAWebBackendRuntime").runtime(
                      o("WAWebMessageStoreService").MessageStoreService,
                    ).updateMessageTable
                  : o("WAWebDBUpdateMessageTable").updateMessageTable)(l, {
                  expiredTimestamp: r,
                }),
                  e.data.set({ expiredTimestamp: r }));
              }
            }
            return t;
          })
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebBackendErrors").ServerStatusCodeError,
              function (e) {
                var t;
                return (
                  e.status !== 408 &&
                    o("WALogger")
                      .ERROR(
                        c ||
                          (c = babelHelpers.taggedTemplateLiteralLoose([
                            "Phone responded ",
                            "",
                          ])),
                        e.status,
                      )
                      .sendLogs("send-not-200"),
                  (t = n.sendReporter) == null ||
                    t.postFailure({
                      result: o("WAWebWamEnumMessageSendResultType")
                        .MESSAGE_SEND_RESULT_TYPE.ERROR_NETWORK,
                      isTerminal: !1,
                      qplFailReason: "server_status_code_error",
                    }),
                  (n.sendReporter = null),
                  {
                    messageSendResult: o("WAWebSendMsgResultAction")
                      .SendMsgResult.ERROR_NETWORK,
                    failureReason: "server_status_code_error",
                  }
                );
              },
            ),
          )
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAErrors").BufferTooLargeError,
              function () {
                var e;
                return (
                  (e = n.sendReporter) == null ||
                    e.postFailure({
                      result: o("WAWebWamEnumMessageSendResultType")
                        .MESSAGE_SEND_RESULT_TYPE.ERROR_PAYLOAD_TOO_BIG,
                      isTerminal: !0,
                      qplFailReason: "buffer_too_large",
                    }),
                  (n.sendReporter = null),
                  {
                    messageSendResult: o("WAWebSendMsgResultAction")
                      .SendMsgResult.ERROR_UNKNOWN,
                    failureReason: "buffer_too_large",
                  }
                );
              },
            ),
          )
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebHandleMsgError").MessageValidationError,
              function () {
                var e;
                return (
                  (e = n.sendReporter) == null ||
                    e.postFailure({
                      result: o("WAWebWamEnumMessageSendResultType")
                        .MESSAGE_SEND_RESULT_TYPE.ERROR_INVALID_PROTOBUF,
                      isTerminal: !0,
                      qplFailReason: "message_validation_error",
                    }),
                  (n.sendReporter = null),
                  {
                    messageSendResult: o("WAWebSendMsgResultAction")
                      .SendMsgResult.ERROR_UNKNOWN,
                    failureReason: "message_validation_error",
                  }
                );
              },
            ),
          )
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebHandleMsgError").AeaSendBlockedError,
              function () {
                var e;
                return (
                  (e = n.sendReporter) == null ||
                    e.postFailure({
                      result: o("WAWebWamEnumMessageSendResultType")
                        .MESSAGE_SEND_RESULT_TYPE
                        .AEA_SEND_RECONCILATION_FAILURE,
                      isTerminal: !0,
                      qplFailReason: "aea_send_reconciliation_failure",
                    }),
                  (n.sendReporter = null),
                  {
                    messageSendResult: o("WAWebSendMsgResultAction")
                      .SendMsgResult.ERROR_UNKNOWN,
                    failureReason: "aea_send_reconciliation_failure",
                  }
                );
              },
            ),
          )
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebHandleMsgError").KeyChangedRecipientsError,
              function () {
                var e;
                return (
                  (e = n.sendReporter) == null ||
                    e.postFailure({
                      result: o("WAWebWamEnumMessageSendResultType")
                        .MESSAGE_SEND_RESULT_TYPE
                        .ERROR_SEND_PRECONDITION_FAILED,
                      isTerminal: !0,
                      qplFailReason: "key_changed_recipients",
                    }),
                  (n.sendReporter = null),
                  {
                    messageSendResult: o("WAWebSendMsgResultAction")
                      .SendMsgResult.ERROR_UNKNOWN,
                    failureReason: "key_changed_recipients",
                  }
                );
              },
            ),
          )
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebHandleMsgError").MessageSentAckError,
              function (e) {
                var t;
                return (
                  o("WALogger").WARN(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
                        "model:msg:createRecord dropped msg: ",
                        "",
                      ])),
                    a.id.toString(),
                  ),
                  o("WALogger")
                    .ERROR(
                      m ||
                        (m = babelHelpers.taggedTemplateLiteralLoose([
                          "Got error",
                        ])),
                    )
                    .catching(e)
                    .sendLogs("send-msg-server-nack-error"),
                  (t = n.sendReporter) == null ||
                    t.postFailure({
                      result: o("WAWebWamEnumMessageSendResultType")
                        .MESSAGE_SEND_RESULT_TYPE.ERROR_UNKNOWN,
                      isTerminal: !0,
                      qplFailReason: "message_sent_ack_error",
                    }),
                  (n.sendReporter = null),
                  {
                    messageSendResult: o("WAWebSendMsgResultAction")
                      .SendMsgResult.ERROR_UNKNOWN,
                    failureReason: "message_sent_ack_error",
                    ackErrorCode: e.ackErrorCode,
                  }
                );
              },
            ),
          )
          .catch(function (e) {
            var t,
              r,
              a = o("WAWebSendFailureError").getSendPreconditionFailure(e);
            if (a == null) throw e;
            var i = a.failReason,
              l =
                ((t = n.sendReporter) == null ? void 0 : t.isManualRetry()) ===
                !0,
              s = w(e);
            return (
              (r = n.sendReporter) == null ||
                r.postFailure({
                  result: o("WAWebWamEnumMessageSendResultType")
                    .MESSAGE_SEND_RESULT_TYPE.ERROR_SEND_PRECONDITION_FAILED,
                  isTerminal: !0,
                  qplFailReason: i,
                  qplFailureErrorName: s,
                }),
              (n.sendReporter = null),
              a.error.logPreconditionFailure({
                isManualRetry: l,
                path: "send",
              }),
              {
                messageSendResult: o("WAWebSendMsgResultAction").SendMsgResult
                  .ERROR_UNKNOWN,
                failureReason: i,
                failureErrorName: s,
              }
            );
          })
          .catch(function (t) {
            var a,
              i = r("getErrorSafe")(t);
            M(e, i);
            var l = w(i);
            return (
              (a = n.sendReporter) == null ||
                a.postFailure({
                  result: o("WAWebWamEnumMessageSendResultType")
                    .MESSAGE_SEND_RESULT_TYPE.ERROR_UNKNOWN,
                  isTerminal: !0,
                  qplFailReason: "unknown_error",
                  qplFailureErrorName: l,
                }),
              (n.sendReporter = null),
              {
                messageSendResult: o("WAWebSendMsgResultAction").SendMsgResult
                  .ERROR_UNKNOWN,
                failureReason: "unknown_error",
                failureErrorName: l,
              }
            );
          })
      );
    }
    function P(e) {
      e.id.fromMe &&
        e.isForwarded !== !0 &&
        e.forwardedFromWeb !== !0 &&
        e.isScheduledMsg !== !0 &&
        e.subtype !== o("WAWebCommonMsgSubtypeTypes").MsgSubtype.MessageEdit &&
        e.type !== o("WAWebMsgType").MSG_TYPE.MESSAGE_EDIT_ENCRYPTED &&
        e.type !== o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
        e.type !== o("WAWebMsgType").MSG_TYPE.REVOKED &&
        o("WAWebIsUserInitiatedOutgoingMsg").isUserInitiatedOutgoingMsg(e) &&
        o("WAWebMsgCollection").MsgCollection.trigger(
          "user_message_submitted",
          e.id.remote,
          e.t,
        );
    }
    function N(e, t) {
      o("WAWebChatTrust").shouldRecordTrustOnSend(e) &&
        (t.type === o("WAWebSendMsgTypes").SendMessageRecordType.Addon ||
          o("WAWebIsUserInitiatedOutgoingMsg").isUserInitiatedOutgoingMsg(
            t.data,
          )) &&
        r("WAWebSendNotSpamAction")(
          e,
          o("WAWebChatTrustReason").ChatTrustReason.UserSent,
        ).catch(r("WAWebNoop"));
    }
    function M(e, t) {
      var n = e.data;
      (o("WALogger").WARN(
        p ||
          (p = babelHelpers.taggedTemplateLiteralLoose([
            "model:msg:createRecord dropped msg: ",
            "",
          ])),
        n.id.toString(),
      ),
        e.type === "message"
          ? o("WALogger")
              .ERROR(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose(["Got error"])),
              )
              .catching(t)
              .tags("messaging")
              .sendLogs("send-msg-error")
          : o("WALogger")
              .ERROR(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose(["Got error"])),
              )
              .catching(t)
              .tags("messaging", "addons")
              .sendLogs("send-addon-error: " + n.type));
    }
    function w(e) {
      var t;
      return (t = b.get(r("getErrorSafe")(e).name)) != null ? t : "other_error";
    }
    async function A(e, t, n) {
      try {
        return await n();
      } catch (n) {
        throw (F(e, t), n);
      }
    }
    function F(e, t) {
      e.type !== o("WAWebSendMsgTypes").SendMessageRecordType.Message ||
        C.has(e) ||
        (C.add(e),
        o("WAWebSendMsgEvents").SendMsgEvents.trigger(
          "send_failed",
          e.data,
          t,
        ));
    }
    function O(e) {
      return (
        o("WAWebSilentProtocolMsg").isSilentProtocolMsg(e) ||
        o("WAWebSilentPaymentMsg").isSilentPaymentMsg(e)
      );
    }
    async function B(e, t) {
      var n;
      (e.isForwarded &&
        (n = o("WAWebMsgUtilsBridge").createMessageForwardMetric(e)),
        o("WAWebSendMsgEvents").SendMsgEvents.trigger("send_dispatch", e));
      try {
        var r = await y.load(),
          a = r.encryptAndSendMsg,
          i = await a(
            {
              type: o("WAWebSendMsgTypes").SendMessageRecordType.Message,
              data: e,
            },
            t,
          );
        if (
          (n && n.then(o("WAWebMsgUtilsBridge").logMessageMetric),
          o("WAWebSendMsgEvents").SendMsgEvents.trigger("send_ack", e, {
            errorCode: i.error,
            isAccepted: i.error == null,
          }),
          i.error != null)
        )
          throw new (o("WAWebHandleMsgError").MessageSentAckError)(i.error);
        return { t: parseInt(String(i.t), 10), count: i.count };
      } catch (t) {
        o("WALogger")
          .WARN(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "sendMsgRecord: send failure, msg: ",
                "",
              ])),
            e.id.toString(),
          )
          .tags("messaging");
        var l = { isSendFailure: !0 };
        throw (
          t instanceof o("WAWebHandleMsgError").AeaSendBlockedError ||
          t instanceof o("WAWebHandleMsgError").KeyChangedRecipientsError
            ? (l = babelHelpers.extends({}, l, {
                ack: o("WAWebAck").ACK.FAILED,
              }))
            : t instanceof o("WAWebHandleMsgError").MessageSentAckError &&
              ((l = babelHelpers.extends({}, l, {
                ack: o("WAWebAck").ACK.FAILED,
              })),
              t.ackErrorCode ===
                o("WAWebHandleMsgError").MessageSentAckErrorCode
                  .NewChatMessagesCapped &&
                ((l = babelHelpers.extends({}, l, {
                  errorCode:
                    o("WAWebErrorType").SendFailureErrorCode
                      .UserReachedMaxMonthlyLimitForNewMessages,
                })),
                o(
                  "WAWebIndividualNewChatMessageCappingLimitGatingUtils",
                ).isIndividualNewChatMessageCappingEnabled() &&
                  (await o(
                    "WAWebIndividualNewChatMessageCappingLimitUtils",
                  ).resetCappingStatus(
                    o("WAWebUserPrefsTypes").NewChatMessageCappingStatusType
                      .CAPPED,
                  ),
                  o("WAWebCmd").Cmd.newChatMessageCappingStateChange(),
                  new (o("WAWebMessageCappingWamEvent").MessageCappingWamEvent)(
                    {
                      messageCappingActionType: o(
                        "WAWebWamEnumMessageCappingActionType",
                      ).MESSAGE_CAPPING_ACTION_TYPE.API,
                      userActionTarget: "nack_received",
                      extraAttributes: JSON.stringify(
                        o(
                          "WAWebIndividualNewChatMessageCappingLimitUtils",
                        ).getCappingData() || {},
                      ),
                    },
                  ).commit()))),
          (o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebMessageStoreService").MessageStoreService,
              ).updateMessageTable
            : o("WAWebDBUpdateMessageTable").updateMessageTable)(e.id, l),
          e.set(l),
          o(
            "WAWebAddOnsUpdateSendStatesAction",
          ).updateAddOnSendStatesForMsgAction(e, l),
          t
        );
      }
    }
    ((l.sendMsgRecord = v), (l.sendAddonRecord = R));
  },
  98,
);
