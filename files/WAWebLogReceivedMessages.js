__d(
  "WAWebLogReceivedMessages",
  [
    "WALogger",
    "WAShiftTimer",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebAddonProcessMsgsUtils",
    "WAWebAfterReadUtils",
    "WAWebBackendApi",
    "WAWebChatThreadLogging",
    "WAWebChatThreadLoggingUtils",
    "WAWebCoexV2WamClassification",
    "WAWebDBMsgUtils",
    "WAWebDBProcessReplyMsgs",
    "WAWebExperienceIdWamFields",
    "WAWebGalaxyFlowWamLoggerUtils",
    "WAWebGatedMessageReceivedWamEvent",
    "WAWebLidMigrationUtils",
    "WAWebLogReceivedPaymentLinks",
    "WAWebLogReceivedPaymentRequests",
    "WAWebLogReceivedSignupConfirmations",
    "WAWebMessageReceiveFlow",
    "WAWebMessageReceiveWamEvent",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebMultiStepFormWamLogger",
    "WAWebOrderDetailsReceivedWamLogger",
    "WAWebPaymentInfoReceivedWamLogger",
    "WAWebQbmIncomingMessageLogger",
    "WAWebReceiveLoggingData",
    "WAWebSessionScopeWamUtils",
    "WAWebStickerPremiumStatus",
    "WAWebUprReceivedWamLogger",
    "WAWebUserUtils",
    "WAWebUsernameGatingUtils",
    "WAWebUsernameTypes",
    "WAWebWamAddressingModeUtils",
    "WAWebWamEnumChatGatedReason",
    "WAWebWamEnumChatOriginsType",
    "WAWebWamEnumMediaType",
    "WAWebWamEnumRevokeType",
    "WAWebWamGroupMetadataMetricUtils",
    "WAWebWamGroupMetricCache",
    "WAWebWamMessageUtils",
    "WAWebWamMsgUtils",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = "\u{1F49A}",
      c = 100,
      d = 1e3,
      m = 100,
      p = [],
      _ = new (o("WAShiftTimer").ShiftTimer)(L);
    async function f(e, t, n) {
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
                  stickerHasSound:
                    o("WAWebMsgGetters").getType(e) ===
                    o("WAWebMsgType").MSG_TYPE.STICKER
                      ? e.stickerAudio != null
                      : void 0,
                },
              ),
              T = o("WAWebWamMessageUtils").getVcardMsgWamData(e, "receive");
            if (T) {
              var D = T.lidOnlyVcardCount,
                x = T.pnAndLidVcardCount,
                $ = T.pnOnlyVcardCount;
              ((k.receivedPhoneNumberContactSize = $),
                (k.receivedUsernameContactSize = D),
                (k.receivedPhoneNumberWithUsernameContactSize = x));
            }
            d != null && (k.offlineCount = d);
            var P = o("WAWebExperienceIdWamFields").getExperienceIdsWamValue(
              o("WAWebExperienceIdWamFields").getExperienceIds(e),
            );
            if (
              (P != null && (k.experienceIds = P),
              !r.isGroup() && !r.isStatus())
            ) {
              var N,
                M =
                  (N = y.get(r.toJid())) == null ? void 0 : N.ephemeralDuration;
              (M != null && (k.senderDefaultDisappearingDuration = M),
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
            var w = e.afterReadDuration;
            w != null &&
              o("WAWebAfterReadUtils").isAfterReadEnabled() &&
              ((k.isAfterRead = w > 0), (k.afterReadDuration = w));
            var A = o("WAWebMsgGetters").getWamDisappearingModeInitiator(e);
            A != null && (k.disappearingChatInitiator = A);
            var F = o("WAWebMsgGetters").getWamDisappearingModeTrigger(e);
            F != null && (k.ephemeralityTriggerAction = F);
            var O = o("WAWebMsgGetters").getWamDisappearingModeInitiatedByMe(e);
            O != null && (k.ephemeralityInitiator = O);
            var B = o("WAWebWamMsgUtils").getWamAgentEngagementType(e);
            B != null && (k.agentEngagementType = B);
            var W = o(
                "WAWebCoexV2WamClassification",
              ).getRecvWamE2eClassification(
                e.senderWithDevice,
                e.senderWithDevice,
                e.metaFrom,
              ),
              q = W.e2eSenderType,
              U = I(e, r);
            (q != null && (k.e2eSenderType = q),
              U != null && (k.encryptionType = U));
            var V = await o(
              "WAWebWamGroupMetadataMetricUtils",
            ).getGroupTypeFromChatWid(r);
            if (
              (V != null && (k.typeOfGroup = V),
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
              var H = await o(
                  "WAWebWamGroupMetadataMetricUtils",
                ).isCagFromChatWid(r),
                G = o("WAWebMsgGetters").getIsReaction(e);
              H != null && G != null && (k.isLid = H && G);
              var z = await o("WAWebWamGroupMetricCache").getGroupMetrics(r);
              ((z == null ? void 0 : z.participantCount) != null &&
                (k.participantCount = z.participantCount),
                (z == null ? void 0 : z.deviceCount) != null &&
                  (k.deviceCount = z.deviceCount),
                (z == null ? void 0 : z.deviceSizeBucket) != null &&
                  (k.deviceSizeBucket = z.deviceSizeBucket));
            }
            (k.commit(),
              o("WAWebMessageReceiveFlow").observeMessageQueueWait(a, i, u));
          }
        }),
      );
    }
    function g(e, t) {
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
    function h(e) {
      return o("WAWebMsgGetters").getIsReaction(e)
        ? o("WAWebAddonProcessMsgsUtils").getParentMsgKey(e)
        : o("WAWebDBProcessReplyMsgs").createQuotedMsgKey(e);
    }
    async function y(e) {
      var t,
        n =
          (t = o("WAWebLidMigrationUtils").getAlternateMsgKey(e)) == null
            ? void 0
            : t.toString();
      if (n != null) return o("WAWebDBMsgUtils").getMsgByMsgKey(n);
    }
    async function C(e) {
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
      var r = h(e);
      if (r !== "missing-stanza-id") {
        var a = await o("WAWebDBMsgUtils").getMsgByMsgKey(r);
        if (
          (o("WAWebMsgGetters").getIsReply(e) && a == null && (a = await y(r)),
          a != null && o("WAWebMsgGetters").getIsGroupStatus(a))
        ) {
          var i = o("WAWebMsgGetters").getIsReply(e),
            l = o("WAWebMsgGetters").getIsReaction(e) && e.reactionText === u;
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
      var c = b(e);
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
          (c && e.subtype === "message_edit"),
        isExcludedModification: c,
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
    function b(e) {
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
    function v(e) {
      Promise.all(
        e
          .filter(
            o("WAWebChatThreadLoggingUtils").shouldIncrementMsgSendAndReceive,
          )
          .map(C),
      ).then(o("WAWebChatThreadLogging").handleActivitiesForChatThreadLogging);
    }
    function S(e) {
      e.filter(o("WAWebMsgGetters").getIsAuthenticationMessage).forEach(
        function (e) {
          o("WAWebBackendApi").frontendFireAndForget(
            "logOTPMessageReceivedActions",
            { msgData: e },
          );
        },
      );
    }
    function R(e) {
      var t;
      (p.push({
        params: e,
        msgProcessEndTsMillis:
          (t = e.msgProcessEndTsMillis) != null
            ? t
            : o("WATimeUtils").unixTimeMs(),
      }),
        e.offline == null || !r("gkx")("21649") || p.length >= m
          ? _.forceRunNow()
          : _.debounceAndCap(c, d));
    }
    function L() {
      var t = p.splice(0),
        n = t.flatMap(function (e) {
          var t = e.params;
          return t.msgs;
        });
      o("WAWebReceiveLoggingData")
        .getReceiveLoggingData(n)
        .then(function (e) {
          return Promise.all(
            [].concat(E(t, e), [
              g(n, e.contactData),
              v(n),
              S(n),
              o("WAWebLogReceivedPaymentLinks").logPaymentLinkMessageReceive(n),
              o(
                "WAWebGalaxyFlowWamLoggerUtils",
              ).logStructuredMessageReceivedWAMEvent(n),
              o(
                "WAWebOrderDetailsReceivedWamLogger",
              ).logOrderDetailsReceivedWAMEvent(n),
              o(
                "WAWebPaymentInfoReceivedWamLogger",
              ).logPaymentInfoReceivedWAMEvent(n),
              o("WAWebLogReceivedPaymentRequests").logPaymentRequestReceived(n),
              o("WAWebMultiStepFormWamLogger").logMultiStepFormsReceived(n),
              o("WAWebQbmIncomingMessageLogger").logQbmIncomingMessages(
                n,
                e.chatData,
              ),
              o(
                "WAWebLogReceivedSignupConfirmations",
              ).logSignupConfirmationReceived(n),
              o("WAWebUprReceivedWamLogger").logUprReceivedWAMEvent(n),
            ]),
          );
        })
        .catch(function (t) {
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "error logging received messages: ",
                "",
              ])),
            String(t),
          );
        });
    }
    function E(e, t) {
      var n = 0;
      return e.map(function (e) {
        var r = e.msgProcessEndTsMillis,
          o = e.params,
          a = t.chatData.slice(n, n + o.msgs.length);
        return (
          (n += o.msgs.length),
          f(o, r, babelHelpers.extends({}, t, { chatData: a }))
        );
      });
    }
    function k(e) {
      var t = e.arrivedOffline,
        n = e.chatWid,
        r = e.clientReceivedTsMillis,
        a = e.msgProcessStartTsMillis,
        i = e.offline,
        l = e.tsMillis;
      try {
        var u = new (o("WAWebMessageReceiveWamEvent").MessageReceiveWamEvent)({
          messageType:
            o("WAWebWamMsgUtils").getWamMessageTypeForScheduledMsg(n),
          messageMediaType: o("WAWebWamEnumMediaType").MEDIA_TYPE
            .CONDITIONAL_REVEAL,
          messageIsOffline: t,
          messageReceiveT0: 0,
          messageReceiveT1: 0,
          messageReceiveT2: 0,
        });
        (i != null && (u.offlineCount = i),
          r != null &&
            ((u.messageReceiveT0 = r - l),
            (u.messageReceiveT1 = o("WATimeUtils").unixTimeMs() - r),
            a != null && (u.messageQueueTime = a - r)),
          u.commit(),
          o("WAWebMessageReceiveFlow").observeMessageQueueWait(t, r, a));
      } catch (e) {
        o("WALogger").WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "error logging conditional-reveal message receive: ",
              "",
            ])),
          String(e),
        );
      }
    }
    function I(e, t) {
      var n;
      return (n = o("WAWebCoexV2WamClassification").getRecvWamE2eClassification(
        e.senderWithDevice,
        e.senderWithDevice,
        e.metaFrom,
      ).encryptionType) != null
        ? n
        : o("WAWebWamMsgUtils").getWamBotChatEncryptionType(t);
    }
    ((l.logReceivedMessagesInWAM = R),
      (l.logConditionalRevealMessageReceive = k));
  },
  98,
);
