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
    "WAWebMainThreadAnrStats",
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
    "WAWebWamEnumAgentEngagementEnumType",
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
    "nullthrows",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = {
        createPostODSCountersFn: o("WAWebCoreActionsODSMsgGetters")
          .createPostODSCountersFn,
        createPostODSErrorCountersFn: o("WAWebCoreActionsODSMsgGetters")
          .createPostODSErrorCountersFn,
        logMCMigrationControl: o("WAWebCoreActionsODS").logMCMigrationControl,
        logMCMigrationTest: o("WAWebCoreActionsODS").logMCMigrationTest,
        logMCMigrationRegression: o("WAWebCoreActionsODSSyncd")
          .logMCMigrationRegression,
      },
      m = (function () {
        function t(e, t) {
          var n, a, i, l;
          ((this.$3 = !1),
            (this.$4 = !1),
            (this.$5 = !1),
            (this.$6 = o("WAWebWamEnumMediaType").MEDIA_TYPE.NONE),
            (this.$10 = !1),
            (this.$11 = null),
            (this.$12 = null),
            (this.$1 = e.to),
            C(e.type) &&
              (t == null ? void 0 : t.isResend) !== !0 &&
              (t == null ? void 0 : t.retrySource) == null &&
              (this.$9 = o("WAStartSendToSentQplFlow").startSendToSentQplFlow({
                chatType: h(e.to),
                event: r("qpl")._(891433801, "3599"),
                messageType: y(e.type, e.isGif),
              })));
          var s = !!e.caption;
          e.type === o("WAWebMsgType").MSG_TYPE.DOCUMENT &&
            (s = o("WAWebMsgGetters").getIsCaptionByUser(e));
          var u = (n = t == null ? void 0 : t.odsDeps) != null ? n : d,
            c = t == null ? void 0 : t.frontendDeps;
          this.$12 = t == null ? void 0 : t.retrySource;
          var m = t == null ? void 0 : t.messageKeyHash;
          (m != null ? (this.$11 = m) : this.$13(e, c),
            (this.$7 = u.createPostODSCountersFn(e)),
            (this.$8 = u.createPostODSErrorCountersFn(e)));
          var p = r("MetaConfig")._("434"),
            g = 0;
          (p === 2
            ? (u.logMCMigrationTest(), (g = 75e-7))
            : p === 1 && (u.logMCMigrationControl(), (g = 15e-7)),
            u.logMCMigrationRegression(p, g));
          var b = this.$1,
            v = o("WAWebWamMsgUtils").getWamBotTypeWid(b, e.invokedBotWid);
          ((this.$2 = new (o("WAWebMessageSendWamEvent").MessageSendWamEvent)(
            babelHelpers.extends(
              {
                messageType: o("WAWebWamMsgUtils").getWamMessageType(e),
                messageMediaType: o("WAWebWamMsgUtils").getWamMediaType(e),
                pairedMediaType: o(
                  "WAWebPairedMediaTypeWamUtils",
                ).pairedMediaTypeToWam(f(e)),
                mediaCaptionPresent: s,
                fastForwardEnabled: !0,
                messageIsFanout: !0,
                messageIsForward: !!e.isForwarded,
                messageIsRevoke: !!o("WAWebMsgGetters").getIsRevoke(e),
                isViewOnce: !!e.isViewOnce,
                isScheduled: !!o("WAWebMsgGetters").getIsScheduledMsg(e),
                isAReply: o("WAWebMsgGetters").getIsReply(e),
                e2eBackfill: !!(t != null && t.isResend),
                messageDistributionType: o(
                  "WAWebWamEnumMessageDistributionEnumType",
                ).MESSAGE_DISTRIBUTION_ENUM_TYPE.REGULAR_MESSAGE,
                editType: o("WAWebMsgGetters").getWamEditType(e),
                botType: o("WAWebWamMsgUtils").getWamBotType({
                  chatId: v,
                  bizBotType: e.bizBotType,
                  botProfile:
                    t == null ||
                    (a = t.frontendDeps) == null ||
                    a.getWamBotProfile == null
                      ? void 0
                      : a.getWamBotProfile(v),
                }),
                isAComment:
                  o("WAWebMsgGetters").getType(e) ===
                  o("WAWebMsgType").MSG_TYPE.COMMENT,
                messageIsInvisible:
                  o("WAWebWamMsgUtils").isWamInvisibleMessage(e),
                messageSendRetrySource:
                  (i = t == null ? void 0 : t.retrySource) != null ? i : void 0,
              },
              _(e, t),
            ),
          )),
            this.$14());
          var S = o("WAWebMsgGetters").getIsGroupMsg(e),
            R = o("WAWebMsgGetters").getIsNewsletterMsg(e),
            L = e.to.isStatus(),
            E = c != null ? c : {},
            k = E.ChatCollection,
            I = E.ContactCollection,
            T = I == null ? void 0 : I.getMeContact(),
            D = b.isRegularUser() ? (I == null ? void 0 : I.get(b)) : null;
          if (
            ((this.$2.hasUsername = o("WAWebUsernameTypes").isPresentUsername(
              T == null ? void 0 : T.username,
            )),
            (this.$2.hasUsernamePin =
              (T == null ? void 0 : T.usernameKey) != null),
            D)
          ) {
            var x = c == null ? void 0 : c.getFormattedUserAndType(D).type;
            (x && (this.$2.oppositeVisibleIdentification = x),
              D.isHosted === !0 &&
                (this.$2.encryptionType = o(
                  "WAWebWamEnumEncryptionTypeCode",
                ).ENCRYPTION_TYPE_CODE.COEX));
          }
          var $ = o("WAWebWamMessageUtils").getVcardMsgWamData(e, "send");
          if ($) {
            var P = $.lidOnlyVcardCount,
              N = $.pnAndLidVcardCount,
              M = $.pnOnlyVcardCount;
            ((this.$2.sharedPhoneNumberContactSize = M),
              (this.$2.sharedUsernameContactSize = P),
              (this.$2.sharedPhoneNumberWithUsernameContactSize = N));
          }
          var w,
            A =
              (l = k == null ? void 0 : k.get(b)) != null
                ? l
                : {
                    lidOriginType:
                      o("WAWebUsernameTypes").LidOriginType.GENERAL,
                  };
          if (A != null && A.lidOriginType)
            switch (A == null ? void 0 : A.lidOriginType) {
              case o("WAWebUsernameTypes").LidOriginType.PNH_CTWA:
                w = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE.LID_CTWA;
                break;
              case o("WAWebUsernameTypes").LidOriginType.GENERAL:
                w = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE.OTHERS;
                break;
            }
          else
            this.$1.isLid()
              ? (w = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE
                  .LID_CTWA)
              : (w = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE.OTHERS);
          (w && (this.$2.chatOrigins = w),
            e.ephemeralDuration != null &&
              (this.$2.ephemeralityDuration = e.ephemeralDuration));
          var F = e.afterReadDuration;
          F != null &&
            o("WAWebAfterReadUtils").isAfterReadEnabled() &&
            ((this.$2.isAfterRead = F > 0), (this.$2.afterReadDuration = F));
          var O = o("WAWebMsgGetters").getWamDisappearingModeTrigger(e);
          O != null && (this.$2.ephemeralityTriggerAction = O);
          var B = o("WAWebMsgGetters").getWamDisappearingModeInitiatedByMe(e);
          if (
            (B != null && (this.$2.ephemeralityInitiator = B), !S && !R && !L)
          ) {
            this.$2.isLid = b.isLid();
            var W = o("WAWebEphemeralityResolver").getEphemeralDurationForUser(
              I == null ? void 0 : I.getMeContact(),
            );
            W != null && (this.$2.senderDefaultDisappearingDuration = W);
            var q = o("WAWebEphemeralityResolver").getEphemeralDurationForUser(
              I == null ? void 0 : I.get(b),
            );
            q != null && (this.$2.receiverDefaultDisappearingDuration = q);
          }
          if (o("WAWebMsgGetters").getIsRevoke(e)) {
            this.$2.revokeType =
              e.subtype === "admin_revoke" || e.subtype === "admin"
                ? o("WAWebWamEnumRevokeType").REVOKE_TYPE.ADMIN
                : o("WAWebWamEnumRevokeType").REVOKE_TYPE.SENDER;
            var U = o("WAWebMsgGetters").getRevokeDuration(e);
            U != null && (this.$2.revokeDuration = U);
          }
          if (o("WAWebMsgGetters").getIsEditProtocolMsg(e)) {
            var V = r("nullthrows")(
              t == null ? void 0 : t.originalMessage,
              "edit protocol msg must have an original msg",
            );
            ((this.$2.editDuration =
              o("WAWebMsgGetters").getT(e) - o("WAWebMsgGetters").getT(V)),
              (this.$6 = o("WAWebWamMsgUtils").getWamMediaType(V)));
          }
          var H = o("WAWebMsgGetters").getWamDisappearingModeInitiator(e);
          H != null && (this.$2.disappearingChatInitiator = H);
          var G = o("WAWebWamMsgUtils").getWamAgentEngagementType(e);
          if ((G != null && (this.$2.agentEngagementType = G), S)) {
            var z;
            ((this.$2.isLid = !!(
              !(t == null || (z = t.groupData) == null) && z.isLidAddressingMode
            )),
              (t == null ? void 0 : t.groupData) != null &&
                this.setGroupData(t.groupData));
          }
          (L && (this.$2.isLid = !0),
            R &&
              o("WAWebNewsletterGatingUtils").isWamoSubLoggingEnabled() &&
              (this.$2.isPremium = !!e.isWamoSub),
            o("WAWebMsgGetters").getType(e) ===
              o("WAWebMsgType").MSG_TYPE.STICKER &&
              ((this.$2.stickerHasSound = e.stickerAudio != null),
              (this.$2.stickerIsPremium =
                e.stickerPremiumStatus ===
                o("WAWebStickerPremiumStatus").StickerPremiumStatus.PREMIUM)));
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
              this.$14(t),
              this.$15(t));
          }),
          (a.$14 = function (t) {
            var e = o("WAWebWamMsgUtils").getWamBotChatEncryptionType(
              this.$1,
              t,
            );
            e != null && (this.$2.encryptionType = e);
          }),
          (a.$15 = function (t) {
            var e = o("WAWebWamMsgUtils").getWamGroupMemberBotType(t);
            e != null &&
              ((this.$2.botType = e),
              (this.$2.agentEngagementType = o(
                "WAWebWamEnumAgentEngagementEnumType",
              ).AGENT_ENGAGEMENT_ENUM_TYPE.MEMBER));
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
          (a.$13 = function (a, i) {
            var t = this,
              l = i == null ? void 0 : i.getMessageKeyHash;
            if (l != null) {
              var s = a.id.toString();
              (c || (c = n("Promise")))
                .resolve()
                .then(function () {
                  return l(s);
                })
                .then(
                  function (e) {
                    t.$11 = e != null ? e : null;
                  },
                  function (t) {
                    o("WALogger")
                      .WARN(
                        e ||
                          (e = babelHelpers.taggedTemplateLiteralLoose([
                            "[message-send] message key hash failed",
                          ])),
                      )
                      .catching(r("getErrorSafe")(t))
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
              this.$16(),
              this.$7(),
              this.$17());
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
              this.$16(),
              this.$8(a, e),
              this.$18(a, n, r));
          }),
          (a.$17 = function () {
            var e = this.$9;
            e == null ||
              this.$10 ||
              ((this.$10 = !0),
              g(e),
              e.addPoint(
                o(
                  "WAStartSendToSentQplFlow",
                ).SendToSentPoint.ServerAckSent.valueOf(),
              ),
              e.endSuccess());
          }),
          (a.$18 = function (t, n, r) {
            var e = this.$9;
            e == null ||
              this.$10 ||
              ((this.$10 = !0),
              g(e),
              e.endFail(n != null ? n : "", {
                string: babelHelpers.extends(
                  { messageSendResult: String(t) },
                  r != null ? { failureErrorName: r } : null,
                ),
              }));
          }),
          (a.$16 = function () {
            if (this.$3) {
              o("WALogger").WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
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
              p(this.$2, this.$5, this.$6));
          }),
          t
        );
      })();
    function p(e, t, n) {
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
    function _(e, t) {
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
    function f(e) {
      return e.type === o("WAWebMsgType").MSG_TYPE.IMAGE
        ? o("WAWebPairedMediaTypeUtils").getPairedMediaTypeForMsgType({
            msgType: e.type,
            pairedMediaType: e.pairedMediaType,
          })
        : void 0;
    }
    function g(e) {
      try {
        e.addAnnotations(
          o("WAWebMainThreadAnrStats").getMainThreadAnrAnnotations(),
        );
      } catch (e) {
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[MessageSendReporter] main-thread ANR annotations failed",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    function h(e) {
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
    function y(e, t) {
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
    function C(e) {
      return (
        e === o("WAWebMsgType").MSG_TYPE.IMAGE ||
        e === o("WAWebMsgType").MSG_TYPE.VIDEO ||
        e === o("WAWebMsgType").MSG_TYPE.AUDIO ||
        e === o("WAWebMsgType").MSG_TYPE.PTT ||
        e === o("WAWebMsgType").MSG_TYPE.DOCUMENT ||
        e === o("WAWebMsgType").MSG_TYPE.STICKER
      );
    }
    ((l.MessageSendReporter = m), (l.postRelatedMessageSendEvents = p));
  },
  98,
);
