__d(
  "WAWebMessageSendReporter",
  [
    "MetaConfig",
    "WALogger",
    "WAStartSendToSentQplFlow",
    "WAWebAfterReadUtils",
    "WAWebAppTracker",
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
    "WAWebWamEnumMessageType",
    "WAWebWamEnumRevokeType",
    "WAWebWamGroupMetricUtils",
    "WAWebWamMessageUtils",
    "WAWebWamMsgUtils",
    "WAWebWamNumberToSizeBucket",
    "WAWebWid",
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
      p = {
        createPostODSCountersFn: o("WAWebCoreActionsODSMsgGetters")
          .createPostODSCountersFn,
        createPostODSErrorCountersFn: o("WAWebCoreActionsODSMsgGetters")
          .createPostODSErrorCountersFn,
        logMCMigrationControl: o("WAWebCoreActionsODS").logMCMigrationControl,
        logMCMigrationTest: o("WAWebCoreActionsODS").logMCMigrationTest,
        logMCMigrationRegression: o("WAWebCoreActionsODSSyncd")
          .logMCMigrationRegression,
      },
      _ = (function () {
        function t(t, n) {
          var a, i, l;
          ((this.$3 = !1),
            (this.$4 = !1),
            (this.$5 = !1),
            (this.$6 = o("WAWebWamEnumMediaType").MEDIA_TYPE.NONE),
            (this.$10 = !1),
            (this.$1 = t.to),
            y(t.type) &&
              (n == null ? void 0 : n.isResend) !== !0 &&
              (this.$9 = o("WAStartSendToSentQplFlow").startSendToSentQplFlow({
                chatType: g(t.to),
                event: r("qpl")._(891433801, "3599"),
                messageType: h(t.type, t.isGif),
              })));
          var m = !!t.caption;
          t.type === o("WAWebMsgType").MSG_TYPE.DOCUMENT &&
            (m = o("WAWebMsgGetters").getIsCaptionByUser(t));
          var _ = (a = n == null ? void 0 : n.odsDeps) != null ? a : p,
            v = n == null ? void 0 : n.frontendDeps;
          ((this.$7 = _.createPostODSCountersFn(t)),
            (this.$8 = _.createPostODSErrorCountersFn(t)));
          var S = r("MetaConfig")._("434"),
            R = 0;
          (S === 2
            ? (_.logMCMigrationTest(), (R = 75e-7))
            : S === 1 && (_.logMCMigrationControl(), (R = 15e-7)),
            _.logMCMigrationRegression(S, R));
          var L = this.$1,
            E = o("WAWebWamMsgUtils").getWamBotTypeWid(L, t.invokedBotWid);
          ((this.$2 = new (o("WAWebMessageSendWamEvent").MessageSendWamEvent)({
            messageType: o("WAWebWamMsgUtils").getWamMessageType(t),
            messageMediaType: o("WAWebWamMsgUtils").getWamMediaType(t),
            pairedMediaType: o(
              "WAWebPairedMediaTypeWamUtils",
            ).pairedMediaTypeToWam(f(t)),
            mediaCaptionPresent: m,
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
              chatId: E,
              bizBotType: t.bizBotType,
              botProfile:
                n == null ||
                (i = n.frontendDeps) == null ||
                i.getWamBotProfile == null
                  ? void 0
                  : i.getWamBotProfile(E),
            }),
            isAComment:
              o("WAWebMsgGetters").getType(t) ===
              o("WAWebMsgType").MSG_TYPE.COMMENT,
            messageIsInvisible: o("WAWebWamMsgUtils").isWamInvisibleMessage(t),
          })),
            this.$11());
          var k = o("WAWebMsgGetters").getIsGroupMsg(t),
            I = o("WAWebMsgGetters").getIsNewsletterMsg(t),
            T = t.to.isStatus(),
            D = v != null ? v : {},
            x = D.ChatCollection,
            $ = D.ContactCollection,
            P = $ == null ? void 0 : $.getMeContact(),
            N = L.isRegularUser() ? ($ == null ? void 0 : $.get(L)) : null;
          if (
            ((this.$2.hasUsername = o("WAWebUsernameTypes").isPresentUsername(
              P == null ? void 0 : P.username,
            )),
            (this.$2.hasUsernamePin =
              (P == null ? void 0 : P.usernameKey) != null),
            N)
          ) {
            var M = v == null ? void 0 : v.getFormattedUserAndType(N).type;
            (M && (this.$2.oppositeVisibleIdentification = M),
              N.isHosted === !0 &&
                (this.$2.encryptionType = o(
                  "WAWebWamEnumEncryptionTypeCode",
                ).ENCRYPTION_TYPE_CODE.COEX));
          }
          var w = o("WAWebWamMessageUtils").getVcardMsgWamData(t, "send");
          if (w) {
            var A = w.lidOnlyVcardCount,
              F = w.pnAndLidVcardCount,
              O = w.pnOnlyVcardCount;
            ((this.$2.sharedPhoneNumberContactSize = O),
              (this.$2.sharedUsernameContactSize = A),
              (this.$2.sharedPhoneNumberWithUsernameContactSize = F));
          }
          var B,
            W =
              (l = x == null ? void 0 : x.get(L)) != null
                ? l
                : {
                    lidOriginType:
                      o("WAWebUsernameTypes").LidOriginType.GENERAL,
                  };
          if (W != null && W.lidOriginType)
            switch (W == null ? void 0 : W.lidOriginType) {
              case o("WAWebUsernameTypes").LidOriginType.PNH_CTWA:
                B = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE.LID_CTWA;
                break;
              case o("WAWebUsernameTypes").LidOriginType.GENERAL:
                B = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE.OTHERS;
                break;
            }
          else
            this.$1.isLid()
              ? (B = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE
                  .LID_CTWA)
              : (B = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE.OTHERS);
          (B && (this.$2.chatOrigins = B),
            t.ephemeralDuration != null &&
              (this.$2.ephemeralityDuration = t.ephemeralDuration));
          var q = t.afterReadDuration;
          q != null &&
            o("WAWebAfterReadUtils").isAfterReadEnabled() &&
            ((this.$2.isAfterRead = q > 0), (this.$2.afterReadDuration = q));
          var U = o("WAWebMsgGetters").getWamDisappearingModeTrigger(t);
          U != null && (this.$2.ephemeralityTriggerAction = U);
          var V = o("WAWebMsgGetters").getWamDisappearingModeInitiatedByMe(t);
          V != null && (this.$2.ephemeralityInitiator = V);
          var H = C();
          if (!k && !I && !T) {
            ((this.$2.isLid = L.isLid()),
              b(H, function () {
                o("WALogger").LOG(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "MessageSendReporter constructor before get ephemeral for me",
                    ])),
                );
              }));
            var G = o("WAWebEphemeralityResolver").getEphemeralDurationForUser(
              $ == null ? void 0 : $.getMeContact(),
            );
            (b(H, function () {
              o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "MessageSendReporter constructor after get ephemeral for me",
                  ])),
              );
            }),
              G != null && (this.$2.senderDefaultDisappearingDuration = G),
              b(H, function () {
                o("WALogger").LOG(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "MessageSendReporter constructor before get ephemeral for wid",
                    ])),
                );
              }));
            var z = o("WAWebEphemeralityResolver").getEphemeralDurationForUser(
              $ == null ? void 0 : $.get(L),
            );
            (b(H, function () {
              o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "MessageSendReporter constructor after get ephemeral for wid",
                  ])),
              );
            }),
              z != null && (this.$2.receiverDefaultDisappearingDuration = z));
          }
          if (o("WAWebMsgGetters").getIsRevoke(t)) {
            this.$2.revokeType =
              t.subtype === "admin_revoke" || t.subtype === "admin"
                ? o("WAWebWamEnumRevokeType").REVOKE_TYPE.ADMIN
                : o("WAWebWamEnumRevokeType").REVOKE_TYPE.SENDER;
            var j = o("WAWebMsgGetters").getRevokeDuration(t);
            j != null && (this.$2.revokeDuration = j);
          }
          if (o("WAWebMsgGetters").getIsEditProtocolMsg(t)) {
            var K = r("nullthrows")(
              n == null ? void 0 : n.originalMessage,
              "edit protocol msg must have an original msg",
            );
            ((this.$2.editDuration =
              o("WAWebMsgGetters").getT(t) - o("WAWebMsgGetters").getT(K)),
              (this.$6 = o("WAWebWamMsgUtils").getWamMediaType(K)));
          }
          var Q = o("WAWebMsgGetters").getWamDisappearingModeInitiator(t);
          Q != null && (this.$2.disappearingChatInitiator = Q);
          var X = o("WAWebWamMsgUtils").getWamAgentEngagementType(t);
          if ((X != null && (this.$2.agentEngagementType = X), k)) {
            var Y;
            ((this.$2.isLid = !!(
              !(n == null || (Y = n.groupData) == null) && Y.isLidAddressingMode
            )),
              (n == null ? void 0 : n.groupData) != null &&
                this.setGroupData(n.groupData));
          }
          (T && (this.$2.isLid = !0),
            I &&
              o("WAWebNewsletterGatingUtils").isWamoSubLoggingEnabled() &&
              (this.$2.isPremium = !!t.isWamoSub),
            o("WAWebMsgGetters").getType(t) ===
              o("WAWebMsgType").MSG_TYPE.STICKER &&
              (this.$2.stickerIsPremium =
                t.stickerPremiumStatus ===
                o("WAWebStickerPremiumStatus").StickerPremiumStatus.PREMIUM),
            b(H, function () {
              o("WALogger").LOG(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "MessageSendReporter constructor done",
                  ])),
              );
            }));
        }
        var n = t.prototype;
        return (
          (n.setDeviceCount = function (t) {
            ((this.$2.deviceCount = o("WAWebWamGroupMetricUtils").capCount(t)),
              (this.$2.deviceSizeBucket = r("WAWebWamNumberToSizeBucket")(t)));
          }),
          (n.setParticipantCount = function (t) {
            this.$2.participantCount = t;
          }),
          (n.setGroupData = function (t) {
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
              this.$11(t));
          }),
          (n.$11 = function (t) {
            var e = o("WAWebWamMsgUtils").getWamBotChatEncryptionType(
              this.$1,
              t,
            );
            e != null && (this.$2.encryptionType = e);
          }),
          (n.setMessageDistributionType = function (t) {
            this.$2.messageDistributionType = t;
          }),
          (n.setMessageIsFirstUserMessage = function (t) {
            this.$2.messageIsFirstUserMessage = t;
          }),
          (n.setIsPq = function (t) {
            t === !0 && (this.$2.isPq = !0);
          }),
          (n.setCoexV2SendMode = function (t) {
            this.$2.encryptionType = t
              ? o("WAWebWamEnumEncryptionTypeCode").ENCRYPTION_TYPE_CODE
                  .SELF_COEX_V2
              : o("WAWebWamEnumEncryptionTypeCode").ENCRYPTION_TYPE_CODE
                  .COEX_V2;
          }),
          (n.setSessionScope = function (t) {
            var e = o("WAWebSessionScopeWamUtils").sessionScopeToWamType(t);
            e != null && (this.$2.sessionScope = e);
          }),
          (n.setOppositeHasUsername = function (t) {
            o(
              "WAWebUsernameGatingUtils",
            ).usernameAdoptionAndEngagementMonitoringEnabled() &&
              (this.$2.oppositeHasUsername = t);
          }),
          (n.setIsBotDeviceDropped = function (t) {
            this.$4 = t === !0;
          }),
          (n.postSuccess = function () {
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
              this.$12(),
              this.$7(),
              this.$13());
          }),
          (n.postFailure = function (t) {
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
              this.$12(),
              this.$8(a, e),
              this.$14(a, n, r));
          }),
          (n.$13 = function () {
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
          (n.$14 = function (t, n, r) {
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
          (n.$15 = function () {
            new (o("WAWebRevokeMessageSendWamEvent").RevokeMessageSendWamEvent)(
              {
                messageSendResultIsTerminal: this.$5,
                messageType: this.$2.messageType,
                resendCount: this.$2.resendCount,
                retryCount: this.$2.retryCount,
                revokeDuration: this.$2.revokeDuration,
                revokeType: this.$2.revokeType,
              },
            ).commit();
          }),
          (n.$16 = function () {
            new (o("WAWebEditMessageSendWamEvent").EditMessageSendWamEvent)({
              messageSendResultIsTerminal: this.$5,
              messageType: this.$2.messageType,
              resendCount: this.$2.resendCount,
              retryCount: this.$2.retryCount,
              editType: this.$2.editType,
              editDuration: this.$2.editDuration,
              typeOfGroup: this.$2.typeOfGroup,
              mediaType: this.$6,
            }).commit();
          }),
          (n.$12 = function () {
            if (this.$3) {
              o("WALogger").WARN(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "[MessageSendReporter] skip post, already posted",
                  ])),
              );
              return;
            }
            ((this.$3 = !0),
              this.$2.markMessageSendT(),
              this.$2.messageSendT != null &&
                o("WAWebAppTracker").attachWAMAppContext(
                  this.$2,
                  this.$2.messageSendT,
                ),
              this.$2.commit(),
              this.$2.messageIsRevoke &&
                this.$2.messageType !==
                  o("WAWebWamEnumMessageType").MESSAGE_TYPE.STATUS &&
                this.$15(),
              this.$2.editType !==
                o("WAWebWamEnumEditType").EDIT_TYPE.NOT_EDITED && this.$16());
          }),
          t
        );
      })();
    function f(e) {
      return e.type === o("WAWebMsgType").MSG_TYPE.IMAGE
        ? o("WAWebPairedMediaTypeUtils").getPairedMediaTypeForMsgType({
            msgType: e.type,
            pairedMediaType: e.pairedMediaType,
          })
        : void 0;
    }
    function g(e) {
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
    function h(e, t) {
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
    function y(e) {
      return (
        e === o("WAWebMsgType").MSG_TYPE.IMAGE ||
        e === o("WAWebMsgType").MSG_TYPE.VIDEO ||
        e === o("WAWebMsgType").MSG_TYPE.AUDIO ||
        e === o("WAWebMsgType").MSG_TYPE.PTT ||
        e === o("WAWebMsgType").MSG_TYPE.DOCUMENT ||
        e === o("WAWebMsgType").MSG_TYPE.STICKER
      );
    }
    function C() {
      try {
        return r("justknobx")._("8692");
      } catch (e) {
        return !1;
      }
    }
    function b(e, t) {
      e || t();
    }
    l.MessageSendReporter = _;
  },
  98,
);
