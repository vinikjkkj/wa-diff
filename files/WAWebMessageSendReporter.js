__d(
  "WAWebMessageSendReporter",
  [
    "MetaConfig",
    "Promise",
    "WALogger",
    "WAStartSendToSentQplFlow",
    "WAWebAfterReadUtils",
    "WAWebAppTracker",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebCoreActionsODS",
    "WAWebCoreActionsODSMsgGetters",
    "WAWebCoreActionsODSSyncd",
    "WAWebEditMessageSendWamEvent",
    "WAWebEphemeralityResolver",
    "WAWebMessageSendWamEvent",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebNewsletterGatingUtils",
    "WAWebPairedMediaTypeUtils",
    "WAWebPairedMediaTypeWamUtils",
    "WAWebRevokeMessageSendWamEvent",
    "WAWebSessionScopeWamUtils",
    "WAWebStickerPremiumStatus",
    "WAWebUsernameGatingUtils",
    "WAWebUsernameTypes",
    "WAWebWamAddressingModeUtils",
    "WAWebWamEnumChatOriginsType",
    "WAWebWamEnumEditType",
    "WAWebWamEnumEncryptionTypeCode",
    "WAWebWamEnumMediaType",
    "WAWebWamEnumMessageDistributionEnumType",
    "WAWebWamEnumMessageSendResultType",
    "WAWebWamEnumMessageSendRetrySource",
    "WAWebWamEnumMessageType",
    "WAWebWamEnumRevokeType",
    "WAWebWamGroupMetricUtils",
    "WAWebWamMessageUtils",
    "WAWebWamMsgUtils",
    "WAWebWamNumberToSizeBucket",
    "WAWebWid",
    "getErrorSafe",
    "justknobx",
    "nullthrows",
    "qpl",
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
      f = {
        createPostODSCountersFn: o("WAWebCoreActionsODSMsgGetters")
          .createPostODSCountersFn,
        createPostODSErrorCountersFn: o("WAWebCoreActionsODSMsgGetters")
          .createPostODSErrorCountersFn,
        logMCMigrationControl: o("WAWebCoreActionsODS").logMCMigrationControl,
        logMCMigrationTest: o("WAWebCoreActionsODS").logMCMigrationTest,
        logMCMigrationRegression: o("WAWebCoreActionsODSSyncd")
          .logMCMigrationRegression,
      },
      g = (function () {
        function t(t, n) {
          var a, i, l, m;
          ((this.$3 = !1),
            (this.$4 = !1),
            (this.$5 = !1),
            (this.$6 = o("WAWebWamEnumMediaType").MEDIA_TYPE.NONE),
            (this.$10 = !1),
            (this.$11 = null),
            (this.$12 = null),
            (this.$1 = t.to),
            S(t.type) &&
              (n == null ? void 0 : n.isResend) !== !0 &&
              (n == null ? void 0 : n.retrySource) == null &&
              (this.$9 = o("WAStartSendToSentQplFlow").startSendToSentQplFlow({
                chatType: b(t.to),
                event: r("qpl")._(891433801, "3599"),
                messageType: v(t.type, t.isGif),
              })));
          var p = !!t.caption;
          t.type === o("WAWebMsgType").MSG_TYPE.DOCUMENT &&
            (p = o("WAWebMsgGetters").getIsCaptionByUser(t));
          var _ = (a = n == null ? void 0 : n.odsDeps) != null ? a : f,
            g = n == null ? void 0 : n.frontendDeps;
          this.$12 = n == null ? void 0 : n.retrySource;
          var h = n == null ? void 0 : n.messageKeyHash;
          (h != null ? (this.$11 = h) : this.$13(t, g),
            (this.$7 = _.createPostODSCountersFn(t)),
            (this.$8 = _.createPostODSErrorCountersFn(t)));
          var E = r("MetaConfig")._("434"),
            k = 0;
          (E === 2
            ? (_.logMCMigrationTest(), (k = 75e-7))
            : E === 1 && (_.logMCMigrationControl(), (k = 15e-7)),
            _.logMCMigrationRegression(E, k));
          var I = this.$1,
            T = o("WAWebWamMsgUtils").getWamBotTypeWid(I, t.invokedBotWid);
          ((this.$2 = new (o("WAWebMessageSendWamEvent").MessageSendWamEvent)(
            babelHelpers.extends(
              {
                messageType: o("WAWebWamMsgUtils").getWamMessageType(t),
                messageMediaType: o("WAWebWamMsgUtils").getWamMediaType(t),
                pairedMediaType: o(
                  "WAWebPairedMediaTypeWamUtils",
                ).pairedMediaTypeToWam(C(t)),
                mediaCaptionPresent: p,
                fastForwardEnabled: !0,
                messageIsFanout: !0,
                messageIsForward: !!t.isForwarded,
                messageIsRevoke: !!o("WAWebMsgGetters").getIsRevoke(t),
                isViewOnce: !!t.isViewOnce,
                isScheduled: !!o("WAWebMsgGetters").getIsScheduledMsg(t),
                isAReply: o("WAWebMsgGetters").getIsReply(t),
                e2eBackfill: !!(n != null && n.isResend),
                messageDistributionType: o(
                  "WAWebWamEnumMessageDistributionEnumType",
                ).MESSAGE_DISTRIBUTION_ENUM_TYPE.REGULAR_MESSAGE,
                editType: o("WAWebMsgGetters").getWamEditType(t),
                botType: o("WAWebWamMsgUtils").getWamBotType({
                  chatId: T,
                  bizBotType: t.bizBotType,
                  botProfile:
                    n == null ||
                    (i = n.frontendDeps) == null ||
                    i.getWamBotProfile == null
                      ? void 0
                      : i.getWamBotProfile(T),
                }),
                isAComment:
                  o("WAWebMsgGetters").getType(t) ===
                  o("WAWebMsgType").MSG_TYPE.COMMENT,
                messageIsInvisible:
                  o("WAWebWamMsgUtils").isWamInvisibleMessage(t),
                messageSendRetrySource:
                  (l = n == null ? void 0 : n.retrySource) != null ? l : void 0,
              },
              y(t, n),
            ),
          )),
            this.$14());
          var D = o("WAWebMsgGetters").getIsGroupMsg(t),
            x = o("WAWebMsgGetters").getIsNewsletterMsg(t),
            $ = t.to.isStatus(),
            P = g != null ? g : {},
            N = P.ChatCollection,
            M = P.ContactCollection,
            w = M == null ? void 0 : M.getMeContact(),
            A = I.isRegularUser() ? (M == null ? void 0 : M.get(I)) : null;
          if (
            ((this.$2.hasUsername = o("WAWebUsernameTypes").isPresentUsername(
              w == null ? void 0 : w.username,
            )),
            (this.$2.hasUsernamePin =
              (w == null ? void 0 : w.usernameKey) != null),
            A)
          ) {
            var F = g == null ? void 0 : g.getFormattedUserAndType(A).type;
            (F && (this.$2.oppositeVisibleIdentification = F),
              A.isHosted === !0 &&
                (this.$2.encryptionType = o(
                  "WAWebWamEnumEncryptionTypeCode",
                ).ENCRYPTION_TYPE_CODE.COEX));
          }
          var O = o("WAWebWamMessageUtils").getVcardMsgWamData(t, "send");
          if (O) {
            var B = O.lidOnlyVcardCount,
              W = O.pnAndLidVcardCount,
              q = O.pnOnlyVcardCount;
            ((this.$2.sharedPhoneNumberContactSize = q),
              (this.$2.sharedUsernameContactSize = B),
              (this.$2.sharedPhoneNumberWithUsernameContactSize = W));
          }
          var U,
            V =
              (m = N == null ? void 0 : N.get(I)) != null
                ? m
                : {
                    lidOriginType:
                      o("WAWebUsernameTypes").LidOriginType.GENERAL,
                  };
          if (V != null && V.lidOriginType)
            switch (V == null ? void 0 : V.lidOriginType) {
              case o("WAWebUsernameTypes").LidOriginType.PNH_CTWA:
                U = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE.LID_CTWA;
                break;
              case o("WAWebUsernameTypes").LidOriginType.GENERAL:
                U = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE.OTHERS;
                break;
            }
          else
            this.$1.isLid()
              ? (U = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE
                  .LID_CTWA)
              : (U = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE.OTHERS);
          (U && (this.$2.chatOrigins = U),
            t.ephemeralDuration != null &&
              (this.$2.ephemeralityDuration = t.ephemeralDuration));
          var H = t.afterReadDuration;
          H != null &&
            o("WAWebAfterReadUtils").isAfterReadEnabled() &&
            ((this.$2.isAfterRead = H > 0), (this.$2.afterReadDuration = H));
          var G = o("WAWebMsgGetters").getWamDisappearingModeTrigger(t);
          G != null && (this.$2.ephemeralityTriggerAction = G);
          var z = o("WAWebMsgGetters").getWamDisappearingModeInitiatedByMe(t);
          z != null && (this.$2.ephemeralityInitiator = z);
          var j = R();
          if (!D && !x && !$) {
            ((this.$2.isLid = I.isLid()),
              L(j, function () {
                o("WALogger").LOG(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "MessageSendReporter constructor before get ephemeral for me",
                    ])),
                );
              }));
            var K = o("WAWebEphemeralityResolver").getEphemeralDurationForUser(
              M == null ? void 0 : M.getMeContact(),
            );
            (L(j, function () {
              o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "MessageSendReporter constructor after get ephemeral for me",
                  ])),
              );
            }),
              K != null && (this.$2.senderDefaultDisappearingDuration = K),
              L(j, function () {
                o("WALogger").LOG(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "MessageSendReporter constructor before get ephemeral for wid",
                    ])),
                );
              }));
            var Q = o("WAWebEphemeralityResolver").getEphemeralDurationForUser(
              M == null ? void 0 : M.get(I),
            );
            (L(j, function () {
              o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "MessageSendReporter constructor after get ephemeral for wid",
                  ])),
              );
            }),
              Q != null && (this.$2.receiverDefaultDisappearingDuration = Q));
          }
          if (o("WAWebMsgGetters").getIsRevoke(t)) {
            this.$2.revokeType =
              t.subtype === "admin_revoke" || t.subtype === "admin"
                ? o("WAWebWamEnumRevokeType").REVOKE_TYPE.ADMIN
                : o("WAWebWamEnumRevokeType").REVOKE_TYPE.SENDER;
            var X = o("WAWebMsgGetters").getRevokeDuration(t);
            X != null && (this.$2.revokeDuration = X);
          }
          if (o("WAWebMsgGetters").getIsEditProtocolMsg(t)) {
            var Y = r("nullthrows")(
              n == null ? void 0 : n.originalMessage,
              "edit protocol msg must have an original msg",
            );
            ((this.$2.editDuration =
              o("WAWebMsgGetters").getT(t) - o("WAWebMsgGetters").getT(Y)),
              (this.$6 = o("WAWebWamMsgUtils").getWamMediaType(Y)));
          }
          var J = o("WAWebMsgGetters").getWamDisappearingModeInitiator(t);
          J != null && (this.$2.disappearingChatInitiator = J);
          var Z = o("WAWebWamMsgUtils").getWamAgentEngagementType(t);
          if ((Z != null && (this.$2.agentEngagementType = Z), D)) {
            var ee;
            ((this.$2.isLid = !!(
              !(n == null || (ee = n.groupData) == null) &&
              ee.isLidAddressingMode
            )),
              (n == null ? void 0 : n.groupData) != null &&
                this.setGroupData(n.groupData));
          }
          ($ && (this.$2.isLid = !0),
            x &&
              o("WAWebNewsletterGatingUtils").isWamoSubLoggingEnabled() &&
              (this.$2.isPremium = !!t.isWamoSub),
            o("WAWebMsgGetters").getType(t) ===
              o("WAWebMsgType").MSG_TYPE.STICKER &&
              (this.$2.stickerIsPremium =
                t.stickerPremiumStatus ===
                o("WAWebStickerPremiumStatus").StickerPremiumStatus.PREMIUM),
            L(j, function () {
              o("WALogger").LOG(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "MessageSendReporter constructor done",
                  ])),
              );
            }));
        }
        var a = t.prototype;
        return (
          (a.setDeviceCount = function (t) {
            ((this.$2.deviceCount = o("WAWebWamGroupMetricUtils").capCount(t)),
              (this.$2.deviceSizeBucket = r("WAWebWamNumberToSizeBucket")(t)));
          }),
          (a.setParticipantCount = function (t) {
            this.$2.participantCount = t;
          }),
          (a.setGroupData = function (t) {
            var e = o(
              "WAWebWamAddressingModeUtils",
            ).getAddressingModeMetricsFromGroupMetadata(t);
            (e != null && (this.$2.localAddressingMode = e),
              t.wamTypeOfGroup != null &&
                (this.$2.typeOfGroup = t.wamTypeOfGroup),
              t.participantCount != null &&
                (this.$2.participantCount = t.participantCount),
              t.deviceCount != null && (this.$2.deviceCount = t.deviceCount),
              t.deviceSizeBucket != null &&
                (this.$2.deviceSizeBucket = t.deviceSizeBucket),
              this.$14(t));
          }),
          (a.$14 = function (t) {
            var e = o("WAWebWamMsgUtils").getWamBotChatEncryptionType(
              this.$1,
              t,
            );
            e != null && (this.$2.encryptionType = e);
          }),
          (a.setMessageDistributionType = function (t) {
            this.$2.messageDistributionType = t;
          }),
          (a.setMessageIsFirstUserMessage = function (t) {
            this.$2.messageIsFirstUserMessage = t;
          }),
          (a.isManualRetry = function () {
            return (
              this.$12 ===
              o("WAWebWamEnumMessageSendRetrySource").MESSAGE_SEND_RETRY_SOURCE
                .MANUAL
            );
          }),
          (a.isPosted = function () {
            return this.$3;
          }),
          (a.getMessageKeyHash = function () {
            return this.$11;
          }),
          (a.$13 = function (t, a) {
            var e = this,
              i = a == null ? void 0 : a.getMessageKeyHash;
            if (i != null) {
              var l = t.id.toString();
              (_ || (_ = n("Promise")))
                .resolve()
                .then(function () {
                  return i(l);
                })
                .then(
                  function (t) {
                    e.$11 = t != null ? t : null;
                  },
                  function (e) {
                    o("WALogger")
                      .WARN(
                        m ||
                          (m = babelHelpers.taggedTemplateLiteralLoose([
                            "[message-send] message key hash failed",
                          ])),
                      )
                      .catching(r("getErrorSafe")(e))
                      .sendLogs("message-send-key-hash-failed");
                  },
                );
            }
          }),
          (a.setMediaUploadError = function (t) {
            this.$2.mediaUploadError = t;
          }),
          (a.setIsPq = function (t) {
            t === !0 && (this.$2.isPq = !0);
          }),
          (a.setCoexV2SendMode = function (t) {
            this.$2.encryptionType = t
              ? o("WAWebWamEnumEncryptionTypeCode").ENCRYPTION_TYPE_CODE
                  .SELF_COEX_V2
              : o("WAWebWamEnumEncryptionTypeCode").ENCRYPTION_TYPE_CODE
                  .COEX_V2;
          }),
          (a.setSessionScope = function (t) {
            var e = o("WAWebSessionScopeWamUtils").sessionScopeToWamType(t);
            e != null && (this.$2.sessionScope = e);
          }),
          (a.setOppositeHasUsername = function (t) {
            o(
              "WAWebUsernameGatingUtils",
            ).usernameAdoptionAndEngagementMonitoringEnabled() &&
              (this.$2.oppositeHasUsername = t);
          }),
          (a.setIsBotDeviceDropped = function (t) {
            this.$4 = t === !0;
          }),
          (a.postSuccess = function () {
            (o("WAWebAppTracker").AppTracker.stop(
              o("WAWebAppTracker").AppTrackerType.SendMessage,
            ),
              (this.$2.messageSendResult = this.$4
                ? o("WAWebWamEnumMessageSendResultType")
                    .MESSAGE_SEND_RESULT_TYPE.ERROR_E2EE
                : o("WAWebWamEnumMessageSendResultType")
                    .MESSAGE_SEND_RESULT_TYPE.OK),
              (this.$2.messageSendResultIsTerminal = this.$4),
              this.$4 && (this.$2.weight = 0),
              this.$15(),
              this.$7(),
              this.$16());
          }),
          (a.postFailure = function (t) {
            var e = t.isTerminal,
              n = t.qplFailReason,
              r = t.qplFailureErrorName,
              a = t.result;
            (o("WAWebAppTracker").AppTracker.stop(
              o("WAWebAppTracker").AppTrackerType.SendMessage,
            ),
              (this.$2.messageSendResult = a),
              (this.$2.messageSendResultIsTerminal = e),
              (this.$5 = e),
              (this.$2.weight = 0),
              this.$15(),
              this.$8(a, e),
              this.$17(a, n, r));
          }),
          (a.$16 = function () {
            var e = this.$9;
            e == null ||
              this.$10 ||
              ((this.$10 = !0),
              e.addPoint(
                o(
                  "WAStartSendToSentQplFlow",
                ).SendToSentPoint.ServerAckSent.valueOf(),
              ),
              e.endSuccess());
          }),
          (a.$17 = function (t, n, r) {
            var e = this.$9;
            e == null ||
              this.$10 ||
              ((this.$10 = !0),
              e.endFail(n != null ? n : "", {
                string: babelHelpers.extends(
                  { messageSendResult: String(t) },
                  r != null ? { failureErrorName: r } : null,
                ),
              }));
          }),
          (a.$15 = function () {
            if (this.$3) {
              o("WALogger").WARN(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "[MessageSendReporter] skip post, already posted",
                  ])),
              );
              return;
            }
            ((this.$3 = !0),
              this.$11 != null && (this.$2.messageKeyHash = this.$11),
              this.$2.markMessageSendT(),
              this.$2.messageSendT != null &&
                o("WAWebAppTracker").attachWAMAppContext(
                  this.$2,
                  this.$2.messageSendT,
                ),
              this.$2.commit(),
              h(this.$2, this.$5, this.$6));
          }),
          t
        );
      })();
    function h(e, t, n) {
      (n === void 0 && (n = o("WAWebWamEnumMediaType").MEDIA_TYPE.NONE),
        e.messageIsRevoke &&
          e.messageType !== o("WAWebWamEnumMessageType").MESSAGE_TYPE.STATUS &&
          new (o("WAWebRevokeMessageSendWamEvent").RevokeMessageSendWamEvent)({
            messageSendResultIsTerminal: t,
            messageType: e.messageType,
            resendCount: e.resendCount,
            retryCount: e.retryCount,
            revokeDuration: e.revokeDuration,
            revokeType: e.revokeType,
          }).commit(),
        e.editType !== o("WAWebWamEnumEditType").EDIT_TYPE.NOT_EDITED &&
          new (o("WAWebEditMessageSendWamEvent").EditMessageSendWamEvent)({
            messageSendResultIsTerminal: t,
            messageType: e.messageType,
            resendCount: e.resendCount,
            retryCount: e.retryCount,
            editType: e.editType,
            editDuration: e.editDuration,
            typeOfGroup: e.typeOfGroup,
            mediaType: n,
          }).commit());
    }
    function y(e, t) {
      return (t == null ? void 0 : t.isResend) !== !0 ||
        o("WAWebMsgGetters").getSubtype(e) !==
          o("WAWebCommonMsgSubtypeTypes").MsgSubtype.ScheduledMessageUnschedule
        ? null
        : {
            isScheduled: !0,
            messageIsRevoke: !0,
            revokeType: o("WAWebWamEnumRevokeType").REVOKE_TYPE.SENDER,
            editType: o("WAWebWamEnumEditType").EDIT_TYPE.SENDER_REVOKE,
          };
    }
    function C(e) {
      return e.type === o("WAWebMsgType").MSG_TYPE.IMAGE
        ? o("WAWebPairedMediaTypeUtils").getPairedMediaTypeForMsgType({
            msgType: e.type,
            pairedMediaType: e.pairedMediaType,
          })
        : void 0;
    }
    function b(e) {
      return r("WAWebWid").isStatus(e)
        ? o("WAStartSendToSentQplFlow").SendToSentChatType.Status
        : r("WAWebWid").isNewsletter(e)
          ? o("WAStartSendToSentQplFlow").SendToSentChatType.Channel
          : r("WAWebWid").isGroup(e)
            ? o("WAStartSendToSentQplFlow").SendToSentChatType.Group
            : r("WAWebWid").isBroadcast(e)
              ? o("WAStartSendToSentQplFlow").SendToSentChatType.Broadcast
              : o("WAStartSendToSentQplFlow").SendToSentChatType.Individual;
    }
    function v(e, t) {
      return e === o("WAWebMsgType").MSG_TYPE.IMAGE
        ? o("WAStartSendToSentQplFlow").SendToSentMessageType.Image
        : e === o("WAWebMsgType").MSG_TYPE.VIDEO
          ? t === !0
            ? o("WAStartSendToSentQplFlow").SendToSentMessageType.Gif
            : o("WAStartSendToSentQplFlow").SendToSentMessageType.Video
          : e === o("WAWebMsgType").MSG_TYPE.AUDIO
            ? o("WAStartSendToSentQplFlow").SendToSentMessageType.Audio
            : e === o("WAWebMsgType").MSG_TYPE.PTT
              ? o("WAStartSendToSentQplFlow").SendToSentMessageType.Ptt
              : e === o("WAWebMsgType").MSG_TYPE.DOCUMENT
                ? o("WAStartSendToSentQplFlow").SendToSentMessageType.Document
                : e === o("WAWebMsgType").MSG_TYPE.STICKER
                  ? o("WAStartSendToSentQplFlow").SendToSentMessageType.Sticker
                  : e === o("WAWebMsgType").MSG_TYPE.CHAT
                    ? o("WAStartSendToSentQplFlow").SendToSentMessageType.Text
                    : o("WAStartSendToSentQplFlow").SendToSentMessageType
                        .Unknown;
    }
    function S(e) {
      return (
        e === o("WAWebMsgType").MSG_TYPE.IMAGE ||
        e === o("WAWebMsgType").MSG_TYPE.VIDEO ||
        e === o("WAWebMsgType").MSG_TYPE.AUDIO ||
        e === o("WAWebMsgType").MSG_TYPE.PTT ||
        e === o("WAWebMsgType").MSG_TYPE.DOCUMENT ||
        e === o("WAWebMsgType").MSG_TYPE.STICKER
      );
    }
    function R() {
      try {
        return r("justknobx")._("8692");
      } catch (e) {
        return !1;
      }
    }
    function L(e, t) {
      e || t();
    }
    ((l.MessageSendReporter = g), (l.postRelatedMessageSendEvents = h));
  },
  98,
);
