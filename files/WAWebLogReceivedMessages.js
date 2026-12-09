__d(
  "WAWebLogReceivedMessages",
  [
    "WALogger",
    "WAShiftTimer",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebAddonProcessMsgsUtils",
    "WAWebAfterReadUtils",
    "WAWebApiBulkGetChats",
    "WAWebApiVerifiedBusinessName",
    "WAWebBackendApi",
    "WAWebBizAiPaymentRequestWamLogger",
    "WAWebBoolFunc",
    "WAWebChatThreadLogging",
    "WAWebChatThreadLoggingUtils",
    "WAWebCoexV2WamClassification",
    "WAWebDBMsgUtils",
    "WAWebDBProcessReplyMsgs",
    "WAWebEphemeralityResolver",
    "WAWebExperienceIdWamFields",
    "WAWebGalaxyFlowWamLoggerUtils",
    "WAWebGatedMessageReceivedWamEvent",
    "WAWebInAppSignupInfoStore",
    "WAWebInteractiveMessagesNativeFlowName",
    "WAWebLidAwareContactsDB",
    "WAWebLidMigrationUtils",
    "WAWebMessageReceiveWamEvent",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebMultiStepFormWamLogger",
    "WAWebOrderDetailsReceivedWamLogger",
    "WAWebPaymentInfoReceivedWamLogger",
    "WAWebPaymentLinkWamLogger",
    "WAWebPaymentRequestWamLogger",
    "WAWebQbmIncomingMessageLogger",
    "WAWebRuntimeEnvironmentUtils",
    "WAWebSessionScopeWamUtils",
    "WAWebSignupFlowLoggerLazy",
    "WAWebSignupQPLLogger",
    "WAWebStickerPremiumStatus",
    "WAWebUprReceivedWamLogger",
    "WAWebUserUtils",
    "WAWebUsernameGatingUtils",
    "WAWebUsernameTypes",
    "WAWebWamAddressingModeUtils",
    "WAWebWamBotProfile",
    "WAWebWamEnumChatGatedReason",
    "WAWebWamEnumChatOriginsType",
    "WAWebWamEnumMediaType",
    "WAWebWamEnumRevokeType",
    "WAWebWamGroupMetadataMetricUtils",
    "WAWebWamGroupMetricCache",
    "WAWebWamMessageUtils",
    "WAWebWamMsgUtils",
    "WAWebWidFactory",
    "WAWebWorkerSafeBackendApi",
    "getErrorSafe",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p = "\u{1F49A}",
      _ = 100,
      f = 1e3,
      g = 100,
      h = [],
      y = new (o("WAShiftTimer").ShiftTimer)(A);
    async function C(t) {
      await Promise.all(
        t.map(async function (t) {
          o("WAWebPaymentLinkWamLogger").shouldLogReceiverEvent(t) &&
            (await o("WAWebPaymentLinkWamLogger")
              .genLogReceiveEvent(
                { interaction_component: null, msg: t },
                t.matchedText,
              )
              .catch(function (t) {
                o("WALogger").WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "error logging payment link message receive: ",
                      "",
                    ])),
                  String(t),
                );
              }));
        }),
      );
    }
    async function b(e, t, n) {
      var r,
        a = e.arrivedOffline,
        i = e.clientReceivedTsMillis,
        l = e.isPq,
        s = e.localAddressingMode,
        u = e.msgProcessStartTsMillis,
        c = e.msgs,
        d = e.offline,
        m = e.oppositeHasUsername,
        p = e.serverAddressingMode,
        _ = e.sessionScope,
        f = e.tsMillis,
        g = n.botProfiles,
        h = n.chatData,
        y = n.contactData,
        C = n.meHasUsername,
        b = n.meHasUsernamePin,
        v =
          (r = y.get(o("WAWebUserUtils").getMeUserOrThrow().toJid())) == null
            ? void 0
            : r.ephemeralDuration;
      await Promise.all(
        c.map(async function (e, n) {
          var r = e.from;
          if (r != null) {
            var c = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE.OTHERS;
            r.isLid() &&
              (c = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE.LID_CTWA);
            var S = h[n];
            S != null &&
              S.lidOriginType &&
              (c =
                S.lidOriginType ===
                o("WAWebUsernameTypes").LidOriginType.PNH_CTWA
                  ? o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE.LID_CTWA
                  : S.lidOriginType ===
                      o("WAWebUsernameTypes").LidOriginType.GENERAL
                    ? o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE.OTHERS
                    : (function () {
                        throw Error(
                          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                            S.lidOriginType,
                        );
                      })());
            var R = await o(
                "WAWebChatThreadLoggingUtils",
              ).getOppositeVisibleIdentification(r),
              L = r.isGroup()
                ? e.from.isLid()
                : o("WAWebWamMsgUtils").msgIsLid(e, r),
              E = o("WAWebWamMsgUtils").getWamBotTypeWid(r, e.author),
              k = new (o("WAWebMessageReceiveWamEvent").MessageReceiveWamEvent)(
                {
                  messageType: o("WAWebWamMsgUtils").getWamMessageType(e),
                  messageMediaType: o("WAWebWamMsgUtils").getWamMediaType(e),
                  messageIsInternational:
                    o("WAWebMsgGetters").getIsInternational(e),
                  messageIsOffline: a,
                  isPq: l,
                  isViewOnce: !!e.isViewOnce,
                  isForwardedForward:
                    o("WAWebMsgGetters").getNumTimesForwarded(e) > 1,
                  isAReply: o("WAWebMsgGetters").getIsReply(e),
                  editType: o("WAWebMsgGetters").getWamEditType(e),
                  botType: o("WAWebWamMsgUtils").getWamBotType({
                    chatId: E,
                    bizBotType: e.bizBotType,
                    botProfile: g.get(E.toString()),
                  }),
                  isAComment:
                    o("WAWebMsgGetters").getType(e) ===
                    o("WAWebMsgType").MSG_TYPE.COMMENT,
                  hasUsername: C,
                  hasUsernamePin: b,
                  chatOrigins: c,
                  oppositeVisibleIdentification: R != null ? R : void 0,
                  isLid: L,
                  messageReceiveT0: 0,
                  messageReceiveT1: 0,
                  messageReceiveT2: 0,
                  sessionScope: o(
                    "WAWebSessionScopeWamUtils",
                  ).sessionScopeToWamType(_),
                  invisibleMessageCategory:
                    o("WAWebWamMsgUtils").getWamAiInvisibleMessageCategory(e),
                  botInteractionStage:
                    o("WAWebWamMsgUtils").getWamBotInteractionStage(e),
                },
              ),
              I = o("WAWebWamMessageUtils").getVcardMsgWamData(e, "receive");
            if (I) {
              var T = I.lidOnlyVcardCount,
                D = I.pnAndLidVcardCount,
                x = I.pnOnlyVcardCount;
              ((k.receivedPhoneNumberContactSize = x),
                (k.receivedUsernameContactSize = T),
                (k.receivedPhoneNumberWithUsernameContactSize = D));
            }
            d != null && (k.offlineCount = d);
            var $ = o("WAWebExperienceIdWamFields").getExperienceIdsWamValue(
              o("WAWebExperienceIdWamFields").getExperienceIds(e),
            );
            if (
              ($ != null && (k.experienceIds = $),
              !r.isGroup() && !r.isStatus())
            ) {
              var P,
                N =
                  (P = y.get(r.toJid())) == null ? void 0 : P.ephemeralDuration;
              (N != null && (k.senderDefaultDisappearingDuration = N),
                v != null && (k.receiverDefaultDisappearingDuration = v),
                (k.isLid = r.isLid()),
                m != null &&
                  o(
                    "WAWebUsernameGatingUtils",
                  ).usernameAdoptionAndEngagementMonitoringEnabled() &&
                  (k.oppositeHasUsername = m));
            }
            (o("WAWebMsgGetters").getIsRevoke(e) &&
              (k.revokeType =
                e.subtype === "admin_revoke" || e.subtype === "admin"
                  ? o("WAWebWamEnumRevokeType").REVOKE_TYPE.ADMIN
                  : o("WAWebWamEnumRevokeType").REVOKE_TYPE.SENDER),
              i != null &&
                ((k.messageReceiveT0 = i - f),
                (k.messageReceiveT1 = t - i),
                u != null && (k.messageQueueTime = u - i)),
              e.ephemeralDuration != null &&
                e.ephemeralDuration > 0 &&
                (k.ephemeralityDuration = e.ephemeralDuration));
            var M = e.afterReadDuration;
            M != null &&
              o("WAWebAfterReadUtils").isAfterReadEnabled() &&
              ((k.isAfterRead = M > 0), (k.afterReadDuration = M));
            var w = o("WAWebMsgGetters").getWamDisappearingModeInitiator(e);
            w != null && (k.disappearingChatInitiator = w);
            var A = o("WAWebMsgGetters").getWamDisappearingModeTrigger(e);
            A != null && (k.ephemeralityTriggerAction = A);
            var F = o("WAWebMsgGetters").getWamDisappearingModeInitiatedByMe(e);
            F != null && (k.ephemeralityInitiator = F);
            var O = o("WAWebWamMsgUtils").getWamAgentEngagementType(e);
            O != null && (k.agentEngagementType = O);
            var B = o(
                "WAWebCoexV2WamClassification",
              ).getRecvWamE2eClassification(
                e.senderWithDevice,
                e.senderWithDevice,
                e.metaFrom,
              ),
              W = B.e2eSenderType,
              q = B.encryptionType;
            (W != null && (k.e2eSenderType = W),
              q != null && (k.encryptionType = q));
            var U = await o(
              "WAWebWamGroupMetadataMetricUtils",
            ).getGroupTypeFromChatWid(r);
            if (
              (U != null && (k.typeOfGroup = U),
              p != null &&
                (k.serverAddressingMode = o(
                  "WAWebWamAddressingModeUtils",
                ).getWamAddressingModeFromString(p)),
              s != null &&
                (k.localAddressingMode = o(
                  "WAWebWamAddressingModeUtils",
                ).getWamAddressingModeFromString(s)),
              o("WAWebMsgGetters").getType(e) ===
                o("WAWebMsgType").MSG_TYPE.STICKER &&
                (k.stickerIsPremium =
                  e.stickerPremiumStatus ===
                  o("WAWebStickerPremiumStatus").StickerPremiumStatus.PREMIUM),
              r != null && r.isGroup())
            ) {
              var V = await o(
                  "WAWebWamGroupMetadataMetricUtils",
                ).isCagFromChatWid(r),
                H = o("WAWebMsgGetters").getIsReaction(e);
              V != null && H != null && (k.isLid = V && H);
              var G = await o("WAWebWamGroupMetricCache").getGroupMetrics(r);
              ((G == null ? void 0 : G.participantCount) != null &&
                (k.participantCount = G.participantCount),
                (G == null ? void 0 : G.deviceCount) != null &&
                  (k.deviceCount = G.deviceCount),
                (G == null ? void 0 : G.deviceSizeBucket) != null &&
                  (k.deviceSizeBucket = G.deviceSizeBucket));
            }
            k.commit();
          }
        }),
      );
    }
    async function v(e) {
      o("WALogger").LOG(
        s ||
          (s = babelHelpers.taggedTemplateLiteralLoose([
            "getContactData: for ",
            " msgs",
          ])),
        e.length,
      );
      var t = new Set(
        e
          .filter(function (e) {
            return e.id.remote.isUser();
          })
          .map(function (e) {
            return e.id.remote.toJid();
          }),
      );
      t.add(o("WAWebUserUtils").getMeUserOrThrow().toJid());
      var n = Array.from(t),
        a;
      return o("WAWebRuntimeEnvironmentUtils").isWorker()
        ? ((a = await r("WAWebLidAwareContactsDB").bulkGet(n)),
          new Map(
            a.map(function (e, t) {
              return [
                n[t],
                {
                  ephemeralDuration: o(
                    "WAWebEphemeralityResolver",
                  ).getEphemeralDurationForUser(e),
                  shouldBlockByCountry: o("WAWebBoolFunc").returnFalse,
                  shouldBlockByTos: o("WAWebBoolFunc").returnFalse,
                },
              ];
            }),
          ))
        : o("WAWebWorkerSafeBackendApi").workerSafeSendAndReceive(
            "getContactData",
            { ids: n.map(o("WAWebWidFactory").createWid) },
          );
    }
    async function S(e) {
      return o("WAWebApiBulkGetChats").bulkGetChats(
        e.map(function (e) {
          return e.from;
        }),
      );
    }
    async function R(e) {
      var t = new Map();
      for (var n of e)
        if (o("WAWebPaymentRequestWamLogger").isPaymentRequestMsg(n)) {
          var a = o("WAWebMsgGetters").getSender(n);
          a != null && t.set(a.toJid(), a);
        }
      var i = await Promise.all(
          Array.from(t, async function (e) {
            var t = e[0],
              n = e[1],
              a = await o("WAWebApiVerifiedBusinessName")
                .getVerifiedBusinessNameRecordLidAware(n)
                .catch(function (e) {
                  return (
                    o("WALogger")
                      .WARN(
                        u ||
                          (u = babelHelpers.taggedTemplateLiteralLoose([
                            "[WAM:PAYMENT_REQUEST] sender business lookup failed",
                          ])),
                      )
                      .catching(r("getErrorSafe")(e))
                      .sendLogs(
                        "payment-request-sender-business-lookup-failed",
                      ),
                    null
                  );
                });
            if (a == null) return null;
            var i = {
              isApi: a.isApi,
              isSmb: a.isSmb,
              storedPrivacyMode:
                a.privacyMode != null
                  ? o(
                      "WAWebApiVerifiedBusinessName",
                    ).convertPrivacyModeFromStorageType(a.privacyMode)
                  : null,
            };
            return [t, i];
          }),
        ),
        l = new Map(i.filter(Boolean)),
        s = [],
        c = [];
      for (var d of e) {
        var m;
        if (o("WAWebPaymentRequestWamLogger").isPaymentRequestMsg(d)) {
          var p =
              (m = o("WAWebMsgGetters").getSender(d)) == null
                ? void 0
                : m.toJid(),
            _ = p != null ? l.get(p) : null;
          o("WAWebBizAiPaymentRequestWamLogger").isBizAiPixPaymentRequest(d, _)
            ? s.push(d)
            : c.push(d);
        }
      }
      await Promise.all([
        o(
          "WAWebBizAiPaymentRequestWamLogger",
        ).logBizAiPaymentRequestReceivedWAMEvent(s),
        o("WAWebPaymentRequestWamLogger").logPaymentRequestReceivedWAMEvent(
          c,
          l,
        ),
      ]);
    }
    async function L(e) {
      var t = await Promise.all([
          E(e),
          S(e),
          v(e),
          o("WAWebChatThreadLoggingUtils").getMeHasUsername(),
          o("WAWebChatThreadLoggingUtils").getMeHasUsernamePin(),
        ]),
        n = t[0],
        r = t[1],
        a = t[2],
        i = t[3],
        l = t[4];
      return {
        botProfiles: n,
        chatData: r,
        contactData: a,
        meHasUsername: i,
        meHasUsernamePin: l,
      };
    }
    async function E(e) {
      var t = new Map();
      for (var n of e) {
        var r =
          n.from != null
            ? o("WAWebWamMsgUtils").getWamBotTypeWid(n.from, n.author)
            : null;
        r != null && r.isBot() && t.set(r.toString(), r);
      }
      return new Map(
        await Promise.all(
          Array.from(t, async function (e) {
            var t = e[0],
              n = e[1];
            return [t, await o("WAWebWamBotProfile").getWamBotProfile(n)];
          }),
        ),
      );
    }
    function k(e, t) {
      for (var n of e) {
        var r = t.get(n.id.remote.toJid());
        r &&
          !o("WAWebMsgGetters").getIsSentByMe(n) &&
          (r.shouldBlockByCountry()
            ? new (o(
                "WAWebGatedMessageReceivedWamEvent",
              ).GatedMessageReceivedWamEvent)({
                chatGatedReason: o("WAWebWamEnumChatGatedReason")
                  .CHAT_GATED_REASON.COUNTRY,
              }).commit()
            : r.shouldBlockByTos() &&
              new (o(
                "WAWebGatedMessageReceivedWamEvent",
              ).GatedMessageReceivedWamEvent)({
                chatGatedReason: o("WAWebWamEnumChatGatedReason")
                  .CHAT_GATED_REASON.TOS3,
              }).commit());
      }
    }
    function I(e) {
      return o("WAWebMsgGetters").getIsReaction(e)
        ? o("WAWebAddonProcessMsgsUtils").getParentMsgKey(e)
        : o("WAWebDBProcessReplyMsgs").createQuotedMsgKey(e);
    }
    async function T(e) {
      var t,
        n =
          (t = o("WAWebLidMigrationUtils").getAlternateMsgKey(e)) == null
            ? void 0
            : t.toString();
      if (n != null) return o("WAWebDBMsgUtils").getMsgByMsgKey(n);
    }
    async function D(e) {
      var t;
      if (
        o("WAWebMsgGetters").getType(e) === o("WAWebMsgType").MSG_TYPE.COMMENT
      ) {
        var n;
        return {
          activityType: "commentsReceived",
          ts: (n = e.t) != null ? n : o("WATimeUtils").unixTimeMs(),
          chatId: e.id.remote,
        };
      }
      var r = I(e);
      if (r !== "missing-stanza-id") {
        var a = await o("WAWebDBMsgUtils").getMsgByMsgKey(r);
        if (
          (o("WAWebMsgGetters").getIsReply(e) && a == null && (a = await T(r)),
          a != null && o("WAWebMsgGetters").getIsGroupStatus(a))
        ) {
          var i = o("WAWebMsgGetters").getIsReply(e),
            l = o("WAWebMsgGetters").getIsReaction(e) && e.reactionText === p;
          if (i || l) {
            var s = o("WAWebMsgGetters").getIsSentByMe(a);
            return {
              activityType: "groupStatusMsgReceive",
              chatId: e.id.remote,
              ts: e.t,
              isGroupStatusReplyOthersToOwn: i && s,
              isGroupStatusReplyOthersToOthers: i && !s,
              isGroupStatusLikeOthersToOwn: l && s,
              isGroupStatusLikeOthersToOthers: l && !s,
            };
          }
        }
      }
      var u = x(e);
      return {
        activityType: e.id.fromMe ? "msgSend" : "msgReceive",
        ts: e.t,
        chatId: e.id.remote,
        isViewOnce: e.isViewOnce === !0,
        isReaction: o("WAWebMsgGetters").getIsReaction(e),
        isForwarded: e.isForwarded === !0,
        isCommerceMessage: o("WAWebChatThreadLoggingUtils").isCommerceMessage(
          e,
        ),
        isReply: o("WAWebMsgGetters").getIsReply(e),
        isEdit:
          o("WAWebMsgGetters").getIsEditProtocolMsg(e) ||
          (u && e.subtype === "message_edit"),
        isExcludedModification: u,
        isBot:
          o("WAWebMsgGetters").getIsBotQuery(e) ||
          o("WAWebMsgGetters").getIsMetaBotResponse(e),
        isEventCreation: e.type === o("WAWebMsgType").MSG_TYPE.EVENT_CREATION,
        isEventResponse: e.type === o("WAWebMsgType").MSG_TYPE.EVENT_RESPONSE,
        isAfterRead: o("WAWebAfterReadUtils").isAfterReadEnabled()
          ? ((t = e.afterReadDuration) != null ? t : 0) > 0
          : void 0,
      };
    }
    function x(e) {
      return (
        !e.id.fromMe &&
        (e.subtype === "message_edit" ||
          o("WAWebMsgGetters").getIsRevoke(e) ||
          o("WAWebMsgGetters").getType(e) ===
            o("WAWebMsgType").MSG_TYPE.PIN_MESSAGE) &&
        o("WAWebABProps").getABPropConfigValue(
          "thread_interactions_received_excludes_edits_web_enabled",
        ) === !0
      );
    }
    function $(e) {
      var t = function () {
          if (
            a.type === o("WAWebMsgType").MSG_TYPE.INTERACTIVE &&
            a.nativeFlowName ===
              r("WAWebInteractiveMessagesNativeFlowName").INAPP_SIGNUP &&
            !a.id.fromMe
          ) {
            var e,
              t =
                (e = a.interactivePayload) == null ||
                (e = e.buttons) == null ||
                (e = e[0]) == null
                  ? void 0
                  : e.buttonParamsJson;
            if (t == null)
              return (
                o("WAWebSignupQPLLogger").confirmationMissingParams(),
                P(a),
                0
              );
            try {
              var n = JSON.parse(t),
                i = n.signup_id;
              if (i == null)
                return (
                  o("WAWebSignupQPLLogger").confirmationParseFailure(
                    "missing field 'signup_id'",
                  ),
                  P(a),
                  0
                );
              (o("WAWebSignupFlowLoggerLazy").logSignupOp({
                operation: o("WAWebSignupFlowLoggerLazy")
                  .SIGNUP_USER_JOURNEY_OPERATION.SIGNUP_CONFIRMATION_RECEIVED,
                signupId: String(i),
                businessWid: a.id.remote,
              }),
                o("WAWebSignupQPLLogger").confirmationSuccess(String(i)),
                o("WAWebInAppSignupInfoStore")
                  .stopPendingConfirmationTimer(String(i))
                  .then(function (e) {
                    e === "write_failed" &&
                      o("WALogger")
                        .ERROR(
                          c ||
                            (c = babelHelpers.taggedTemplateLiteralLoose([
                              "[signup:confirmation] timer stop failed signupId=",
                              "",
                            ])),
                          String(i),
                        )
                        .sendLogs("signup-stop-pending-confirmation-failed");
                  }));
            } catch (e) {
              (o("WAWebSignupQPLLogger").confirmationParseFailure(e), P(a));
            }
          }
        },
        n;
      for (var a of e) n = t();
    }
    function P(e) {
      o("WAWebSignupFlowLoggerLazy").logSignupOp({
        operation: o("WAWebSignupFlowLoggerLazy").SIGNUP_USER_JOURNEY_OPERATION
          .SIGNUP_CONFIRMATION_PARSE_FAILURE,
        signupId: "",
        businessWid: e.id.remote,
      });
    }
    function N(e) {
      Promise.all(
        e
          .filter(
            o("WAWebChatThreadLoggingUtils").shouldIncrementMsgSendAndReceive,
          )
          .map(D),
      ).then(o("WAWebChatThreadLogging").handleActivitiesForChatThreadLogging);
    }
    function M(e) {
      e.filter(o("WAWebMsgGetters").getIsAuthenticationMessage).forEach(
        function (e) {
          o("WAWebBackendApi").frontendFireAndForget(
            "logOTPMessageReceivedActions",
            { msgData: e },
          );
        },
      );
    }
    function w(e) {
      var t;
      (h.push({
        params: e,
        msgProcessEndTsMillis:
          (t = e.msgProcessEndTsMillis) != null
            ? t
            : o("WATimeUtils").unixTimeMs(),
      }),
        e.offline == null || !r("gkx")("21649") || h.length >= g
          ? y.forceRunNow()
          : y.debounceAndCap(_, f));
    }
    function A() {
      var e = h.splice(0),
        t = e.flatMap(function (e) {
          var t = e.params;
          return t.msgs;
        });
      L(t)
        .then(function (n) {
          return Promise.all(
            [].concat(F(e, n), [
              k(t, n.contactData),
              N(t),
              M(t),
              C(t),
              o(
                "WAWebGalaxyFlowWamLoggerUtils",
              ).logStructuredMessageReceivedWAMEvent(t),
              o(
                "WAWebOrderDetailsReceivedWamLogger",
              ).logOrderDetailsReceivedWAMEvent(t),
              o(
                "WAWebPaymentInfoReceivedWamLogger",
              ).logPaymentInfoReceivedWAMEvent(t),
              R(t),
              o("WAWebMultiStepFormWamLogger").logMultiStepFormsReceived(t),
              o("WAWebQbmIncomingMessageLogger").logQbmIncomingMessages(
                t,
                n.chatData,
              ),
              $(t),
              o("WAWebUprReceivedWamLogger").logUprReceivedWAMEvent(t),
            ]),
          );
        })
        .catch(function (e) {
          o("WALogger").WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "error logging received messages: ",
                "",
              ])),
            String(e),
          );
        });
    }
    function F(e, t) {
      var n = 0;
      return e.map(function (e) {
        var r = e.msgProcessEndTsMillis,
          o = e.params,
          a = t.chatData.slice(n, n + o.msgs.length);
        return (
          (n += o.msgs.length),
          b(o, r, babelHelpers.extends({}, t, { chatData: a }))
        );
      });
    }
    function O(e) {
      var t = e.arrivedOffline,
        n = e.chatWid,
        r = e.clientReceivedTsMillis,
        a = e.msgProcessStartTsMillis,
        i = e.offline,
        l = e.tsMillis;
      try {
        var s = new (o("WAWebMessageReceiveWamEvent").MessageReceiveWamEvent)({
          messageType:
            o("WAWebWamMsgUtils").getWamMessageTypeForScheduledMsg(n),
          messageMediaType: o("WAWebWamEnumMediaType").MEDIA_TYPE
            .CONDITIONAL_REVEAL,
          messageIsOffline: t,
          messageReceiveT0: 0,
          messageReceiveT1: 0,
          messageReceiveT2: 0,
        });
        (i != null && (s.offlineCount = i),
          r != null &&
            ((s.messageReceiveT0 = r - l),
            (s.messageReceiveT1 = o("WATimeUtils").unixTimeMs() - r),
            a != null && (s.messageQueueTime = a - r)),
          s.commit());
      } catch (e) {
        o("WALogger").WARN(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "error logging conditional-reveal message receive: ",
              "",
            ])),
          String(e),
        );
      }
    }
    ((l.logReceivedMessagesInWAM = w),
      (l.logConditionalRevealMessageReceive = O));
  },
  98,
);
